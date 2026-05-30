<template>
  <div class="container mx-auto max-w-5xl px-4 py-40 overflow-x-hidden min-h-screen">
    <div class="mb-8 justify-center text-center">
      <h1 class="text-4xl font-bold">{{ t('order.title') }}</h1>
      <p class="text-base-content/70 mt-2">{{ t('order.intro') }}</p>
    </div>

    <form class="space-y-8" @submit.prevent="openConfirm">
      <div class="grid gap-8 lg:grid-cols-2 w-full">
        <fieldset
          class="fieldset w-full min-w-0 bg-base-100 rounded-box border border-base-300 p-6"
        >
          <legend class="fieldset-legend text-lg font-semibold">{{ t('order.shippingAddress') }}</legend>
          <AddressForm name-prefix="shippingAddress" />
        </fieldset>

        <fieldset
          class="fieldset w-full min-w-0 bg-base-100 rounded-box border border-base-300 p-6"
        >
          <legend class="fieldset-legend text-lg font-semibold">{{ t('order.billingAddress') }}</legend>

          <label class="label cursor-pointer justify-start gap-3 pb-4 w-full min-w-0">
            <input
              v-model="billingSameAsShipping"
              type="checkbox"
              class="checkbox checkbox-primary"
            />
            <span class="whitespace-normal wrap-break-words"
              >{{ t('order.sameBilling') }}</span
            >
          </label>

          <AddressForm v-if="!billingSameAsShipping" name-prefix="billingAddress" />

          <div v-else class="alert alert-soft alert-info mt-2">
            <span class="whitespace-normal wrap-break-words"
              >{{ t('order.billingCopied') }}</span
            >
          </div>

          <label class="label cursor-pointer justify-start gap-3 pb-4 mt-6 w-full min-w-0">
            <input
              v-model="saveAddressesAsDefault"
              type="checkbox"
              class="checkbox checkbox-primary"
            />
            <span class="whitespace-normal wrap-break-words"
              >{{ t('order.saveAddresses') }}</span
            >
          </label>
        </fieldset>
        <fieldset
          class="fieldset w-full min-w-0 bg-base-100 rounded-box border border-base-300 p-6"
        >
          <legend class="fieldset-legend text-lg font-semibold">{{ t('order.paymentMethod') }}</legend>

          <label class="label">
            <Icon icon="mdi:cash" class="text-2xl mr-2" />
            {{ t('order.cashOnly') }}
          </label>
        </fieldset>
        <fieldset
          class="fieldset w-full min-w-0 bg-base-100 rounded-box border border-base-300 p-6"
        >
          <legend class="fieldset-legend text-lg font-semibold">{{ t('order.other') }}</legend>

          <label class="label">{{ t('order.comment') }}</label>
          <textarea
            v-model="comment"
            v-bind="commentAttrs"
            class="textarea textarea-bordered w-full"
            rows="3"
            placeholder=""
          />
        </fieldset>
        <fieldset
          class="fieldset w-full min-w-0 bg-base-100 rounded-box border border-base-300 p-6"
        >
          <legend class="fieldset-legend text-lg font-semibold">{{ t('order.items') }}</legend>

          <ul class="list text-lg text-base-content/70">
            <li v-for="item in items" :key="item.id">
              <OrderItemInfo :item="item" />
            </li>
          </ul>
          <div class="divider divider-end divider-neutral text-neutral">{{ t('cart.total') }}</div>
          <p class="text-lg font-bold text-right">{{ formatCurrencyFromCents(total) }}</p>
        </fieldset>
      </div>

      <div class="flex justify-end">
        <button type="button" @click="openConfirm" class="btn btn-primary shadow-xl text-white">
          {{ t('order.submit') }}
          <Icon icon="mdi:package-variant-closed-check" class="text-2xl" />
        </button>
      </div>
    </form>

    <Teleport to="body">
      <dialog class="modal" :class="{ 'modal-open': showConfirmModal }">
        <div class="modal-box">
          <h3 class="font-bold text-lg">{{ t('order.confirmTitle') }}</h3>

          <p class="py-4">
            {{ t('order.confirmText', { total: formatCurrencyFromCents(total) }) }}
          </p>

          <div class="modal-action">
            <button class="btn" @click="showConfirmModal = false">{{ t('global.cancel') }}</button>
            <button class="btn btn-primary text-white" @click="confirmOrder">
              {{ t('order.confirmSubmit') }}
            </button>
          </div>
        </div>

        <form method="dialog" class="modal-backdrop">
          <button @click="showConfirmModal = false">{{ t('global.close') }}</button>
        </form>
      </dialog>
    </Teleport>
  </div>
</template>

<script setup lang="ts">
  import { computed, onMounted, ref, warn, watch } from 'vue';
  import { useRouter } from 'vue-router';
  import { useForm } from 'vee-validate';
  import { toTypedSchema } from '@vee-validate/zod';
  import { Icon } from '@iconify/vue';
  import { storeToRefs } from 'pinia';
  import { formatCurrencyFromCents } from '@/utils/currency';

  import { useOrderStore } from '@/stores/order.store';
  import { useCartStore } from '@/stores/cart.store';
  import { useAuthStore } from '@/stores/auth.store';
  import { useAlertStore } from '@/stores/alert.store';
  import AddressForm from '@/components/AddressForm.vue';
  import OrderItemInfo from '@/components/OrderItemInfo.vue';
  import { i18n } from '@/i18n';

  import type { CreateOrderInput, Address } from '@nj-botanical/shared';
  import { createOrderInputSchema } from '@nj-botanical/shared';

  const orderStore = useOrderStore();
  const cartStore = useCartStore();
  const authStore = useAuthStore();
  const alertStore = useAlertStore();
  const router = useRouter();

  const t = i18n.global.t;

  const { items } = storeToRefs(cartStore);

  const total = computed(() => items.value.reduce((sum, item) => sum + item.price * item.qty, 0));

  onMounted(() => {
    if (!cartStore.items.length) {
      router.replace({ name: 'cart' });
    }

    if (authStore.isLoggedIn) {
      authStore.fetchCurrentUser();
    }
  });

  const emptyAddress: Address = {
    firstName: '',
    lastName: '',
    street: '',
    houseNumber: '',
    zip: '',
    city: '',
    country: t('address.countryPlaceholder'),
    phone: '',
  };

  const billingSameAsShipping = ref(true);
  const saveAddressesAsDefault = ref(false);
  const showConfirmModal = ref(false);

  const validationSchema = computed(() => toTypedSchema(createOrderInputSchema));

  const { handleSubmit, setFieldValue, values, defineField, validate, resetForm } =
    useForm<CreateOrderInput>({
      validationSchema,
      initialValues: {
        shippingAddress: authStore.user?.defaultShippingAddress || { ...emptyAddress },
        billingAddress: authStore.user?.defaultBillingAddress || { ...emptyAddress },
        comment: '',
      },
    });

  const [comment, commentAttrs] = defineField('comment');

  watch(
    () => values.shippingAddress,
    (newValue) => {
      if (billingSameAsShipping.value) {
        setFieldValue('billingAddress', { ...newValue });
      }
    },
    { deep: true, immediate: true },
  );

  watch(billingSameAsShipping, (checked) => {
    if (checked) {
      setFieldValue('billingAddress', { ...values.shippingAddress });
    }
  });

  watch(
    () => authStore.user,
    (user) => {
      if (!user) return;

      const shipping = user.defaultShippingAddress || { ...emptyAddress };
      const billing = user.defaultBillingAddress || { ...emptyAddress };

      resetForm({
        values: {
          shippingAddress: { ...shipping },
          billingAddress: { ...billing },
          comment: '',
        },
      });

      billingSameAsShipping.value = isSameAddress(billing, shipping);
    },
    { immediate: true },
  );

  const submitOrder = handleSubmit(async (formValues) => {
    try {
      const createdOrder = await orderStore.createOrder({
        shippingAddress: formValues.shippingAddress,
        billingAddress: billingSameAsShipping.value
          ? formValues.shippingAddress
          : formValues.billingAddress,
        comment: formValues.comment,
        saveAddressesAsDefault: saveAddressesAsDefault.value,
      });

      await authStore.fetchCurrentUser();

      cartStore.reset();

      router.replace({
        name: 'order-success',
        params: { id: createdOrder.id },
      });
    } catch (error) {
      console.error(t('order.createConsoleError'), error);
      alert(t('order.createProblem'));
    }
  });

  function isSameAddress(a?: Address, b?: Address) {
    if (!a || !b) return false;

    return (
      a.firstName === b.firstName &&
      a.lastName === b.lastName &&
      a.street === b.street &&
      a.houseNumber === b.houseNumber &&
      a.zip === b.zip &&
      a.city === b.city &&
      a.country === b.country &&
      a.phone === b.phone
    );
  }

  async function openConfirm(e: Event) {
    e.preventDefault();

    const { valid } = await validate();

    if (!valid) {
      alertStore.showMessage(t('global.validationErrors'), 'warning');
      return;
    }

    showConfirmModal.value = true;
  }

  function confirmOrder() {
    showConfirmModal.value = false;
    submitOrder();
  }
</script>
