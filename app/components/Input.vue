<template>
  <div class="w-full">
    <label v-if="label" :for="id" class="block text-sm font-semibold text-gray-200 mb-2">
      {{ label }}
      <span v-if="required" class="text-error-500">*</span>
    </label>
    <div style="position: relative; width: 100%;">
      <input
        :id="id"
        :value="modelValue"
        :type="inputType"
        :placeholder="placeholder"
        :disabled="disabled"
        :required="required"
        :class="[
          'w-full px-4 py-3 rounded-lg border-2 transition duration-200 ease-in-out',
          'bg-secondary-900/50 text-white placeholder-gray-500',
          'focus:outline-none focus:border-primary-500 focus:shadow-lg focus:shadow-primary-500/30',
          type === 'password' ? 'pr-12' : '',
          borderClasses,
          disabledClasses,
          errorClasses
        ]"
        @input="$emit('update:modelValue', ($event.target as HTMLInputElement).value)"
        @blur="$emit('blur')"
        @focus="$emit('focus')"
      />
      
      <!-- Toggle Password Visibility Button -->
      <button
        v-if="type === 'password'"
        type="button"
        @click="togglePasswordVisibility"
        style="position: absolute; right: 12px; top: 50%; transform: translateY(-50%); z-index: 10;"
        class="text-gray-400 hover:text-gray-300 transition-colors focus:outline-none flex items-center justify-center"
        :disabled="disabled"
        tabindex="-1"
        aria-label="Mostrar/Ocultar senha"
      >
        <!-- Eye Icon (Show) -->
        <svg v-if="!showPassword" xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
        </svg>
        
        <!-- Eye Slash Icon (Hide) -->
        <svg v-else xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.88 9.88l-3.29-3.29m7.532 7.532l3.29 3.29M3 3l3.59 3.59m0 0A9.953 9.953 0 0112 5c4.478 0 8.268 2.943 9.543 7a10.025 10.025 0 01-4.132 5.411m0 0L21 21" />
        </svg>
      </button>
    </div>
    
    <p v-if="error" class="text-error-400 text-sm font-medium mt-2">
      {{ error }}
    </p>
    <p v-if="hint && !error" class="text-gray-400 text-sm mt-2">
      {{ hint }}
    </p>
  </div>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue'

interface Props {
  modelValue?: string
  type?: string
  label?: string
  placeholder?: string
  hint?: string
  error?: string
  disabled?: boolean
  required?: boolean
  variant?: 'default' | 'primary' | 'secondary'
}

const props = withDefaults(defineProps<Props>(), {
  modelValue: '',
  type: 'text',
  label: '',
  placeholder: '',
  hint: '',
  error: '',
  disabled: false,
  required: false,
  variant: 'default',
})

const showPassword = ref(false)

const inputType = computed(() => {
  if (props.type === 'password' && showPassword.value) {
    return 'text'
  }
  return props.type
})

const togglePasswordVisibility = () => {
  showPassword.value = !showPassword.value
}

const borderClasses = computed(() => {
  if (props.error) {
    return 'border-error-500'
  }
  switch (props.variant) {
    case 'primary':
      return 'border-primary-500'
    case 'secondary':
      return 'border-secondary-700'
    default:
      return 'border-secondary-700'
  }
})

const disabledClasses = computed(() => {
  return props.disabled ? 'opacity-50 cursor-not-allowed bg-secondary-950/50' : ''
})

const errorClasses = computed(() => {
  return props.error ? 'border-error-500 bg-error-500/10' : ''
})

const id = computed(() => {
  return `input-${Math.random().toString(36).substring(2, 11)}`
})
</script>
