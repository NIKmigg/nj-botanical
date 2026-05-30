import nodemailer from "nodemailer";
import type { OrderDto } from "@nj-botanical/shared";

export class MailService {
  private transporter;

  constructor() {
    this.transporter = nodemailer.createTransport({
      host: process.env.SMTP_HOST,
      port: Number(process.env.SMTP_PORT),
      secure: process.env.SMTP_SECURE === "true",
      auth: {
        user: process.env.SMTP_USER,
        pass: process.env.SMTP_PASS,
      },
    });
  }

  async sendAdminOrderNotification(order: OrderDto): Promise<void> {
    const to = process.env.ORDER_NOTIFICATION_EMAIL;
    const from = process.env.MAIL_FROM;

    if (!to || !from) {
      throw new Error("Mail env vars are missing");
    }

    const itemsText = order.items
      .map(
        (item) =>
          `- ${item.title.de}${item.variantLabel?.de ? ` (${item.variantLabel.de})` : ""} | SKU: ${item.sku} | Qty: ${item.qty} | Preis: ${(
            item.price / 100
          ).toFixed(2)} EUR | Subtotal: ${(item.subtotal / 100).toFixed(2)} EUR`,
      )
      .join("\n");

    const shipping = order.shippingAddress;
    const billing = order.billingAddress;

    const text = `
Neue Bestellung eingegangen

Bestell-ID: ${order.id}
Status: ${order.status}
E-Mail: ${order.email}

Versandadresse:
${shipping.firstName} ${shipping.lastName}
${shipping.street}${shipping.houseNumber ? ` ${shipping.houseNumber}` : ""}
${shipping.zip} ${shipping.city}
${shipping.country}
${shipping.phone ? `Telefon: ${shipping.phone}` : ""}

Rechnungsadresse:
${billing.firstName} ${billing.lastName}
${billing.street}${billing.houseNumber ? ` ${billing.houseNumber}` : ""}
${billing.zip} ${billing.city}
${billing.country}
${billing.phone ? `Telefon: ${billing.phone}` : ""}

Artikel:
${itemsText}

Gesamtsumme: ${(order.total / 100).toFixed(2)} EUR
`.trim();

    const html = `
      <h2>Neue Bestellung eingegangen</h2>
      <p><strong>Bestell-ID:</strong> ${order.id}</p>
      <p><strong>Status:</strong> ${order.status}</p>
      <p><strong>E-Mail:</strong> ${order.email}</p>

      <h3>Versandadresse</h3>
      <p>
        ${shipping.firstName} ${shipping.lastName}<br />
        ${shipping.street}${shipping.houseNumber ? ` ${shipping.houseNumber}` : ""}<br />
        ${shipping.zip} ${shipping.city}<br />
        ${shipping.country}
        ${shipping.phone ? `<br />Telefon: ${shipping.phone}` : ""}
      </p>

      <h3>Rechnungsadresse</h3>
      <p>
        ${billing.firstName} ${billing.lastName}<br />
        ${billing.street}${billing.houseNumber ? ` ${billing.houseNumber}` : ""}<br />
        ${billing.zip} ${billing.city}<br />
        ${billing.country}
        ${billing.phone ? `<br />Telefon: ${billing.phone}` : ""}
      </p>

      <h3>Artikel</h3>
      <ul>
        ${order.items
          .map(
            (item) => `
              <li>
                <strong>${item.title.de}</strong><br />
                ${item.variantLabel?.de ? `${item.variantLabel.de}<br />` : ""}
                SKU: ${item.sku}<br />
                Menge: ${item.qty}<br />
                Preis: ${(item.price / 100).toFixed(2)} EUR<br />
                Subtotal: ${(item.subtotal / 100).toFixed(2)} EUR
              </li>
            `,
          )
          .join("")}
      </ul>

      <p><strong>Gesamtsumme:</strong> ${(order.total / 100).toFixed(2)} EUR</p>
    `;

    await this.transporter.sendMail({
      from,
      to,
      subject: `Neue Bestellung ${order.id}`,
      text,
      html,
    });
  }
}
