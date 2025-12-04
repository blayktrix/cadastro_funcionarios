<template>
  <button
    :class="[
      'px-6 py-3 rounded-lg font-semibold transition duration-200 ease-in-out',
      variantClasses,
      sizeClasses,
      disabledClasses
    ]"
    :disabled="disabled"
    @click="$emit('click')"
  >
    <slot />
  </button>
</template>

<script setup lang="ts">
import { computed } from 'vue'

interface Props {
  variant?: 'primary' | 'secondary' | 'success' | 'error' | 'warning' | 'info' | 'outline'
  size?: 'sm' | 'md' | 'lg'
  disabled?: boolean
}

const props = withDefaults(defineProps<Props>(), {
  variant: 'primary',
  size: 'md',
  disabled: false,
})

const variantClasses = computed(() => {
  switch (props.variant) {
    case 'primary':
      return 'bg-primary-500 text-white hover:bg-primary-600 active:bg-primary-700'
    case 'secondary':
      return 'bg-secondary-700 text-white hover:bg-secondary-800 active:bg-secondary-900'
    case 'success':
      return 'bg-success-500 text-white hover:bg-success-600 active:bg-success-700'
    case 'error':
      return 'bg-error-500 text-white hover:bg-error-600 active:bg-error-700'
    case 'warning':
      return 'bg-warning-500 text-white hover:bg-warning-600 active:bg-warning-700'
    case 'info':
      return 'bg-info-500 text-white hover:bg-info-600 active:bg-info-700'
    case 'outline':
      return 'border-2 border-primary-500 text-primary-500 hover:bg-primary-500 hover:text-white active:bg-primary-600'
    default:
      return 'bg-primary-500 text-white hover:bg-primary-600'
  }
})

const sizeClasses = computed(() => {
  switch (props.size) {
    case 'sm':
      return 'px-4 py-2 text-sm'
    case 'md':
      return 'px-6 py-3 text-base'
    case 'lg':
      return 'px-8 py-4 text-lg'
    default:
      return 'px-6 py-3 text-base'
  }
})

const disabledClasses = computed(() => {
  return props.disabled ? 'opacity-50 cursor-not-allowed' : ''
})
</script>
