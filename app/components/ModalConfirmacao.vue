<template>
  <TransitionRoot appear :show="isOpen" as="template">
    <Dialog as="div" @close="fechar" class="relative z-50">
      <TransitionChild
        as="template"
        enter="duration-300 ease-out"
        enter-from="opacity-0"
        enter-to="opacity-100"
        leave="duration-200 ease-in"
        leave-from="opacity-100"
        leave-to="opacity-0"
      >
        <div class="fixed inset-0 bg-black/70 backdrop-blur-sm" />
      </TransitionChild>

      <div class="fixed inset-0 overflow-y-auto">
        <div class="flex min-h-full items-center justify-center p-4 text-center">
          <TransitionChild
            as="template"
            enter="duration-300 ease-out"
            enter-from="opacity-0 scale-95"
            enter-to="opacity-100 scale-100"
            leave="duration-200 ease-in"
            leave-from="opacity-100 scale-100"
            leave-to="opacity-0 scale-95"
          >
            <DialogPanel class="w-full max-w-md transform overflow-hidden rounded-2xl bg-secondary-900 border border-secondary-700 p-6 text-left align-middle shadow-2xl transition-all">
              <DialogTitle
                as="h3"
                class="text-xl font-bold text-white mb-2"
              >
                {{ titulo }}
              </DialogTitle>
              <DialogDescription class="text-gray-400 mb-6">
                {{ mensagem }}
              </DialogDescription>

              <div class="flex gap-3 justify-end">
                <button
                  type="button"
                  class="px-4 py-2 text-sm font-medium text-gray-300 bg-secondary-800 hover:bg-secondary-700 rounded-lg transition-colors"
                  @click="fechar"
                >
                  Cancelar
                </button>
                <button
                  type="button"
                  class="px-4 py-2 text-sm font-medium text-white bg-red-600 hover:bg-red-700 rounded-lg transition-colors"
                  @click="confirmar"
                >
                  {{ textoBotaoConfirmar }}
                </button>
              </div>
            </DialogPanel>
          </TransitionChild>
        </div>
      </div>
    </Dialog>
  </TransitionRoot>
</template>

<script setup lang="ts">
import { Dialog, DialogPanel, DialogTitle, DialogDescription, TransitionChild, TransitionRoot } from '@headlessui/vue'

interface Props {
  isOpen: boolean
  titulo?: string
  mensagem?: string
  textoBotaoConfirmar?: string
}

const props = withDefaults(defineProps<Props>(), {
  titulo: 'Confirmar ação',
  mensagem: 'Tem certeza que deseja continuar?',
  textoBotaoConfirmar: 'Confirmar'
})

const emit = defineEmits<{
  fechar: []
  confirmar: []
}>()

const fechar = () => {
  emit('fechar')
}

const confirmar = () => {
  emit('confirmar')
}
</script>
