<template>
  <div class="w-full">
    <Listbox v-model="selected" @update:model-value="handleChange">
      <div class="relative">
        <ListboxLabel v-if="label" class="block text-sm font-medium text-gray-300 mb-2">
          {{ label }}
          <span v-if="required" class="text-red-400">*</span>
        </ListboxLabel>
        
        <ListboxButton
          class="relative w-full cursor-pointer rounded-xl bg-secondary-950 border border-secondary-700 py-3 pl-4 pr-10 text-left focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all duration-200 hover:border-primary-500/50"
        >
          <span v-if="selected" class="block truncate text-white">{{ selected }}</span>
          <span v-else class="block truncate text-gray-500">{{ placeholder }}</span>
          <span class="pointer-events-none absolute inset-y-0 right-0 flex items-center pr-3">
            <svg class="h-5 w-5 text-gray-400" viewBox="0 0 20 20" fill="currentColor">
              <path fill-rule="evenodd" d="M10 3a.75.75 0 01.55.24l3.25 3.5a.75.75 0 11-1.1 1.02L10 4.852 7.3 7.76a.75.75 0 01-1.1-1.02l3.25-3.5A.75.75 0 0110 3zm-3.76 9.2a.75.75 0 011.06.04l2.7 2.908 2.7-2.908a.75.75 0 111.1 1.02l-3.25 3.5a.75.75 0 01-1.1 0l-3.25-3.5a.75.75 0 01.04-1.06z" clip-rule="evenodd" />
            </svg>
          </span>
        </ListboxButton>

        <transition
          leave-active-class="transition duration-100 ease-in"
          leave-from-class="opacity-100"
          leave-to-class="opacity-0"
        >
          <ListboxOptions
            class="absolute z-50 mt-2 max-h-60 w-full overflow-auto rounded-xl bg-[#1a1d29] border-2 border-secondary-700 py-1 shadow-2xl focus:outline-none backdrop-blur-none"
          >
            <ListboxOption
              v-for="option in options"
              :key="option"
              v-slot="{ active, selected: isSelected }"
              :value="option"
              as="template"
            >
              <li
                :class="[
                  active ? 'bg-primary-500/30 text-white' : 'text-gray-300',
                  'relative cursor-pointer select-none py-3 pl-10 pr-4 transition-colors bg-[#1a1d29]'
                ]"
              >
                <span :class="[isSelected ? 'font-semibold text-white' : 'font-normal', 'block']">
                  {{ option }}
                </span>
                <span
                  v-if="isSelected"
                  class="absolute inset-y-0 left-0 flex items-center pl-3 text-primary-500"
                >
                  <svg class="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                    <path fill-rule="evenodd" d="M16.704 4.153a.75.75 0 01.143 1.052l-8 10.5a.75.75 0 01-1.127.075l-4.5-4.5a.75.75 0 011.06-1.06l3.894 3.893 7.48-9.817a.75.75 0 011.05-.143z" clip-rule="evenodd" />
                  </svg>
                </span>
              </li>
            </ListboxOption>
          </ListboxOptions>
        </transition>
      </div>
    </Listbox>

    <p v-if="hint" class="mt-2 text-sm text-gray-500">{{ hint }}</p>
    <p v-if="error" class="mt-2 text-sm text-red-400">{{ error }}</p>
  </div>
</template>

<script setup lang="ts">
import { Listbox, ListboxButton, ListboxLabel, ListboxOption, ListboxOptions } from '@headlessui/vue'

interface Props {
  modelValue: string | null
  options: string[]
  label?: string
  placeholder?: string
  hint?: string
  error?: string
  required?: boolean
}

const props = withDefaults(defineProps<Props>(), {
  placeholder: 'Selecione uma opção',
  required: false
})

const emit = defineEmits<{
  'update:modelValue': [value: string]
}>()

const selected = computed({
  get: () => props.modelValue,
  set: (value) => value && emit('update:modelValue', value)
})

const handleChange = (value: string) => {
  emit('update:modelValue', value)
}
</script>
