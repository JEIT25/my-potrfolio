<script setup>
import { Menu, X } from '@lucide/vue'
import { ref } from 'vue'

defineProps({
  activeSection: {
    type: String,
    default: 'introduction',
  },
})

const isMobileMenuOpen = ref(false)
const menuToggle = ref(null)

const navLinks = [
  { id: 'experience', label: 'Experience' },
  { id: 'projects', label: 'Projects' },
  { id: 'stack', label: 'Skills' },
  { id: 'education', label: 'Education' },
  { id: 'certificates', label: 'Certifications' },
  { id: 'contact', label: 'Contact' },
]

const closeMobileMenu = () => {
  if (isMobileMenuOpen.value) {
    isMobileMenuOpen.value = false
    menuToggle.value.focus()
  }
}
</script>

<template>
  <header class="sticky top-0 z-40 w-full border-b border-[#E4E1DA] bg-[#FAF8F5]" @keydown.esc="closeMobileMenu">
    <div class="mx-auto flex max-w-[1080px] flex-wrap items-center justify-between gap-x-6 px-4 sm:px-6 min-[900px]:flex-nowrap">
      <a href="#introduction" class="group flex h-16 shrink-0 items-center gap-2 whitespace-nowrap">
        <span aria-hidden="true" class="editorial-small editorial-transition flex size-7 items-center justify-center rounded-[4px] bg-[#141413] font-semibold text-[#FAF8F5] group-hover:bg-[#991B1B]">
          JA
        </span>
        <span class="editorial-transition font-serif font-medium leading-tight text-[#141413] group-hover:text-[#991B1B]">
          Jerold M. Amora
        </span>
      </a>

      <button
        ref="menuToggle"
        type="button"
        class="control control--tertiary control--icon min-[900px]:hidden"
        aria-label="Toggle navigation menu"
        :aria-expanded="isMobileMenuOpen"
        aria-controls="section-navigation"
        @click="isMobileMenuOpen = !isMobileMenuOpen"
      >
        <X v-if="isMobileMenuOpen" :size="20" :stroke-width="2" aria-hidden="true" />
        <Menu v-else :size="20" :stroke-width="2" aria-hidden="true" />
      </button>

      <nav
        id="section-navigation"
        aria-label="Primary navigation"
        class="w-full flex-col border-t border-[#E4E1DA] py-2 min-[900px]:flex min-[900px]:w-auto min-[900px]:flex-row min-[900px]:items-center min-[900px]:gap-[30px] min-[900px]:border-0 min-[900px]:py-0"
        :class="isMobileMenuOpen ? 'flex' : 'hidden'"
      >
        <a
          v-for="link in navLinks"
          :key="link.id"
          :href="`#${link.id}`"
          class="section-link editorial-transition flex min-h-11 items-center whitespace-nowrap"
          :aria-current="activeSection === link.id ? 'location' : undefined"
          @click="isMobileMenuOpen = false"
        >
          {{ link.label }}
        </a>
      </nav>
    </div>
  </header>
</template>

<style scoped>
.section-link {
  color: var(--color-muted);
  font: var(--weight-medium) 0.875rem/1.4 var(--font-sans);
}

.section-link:is(:hover, :focus-visible, [aria-current='location']) {
  color: var(--color-crimson);
}

.section-link[aria-current='location'] {
  text-decoration: underline 1px var(--color-crimson);
  text-underline-offset: 0.375em;
}
</style>
