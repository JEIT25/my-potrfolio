<script setup>
import { X } from '@lucide/vue'
import { ref, computed, watch } from 'vue'

const props = defineProps({
  isOpen: Boolean
})

const emit = defineEmits(['close', 'select-section'])

const searchQuery = ref('')
const dialog = ref(null)

const searchItems = [
  { id: 'introduction', title: 'Introduction & Profile', category: '00 / Intro', subtitle: 'Jerold M. Amora — Full-Stack Developer & IT Lecturer (CSUCC)' },
  { id: 'experience', title: 'Work Experience & Academic Service', category: '01 / Experience', subtitle: 'IT Lecturer (Sept 7, 2026 – Present) & MIS Office Intern (486 Hours)' },
  { id: 'projects', title: 'Deployed Systems & Featured Engineering', category: '02 / Systems', subtitle: 'CSUCC QR Connect (Isolation Forest ML) & FixIT Helpdesk System' },
  { id: 'stack', title: 'Technical Stack & Systems Expertise', category: '03 / Matrix', subtitle: 'Vue/Nuxt, Laravel, NestJS, Python ML, PostgreSQL, TESDA CSS NC II' },
  { id: 'education', title: 'Education & Academic Honors', category: '04 / Education', subtitle: 'BSIT Cum Laude (CSU Cabadbaran) & TVL-ICT With Honors (CIT)' },
  { id: 'certificates', title: 'Certifications & Verifiable Credentials', category: '05 / Credentials', subtitle: 'TESDA CSS NC II, Meta Coursera, Udemy VILT Stack & CSUCC OJT' },
  { id: 'contact', title: 'Contact & Direct Channels', category: '06 / Contact', subtitle: 'jerold.amora@gmail.com • 0970 676 9293 • Cabadbaran City' }
]

const filteredItems = computed(() => {
  if (!searchQuery.value.trim()) return searchItems
  const query = searchQuery.value.toLowerCase()
  return searchItems.filter(item => 
    item.title.toLowerCase().includes(query) ||
    item.category.toLowerCase().includes(query) ||
    item.subtitle.toLowerCase().includes(query)
  )
})

watch(() => props.isOpen, (isOpen) => {
  if (isOpen) {
    dialog.value.showModal()
  } else if (dialog.value.open) {
    dialog.value.close()
  }
}, { flush: 'post' })

const selectItem = (event, id) => {
  if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return
  emit('select-section', id)
  emit('close')
}
</script>

<template>
  <Teleport to="body">
    <dialog
      ref="dialog"
      class="editorial-dialog mx-auto mt-[min(4rem,10dvh)] sm:mt-[min(6rem,10dvh)] w-[calc(100%_-_2rem)] max-w-xl max-h-[80dvh] bg-[#FAF8F5] text-[#141413] border border-[#141413] rounded-[4px] overflow-hidden"
      aria-labelledby="quick-jump-title"
      @cancel.prevent="emit('close')"
      @click.self="emit('close')"
    >
      <div class="flex flex-col max-h-[80dvh]">
        <h2 id="quick-jump-title" class="sr-only">Quick Jump</h2>

        <!-- Search Input Bar -->
        <div class="p-4 border-b border-[#E4E1DA] flex items-center gap-3 bg-[#F2EFE9]">
          <input
            v-model="searchQuery"
            type="text"
            placeholder="Jump to section, system, or credential..."
            aria-label="Search portfolio sections"
            class="w-full min-w-0 min-h-11 bg-[#FAF8F5] px-3 border border-[#575652] rounded-[4px] text-[#141413] placeholder-[#575652]"
            autofocus
          />
          <button
            type="button"
            @click="emit('close')"
            class="control control--secondary control--icon"
            aria-label="Close Quick Jump"
          >
            <X :size="20" :stroke-width="2" aria-hidden="true" />
          </button>
        </div>

        <!-- Search Results List -->
        <div class="overflow-y-auto divide-y divide-[#E4E1DA]">
          <div v-if="filteredItems.length === 0" class="p-6 text-[#575652] editorial-small" role="status">
            No matching index entry for "{{ searchQuery }}"
          </div>

          <a
            v-for="item in filteredItems"
            :key="item.id"
            :href="`#${item.id}`"
            @click="selectItem($event, item.id)"
            class="control control--tertiary palette-result w-full"
          >
            <span class="editorial-meta font-normal">{{ item.category }}</span>
            <span>{{ item.title }}</span>
            <span class="editorial-small text-[#575652] font-normal">{{ item.subtitle }}</span>
          </a>
        </div>

        <!-- Footer -->
        <div class="px-4 py-2.5 bg-[#F2EFE9] border-t border-[#E4E1DA] flex flex-wrap items-center justify-between gap-2 editorial-small text-[#575652]">
          <span>Index Directory &mdash; Jerold M. Amora</span>
          <span>Press ESC to close</span>
        </div>

      </div>
    </dialog>
  </Teleport>
</template>
