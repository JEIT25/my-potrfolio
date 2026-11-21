<script setup>
import { Menu, Search, X } from '@lucide/vue'
import { ref } from 'vue'

defineProps({
  activeSection: {
    type: String,
    default: 'introduction'
  }
})

const emit = defineEmits(['open-search'])

const isMobileMenuOpen = ref(false)
const menuToggle = ref(null)

const navLinks = [
  { id: 'experience', index: '01', label: 'Experience' },
  { id: 'projects', index: '02', label: 'Systems' },
  { id: 'stack', index: '03', label: 'Specifications' },
  { id: 'education', index: '04', label: 'Education' },
  { id: 'certificates', index: '05', label: 'Credentials' },
  { id: 'contact', index: '06', label: 'Contact' }
]

const triggerPrintCV = () => {
  window.print()
}

const closeMobileMenu = () => {
  if (isMobileMenuOpen.value) {
    isMobileMenuOpen.value = false
    menuToggle.value.focus()
  }
}
</script>

<template>
  <header class="sticky top-0 z-40 w-full border-b border-[#E4E1DA] bg-[#FAF8F5]" @keydown.esc="closeMobileMenu">
    <div class="max-w-[1080px] mx-auto px-4 sm:px-6 min-h-16 py-2 flex items-center justify-between gap-2">

      <!-- Left: Name & Monogram -->
      <a href="#introduction" class="flex min-h-11 min-w-0 items-center gap-1 sm:gap-2 group">
        <span aria-hidden="true" class="editorial-small size-6 sm:size-7 shrink-0 rounded-[4px] bg-[#141413] text-[#FAF8F5] font-semibold flex items-center justify-center group-hover:bg-[#991B1B] editorial-transition">
          JA
        </span>
        <div class="flex min-w-0 flex-col">
          <span class="font-serif font-medium text-[#141413] leading-tight group-hover:text-[#991B1B] editorial-transition">
            Jerold M. Amora
          </span>
          <span class="editorial-small text-[#575652] leading-tight">
            CSUCC Faculty &bull; Full-Stack
          </span>
        </div>
      </a>

      <!-- Center: Clean Section Anchor Links (No Pill Backgrounds) -->
      <nav class="hidden min-[1100px]:flex items-center gap-2" aria-label="Primary Navigation">
        <a
          v-for="link in navLinks"
          :key="link.id"
          :href="`#${link.id}`"
          class="control control--tertiary section-link whitespace-nowrap"
          :aria-current="activeSection === link.id ? 'location' : undefined"
        >
          <span><span class="editorial-meta font-normal text-[#575652]">{{ link.index }}.</span> {{ link.label }}</span>
        </a>
      </nav>

      <!-- Quick jump and CV -->
      <div class="flex shrink-0 items-center gap-1 sm:gap-3">
        <button
          type="button"
          @click="emit('open-search')"
          aria-keyshortcuts="Control+K Meta+K"
          aria-haspopup="dialog"
          class="control control--tertiary max-sm:hidden"
        >
          <Search :size="16" :stroke-width="2" aria-hidden="true" />
          <span>Quick Jump</span>
        </button>

        <button
          type="button"
          @click="triggerPrintCV"
          class="control control--secondary whitespace-nowrap"
        >
          <span>Print / Save CV</span>
        </button>

        <!-- Mobile Menu Toggle -->
        <button
          ref="menuToggle"
          type="button"
          @click="isMobileMenuOpen = !isMobileMenuOpen"
          class="control control--tertiary control--icon min-[1100px]:hidden"
          aria-label="Toggle Navigation Menu"
          :aria-expanded="isMobileMenuOpen"
          aria-controls="mobile-navigation"
        >
          <X v-if="isMobileMenuOpen" :size="20" :stroke-width="2" aria-hidden="true" />
          <Menu v-else :size="20" :stroke-width="2" aria-hidden="true" />
        </button>
      </div>

    </div>

    <!-- Mobile Navigation Drawer -->
    <nav
      v-show="isMobileMenuOpen"
      id="mobile-navigation"
      aria-label="Mobile navigation"
      class="min-[1100px]:hidden bg-[#FAF8F5] border-t border-[#E4E1DA] px-4 py-3 space-y-2"
    >
      <div class="grid grid-cols-2 gap-2">
        <a
          v-for="link in navLinks"
          :key="link.id"
          :href="`#${link.id}`"
          @click="isMobileMenuOpen = false"
          class="control control--tertiary section-link"
          :aria-current="activeSection === link.id ? 'location' : undefined"
        >
          <span><span class="editorial-meta font-normal text-[#575652]">{{ link.index }}.</span> {{ link.label }}</span>
        </a>
      </div>
      <button
        type="button"
        class="control control--tertiary sm:hidden"
        aria-keyshortcuts="Control+K Meta+K"
        aria-haspopup="dialog"
        @click="emit('open-search')"
      >
        <Search :size="16" :stroke-width="2" aria-hidden="true" />
        <span>Quick Jump</span>
      </button>
    </nav>
  </header>
</template>
