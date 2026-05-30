<template>
  <div class="space-y-4">
    <div>
      <label class="label" :for="ids.firstName">{{ t('address.firstName') }}</label>
      <input
        :id="ids.firstName"
        v-model="firstName"
        :name="`${namePrefix}.firstName`"
        type="text"
        class="input input-bordered w-full"
        :class="{ 'input-error': !!firstNameError }"
        placeholder="Max"
        @blur="firstNameBlur"
      />
      <p v-if="firstNameError" class="text-error text-sm mt-1">
        {{ firstNameError }}
      </p>
    </div>

    <div>
      <label class="label" :for="ids.lastName">{{ t('address.lastName') }}</label>
      <input
        :id="ids.lastName"
        v-model="lastName"
        :name="`${namePrefix}.lastName`"
        type="text"
        class="input input-bordered w-full"
        :class="{ 'input-error': !!lastNameError }"
        placeholder="Mustermann"
        @blur="lastNameBlur"
      />
      <p v-if="lastNameError" class="text-error text-sm mt-1">
        {{ lastNameError }}
      </p>
    </div>

    <div class="grid grid-cols-3 gap-4">
      <div class="col-span-2">
        <label class="label" :for="ids.street">{{ t('address.street') }}</label>
        <input
          :id="ids.street"
          v-model="street"
          :name="`${namePrefix}.street`"
          type="text"
          class="input input-bordered w-full"
          :class="{ 'input-error': !!streetError }"
          :placeholder="t('address.streetPlaceholder')"
          @blur="streetBlur"
        />
        <p v-if="streetError" class="text-error text-sm mt-1">
          {{ streetError }}
        </p>
      </div>

      <div>
        <label class="label" :for="ids.houseNumber">{{ t('address.houseNumber') }}</label>
        <input
          :id="ids.houseNumber"
          v-model="houseNumber"
          :name="`${namePrefix}.houseNumber`"
          type="text"
          class="input input-bordered w-full"
          :class="{ 'input-error': !!houseNumberError }"
          placeholder="12a"
          @blur="houseNumberBlur"
        />
        <p v-if="houseNumberError" class="text-error text-sm mt-1">
          {{ houseNumberError }}
        </p>
      </div>
    </div>

    <div class="grid grid-cols-2 gap-4">
      <div>
        <label class="label" :for="ids.zip">{{ t('address.zip') }}</label>
        <input
          :id="ids.zip"
          v-model="zip"
          :name="`${namePrefix}.zip`"
          type="text"
          class="input input-bordered w-full"
          :class="{ 'input-error': !!zipError }"
          placeholder="10115"
          @blur="zipBlur"
        />
        <p v-if="zipError" class="text-error text-sm mt-1">
          {{ zipError }}
        </p>
      </div>

      <div>
        <label class="label" :for="ids.city">{{ t('address.city') }}</label>
        <input
          :id="ids.city"
          v-model="city"
          :name="`${namePrefix}.city`"
          type="text"
          class="input input-bordered w-full"
          :class="{ 'input-error': !!cityError }"
          placeholder="Berlin"
          @blur="cityBlur"
        />
        <p v-if="cityError" class="text-error text-sm mt-1">
          {{ cityError }}
        </p>
      </div>
    </div>

    <div>
      <label class="label" :for="ids.country">{{ t('address.country') }}</label>
      <input
        :id="ids.country"
        v-model="country"
        :name="`${namePrefix}.country`"
        type="text"
        class="input input-bordered w-full"
        :class="{ 'input-error': !!countryError }"
        :placeholder="t('address.countryPlaceholder')"
        @blur="countryBlur"
      />
      <p v-if="countryError" class="text-error text-sm mt-1">
        {{ countryError }}
      </p>
    </div>

    <div>
      <label class="label" :for="ids.phone">{{ t('address.phone') }}</label>
      <input
        :id="ids.phone"
        v-model="phone"
        :name="`${namePrefix}.phone`"
        type="tel"
        class="input input-bordered w-full"
        :class="{ 'input-error': !!phoneError }"
        placeholder="+49 123 456789"
        @blur="phoneBlur"
      />
      <p v-if="phoneError" class="text-error text-sm mt-1">
        {{ phoneError }}
      </p>
    </div>
  </div>
</template>

<script setup lang="ts">
  import { computed } from 'vue';
  import { useField } from 'vee-validate';
  import { useI18n } from 'vue-i18n';

  const props = defineProps<{
    namePrefix: string;
  }>();
  const { t } = useI18n();

  const path = (key: string) => computed(() => `${props.namePrefix}.${key}`);

  const {
    value: firstName,
    errorMessage: firstNameError,
    handleBlur: firstNameBlur,
  } = useField<string>(path('firstName'));

  const {
    value: lastName,
    errorMessage: lastNameError,
    handleBlur: lastNameBlur,
  } = useField<string>(path('lastName'));

  const {
    value: street,
    errorMessage: streetError,
    handleBlur: streetBlur,
  } = useField<string>(path('street'));

  const {
    value: houseNumber,
    errorMessage: houseNumberError,
    handleBlur: houseNumberBlur,
  } = useField<string>(path('houseNumber'));

  const { value: zip, errorMessage: zipError, handleBlur: zipBlur } = useField<string>(path('zip'));

  const {
    value: city,
    errorMessage: cityError,
    handleBlur: cityBlur,
  } = useField<string>(path('city'));

  const {
    value: country,
    errorMessage: countryError,
    handleBlur: countryBlur,
  } = useField<string>(path('country'));

  const {
    value: phone,
    errorMessage: phoneError,
    handleBlur: phoneBlur,
  } = useField<string>(path('phone'));

  const ids = computed(() => ({
    firstName: `${props.namePrefix}-firstName`,
    lastName: `${props.namePrefix}-lastName`,
    street: `${props.namePrefix}-street`,
    houseNumber: `${props.namePrefix}-houseNumber`,
    zip: `${props.namePrefix}-zip`,
    city: `${props.namePrefix}-city`,
    country: `${props.namePrefix}-country`,
    phone: `${props.namePrefix}-phone`,
  }));
</script>
