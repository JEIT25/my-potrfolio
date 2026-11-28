<script setup>
import { Copy, ExternalLink, Mail } from '@lucide/vue'
import { computed, onMounted, onUnmounted, ref, shallowRef, watch } from 'vue'
import HeaderNav from './components/HeaderNav.vue'
import { profileData } from './data/portfolioData.js'

const activeSection = ref('introduction')
const activeCertModal = ref(null)
const certificateDialog = ref(null)
const emailCopied = ref(false)
const hoveredProgram = shallowRef(null)
const focusedProgram = shallowRef(null)
const visibleProgram = computed(() => hoveredProgram.value ?? focusedProgram.value)

let observer = null
let copyResetTimer

const openCertById = (certId) => {
  const found = profileData.certificates.find((c) => c.id === certId)
  if (found) {
    activeCertModal.value = found
  }
}

watch(activeCertModal, (cert) => {
  if (cert) certificateDialog.value.showModal()
}, { flush: 'post' })

const closeCertModal = () => {
  certificateDialog.value.close()
  activeCertModal.value = null
}

const hasVerificationLink = (cert) => /^https?:\/\//.test(cert.verifyUrl ?? '')

const copyEmailToClipboard = async () => {
  try {
    await navigator.clipboard.writeText(profileData.email)
    emailCopied.value = true
    clearTimeout(copyResetTimer)
    copyResetTimer = setTimeout(() => {
      emailCopied.value = false
    }, 2200)
  } catch {
    window.location.href = `mailto:${profileData.email}`
  }
}

const dismissProgramTooltip = (event) => {
  if (event.key === 'Escape') {
    hoveredProgram.value = null
    focusedProgram.value = null
  }
}

onMounted(() => {
  window.addEventListener('keydown', dismissProgramTooltip)
  const sections = document.querySelectorAll('section[id], footer[id]')
  observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          activeSection.value = entry.target.id
        }
      })
    },
    { rootMargin: '-18% 0px -50% 0px', threshold: 0.05 }
  )

  sections.forEach((sec) => observer.observe(sec))
})

onUnmounted(() => {
  window.removeEventListener('keydown', dismissProgramTooltip)
  clearTimeout(copyResetTimer)
  if (observer) observer.disconnect()
})
</script>

<template>
  <div class="min-h-screen bg-[#FAF8F5] text-[#141413] font-sans selection:bg-[#991B1B] selection:text-[#FAF8F5] flex flex-col">

    <!-- Minimalist Editorial Top Bar -->
    <HeaderNav :active-section="activeSection" />

    <!-- Centered Editorial Container (max-width: 1080px) -->
    <main class="w-full max-w-[1080px] mx-auto px-4 sm:px-6 flex-1">

      <!-- =========================================================
           HERO SECTION (Two-Column Asymmetric Editorial Layout)
      ========================================================== -->
      <section
        id="introduction"
        tabindex="-1"
        class="scroll-mt-20 py-12 sm:py-16 lg:py-20 border-b border-[#E4E1DA]"
      >
        <div class="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">

          <!-- Center the text against the 350px desktop portrait frame. -->
          <div class="lg:col-span-8 lg:grid lg:min-h-[350px] lg:content-center">

            <!-- Name & Primary Headline / Role -->
            <div class="space-y-3">
              <h1 class="editorial-display text-[#141413]">
                {{ profileData.name }}
              </h1>
              <p class="editorial-title text-[#991B1B]">
                {{ profileData.role }}
              </p>
            </div>

            <!-- Grounded Human Bio Copy -->
            <p class="mt-6 max-w-[46ch] text-pretty font-sans text-lg leading-[1.65] font-normal text-[var(--color-ink)]">
              {{ profileData.bio }}
            </p>

            <!-- Primary CTAs -->
            <div class="mt-8 flex flex-wrap items-center gap-x-4 gap-y-3">
              <a href="#contact" class="control control--primary h-12">
                <span>Get in Touch</span>
              </a>

              <a href="#projects" class="control control--secondary h-12">
                <span>View Projects</span>
              </a>

              <a
                href="https://github.com/JEIT25"
                target="_blank"
                rel="noopener noreferrer"
                class="control control--tertiary"
              >
                <span>GitHub @JEIT25</span>
                <ExternalLink :size="16" :stroke-width="2" aria-hidden="true" />
              </a>
            </div>
          </div>

          <!-- Right Column (4 cols): Portrait with Subtle Editorial Proportions -->
          <div class="lg:col-span-4 flex flex-col items-start lg:items-end">
            <figure class="w-full max-w-[280px] space-y-2.5">
              <div class="relative">
                <!-- Subtle Offset Editorial Frame -->
                <div
                  class="absolute inset-0 translate-x-2 translate-y-2 rounded-[6px] border border-[#E4E1DA] bg-[#F2EFE9] pointer-events-none"
                  aria-hidden="true"
                ></div>
                <div class="relative rounded-[6px] overflow-hidden border border-[#141413]/20 bg-[#F2EFE9] aspect-[4/5]">
                  <img
                    src="/hero-portrait.webp"
                    srcset="/hero-portrait-450.webp 450w, /hero-portrait.webp 900w"
                    sizes="(max-width: 312px) calc(100vw - 32px), 280px"
                    width="900"
                    height="1125"
                    loading="eager"
                    fetchpriority="high"
                    alt="Portrait of Jerold M. Amora in a navy suit and tie"
                    class="w-full h-full object-cover object-[50%_20%]"
                  />
                </div>
              </div>
              <figcaption class="@container pt-3.5 text-left before:mb-3.5 before:block before:h-0.5 before:w-7 before:bg-[var(--color-crimson)]">
                <p class="font-serif text-xl leading-tight font-medium text-[var(--color-ink)]">
                  IT Graduate and Web Developer
                </p>
                <p class="mt-2 font-sans text-[14.5px] leading-[1.55] font-normal text-[var(--color-muted)] @min-[260px]:whitespace-nowrap">
                  Learn. Adapt. Build practical systems.
                </p>
              </figcaption>
            </figure>
          </div>

        </div>
      </section>

      <!-- =========================================================
           01 / WORK EXPERIENCE & ACADEMIC SERVICE
      ========================================================== -->
      <section
        id="experience"
        tabindex="-1"
        class="scroll-mt-20 py-12 sm:py-16 border-b border-[#E4E1DA]"
      >
        <div class="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-10 items-start">

          <!-- Left Column (4 cols): Sticky Section Heading and Context -->
          <div class="md:col-span-4 md:sticky md:top-24 space-y-2 before:mb-4 before:block before:h-0.5 before:w-6 before:bg-[var(--color-crimson)]">
            <h2 class="editorial-section text-[#141413]">
              Work Experience &amp; Academic Service
            </h2>
            <p class="editorial-prose text-[#575652]">
              University faculty instruction and campus IT systems operations at Caraga State University.
            </p>
          </div>

          <!-- Right Column (8 cols): Vertical Typographic Ledger / Timeline -->
          <div class="md:col-span-8 divide-y divide-[#E4E1DA] border-t md:border-t-0 border-[#E4E1DA]">
            <article
              v-for="job in profileData.experience"
              :key="job.id"
              class="py-8 first:pt-6 md:first:pt-0 last:pb-0 space-y-4"
            >
              <!-- Top Metadata Row: Monospace Date Range & Hours Badge -->
              <div class="flex flex-wrap items-center justify-between gap-2">
                <div class="editorial-meta text-[#575652] font-medium">
                  {{ job.period }}
                </div>

                <span
                  v-if="job.badge"
                  class="editorial-small inline-flex items-center px-2.5 py-0.5 rounded-[4px] bg-[#F2EFE9] border border-[#E4E1DA] text-[#141413] font-medium"
                >
                  {{ job.badge }}
                </span>
              </div>

              <!-- Role Title & Institution -->
              <div class="space-y-1.5">
                <h3 class="editorial-title text-[#141413]">
                  {{ job.role }}
                </h3>
                <div class="space-y-0.5">
                  <p class="text-balance font-sans text-[15px] leading-[1.4] font-semibold text-[var(--color-crimson)]">
                    {{ job.organization }}
                  </p>
                  <p v-if="job.unit" class="text-balance font-sans text-sm leading-[1.5] font-normal text-[var(--color-muted)]">
                    {{ job.unit }}
                  </p>
                </div>
              </div>

              <!-- Concise Editorial Overview -->
              <p class="editorial-prose text-[#575652]" :class="{ 'text-pretty': job.id === 'csucc-lecturer' }">
                {{ job.summary }}
              </p>

              <!-- 2–3 Concrete Impact Bullets -->
              <ul class="editorial-prose space-y-2.5 pt-1 text-[#141413]">
                <li
                  v-for="(bullet, bIdx) in job.responsibilities"
                  :key="bIdx"
                  class="flex items-start gap-3"
                >
                  <span aria-hidden="true" class="text-[#991B1B] mt-1 select-none">&mdash;</span>
                  <span>{{ bullet }}</span>
                </li>
              </ul>

              <div v-if="job.programs?.length" class="editorial-meta relative flex flex-wrap items-center gap-1.5">
                <span aria-hidden="true" class="mr-1 text-[#575652]">Programs Handled</span>
                <span
                  v-for="program in job.programs"
                  :key="program.code"
                  class="inline-flex"
                  @pointerenter="hoveredProgram = program"
                  @pointerleave="hoveredProgram = null"
                >
                  <span
                    tabindex="0"
                    :aria-describedby="`program-${job.id}-${program.code}`"
                    class="program-tag px-2.5 py-1 rounded-[3px] bg-[#F2EFE9] border border-[#E4E1DA] text-[#141413] font-medium"
                    @focus="focusedProgram = program"
                    @blur="focusedProgram = null"
                  >
                    {{ program.code }}
                  </span>
                  <span
                    :id="`program-${job.id}-${program.code}`"
                    role="tooltip"
                    class="program-tooltip"
                    :class="{ 'program-tooltip--visible': visibleProgram === program }"
                  >
                    <span class="program-tooltip-text">{{ program.name }}</span>
                  </span>
                </span>
              </div>

              <!-- Subtle Inline Certificate Trigger (Replaces the bulky duplicate OJT image card) -->
              <div v-if="job.certificateId" class="pt-2">
                <button
                  type="button"
                  @click="openCertById(job.certificateId)"
                  class="control control--tertiary"
                  aria-haspopup="dialog"
                >
                  <span>View Completion Certificate</span>
                </button>
              </div>
            </article>
          </div>

        </div>
      </section>

      <!-- =========================================================
           02 / DEPLOYED SYSTEMS & FEATURED ENGINEERING
      ========================================================== -->
      <section
        id="projects"
        tabindex="-1"
        class="scroll-mt-20 py-12 sm:py-16 border-b border-[#E4E1DA]"
      >
        <div class="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-10 items-start">

          <!-- Left Column (4 cols): Sticky Section Index + Title + Context -->
          <div class="md:col-span-4 md:sticky md:top-24 space-y-2">
            <div class="editorial-meta editorial-label text-[#991B1B] font-semibold">
              02 / PRODUCTION SYSTEMS
            </div>
            <h2 class="editorial-section text-[#141413]">
              Deployed Systems &amp; Featured Engineering
            </h2>
            <p class="editorial-prose text-[#575652]">
              Full-stack web platforms and machine learning microservices engineered for campus and enterprise workflows.
            </p>
          </div>

          <!-- Right Column (8 cols): Engineering Case Study Rows -->
          <div class="md:col-span-8 divide-y divide-[#E4E1DA] border-t md:border-t-0 border-[#E4E1DA]">
            <article
              v-for="project in profileData.projects"
              :key="project.id"
              class="py-8 first:pt-6 md:first:pt-0 last:pb-0 space-y-5"
            >
              <!-- Case Study Header -->
              <div class="space-y-1.5">
                <div class="editorial-meta flex flex-wrap items-center justify-between gap-2">
                  <span class="editorial-label text-[#991B1B] font-semibold">
                    {{ project.index }} &mdash; {{ project.category }}
                  </span>
                  <span class="inline-flex items-center gap-1.5 text-[#15803D] font-medium">
                    <span class="w-1.5 h-1.5 rounded-full bg-[#15803D]"></span>
                    <span>Production Deployment</span>
                  </span>
                </div>

                <h3 class="editorial-title text-[#141413]">
                  {{ project.systemName }}
                </h3>
              </div>

              <!-- Overview Paragraph -->
              <p class="editorial-prose text-[#141413]">
                {{ project.description }}
              </p>

              <!-- Structured Problem Solved & System Architecture Specification -->
              <div class="grid grid-cols-1 sm:grid-cols-2 gap-4 p-4 rounded-[4px] bg-[#F2EFE9] border border-[#E4E1DA]">
                <div class="space-y-1">
                  <div class="editorial-meta editorial-label text-[#991B1B] font-semibold">
                    Problem Solved
                  </div>
                  <p class="editorial-prose text-[#141413]/90">
                    {{ project.problemSolved }}
                  </p>
                </div>

                <div class="space-y-1 sm:border-l sm:border-[#E4E1DA] sm:pl-4">
                  <div class="editorial-meta editorial-label text-[#575652] font-semibold">
                    System Architecture
                  </div>
                  <p class="editorial-prose text-[#141413]/90">
                    {{ project.architectureSummary }}
                  </p>
                </div>
              </div>

              <!-- Monospace Tech Stack Pills & Action Links -->
              <div class="flex flex-wrap items-center justify-between gap-x-4 gap-y-1 pt-1">
                <div class="editorial-meta flex flex-wrap gap-1.5">
                  <span
                    v-for="tech in project.tech"
                    :key="tech"
                    class="px-2.5 py-1 rounded-[3px] bg-[#F2EFE9] border border-[#E4E1DA] text-[#141413] font-medium"
                  >
                    {{ tech }}
                  </span>
                </div>

                <div class="flex flex-wrap items-center gap-x-4">
                  <a
                    :href="project.url"
                    target="_blank"
                    rel="noopener noreferrer"
                    class="control control--tertiary"
                    :aria-label="`Live System: ${project.systemName} (opens in a new tab)`"
                  >
                    <span>Live System</span>
                    <ExternalLink :size="16" :stroke-width="2" aria-hidden="true" />
                  </a>
                  <a
                    :href="project.repoUrl"
                    target="_blank"
                    rel="noopener noreferrer"
                    class="control control--tertiary"
                  >
                    <span>GitHub Profile</span>
                    <ExternalLink :size="16" :stroke-width="2" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </article>
          </div>

        </div>
      </section>

      <!-- =========================================================
           03 / TECHNICAL STACK & SYSTEMS EXPERTISE (Specification Matrix)
      ========================================================== -->
      <section
        id="stack"
        tabindex="-1"
        class="scroll-mt-20 py-12 sm:py-16 border-b border-[#E4E1DA]"
      >
        <div class="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-10 items-start">

          <!-- Left Column (4 cols): Sticky Section Index + Title + Context -->
          <div class="md:col-span-4 md:sticky md:top-24 space-y-2">
            <div class="editorial-meta editorial-label text-[#991B1B] font-semibold">
              03 / SPECIFICATION MATRIX
            </div>
            <h2 class="editorial-section text-[#141413]">
              Technical Stack &amp; Systems Expertise
            </h2>
            <p class="editorial-prose text-[#575652]">
              Consolidated capabilities across software architecture, machine learning, cloud deployment, and physical hardware servicing.
            </p>
          </div>

          <!-- Right Column (8 cols): 4 Clean Horizontal Specification Rows -->
          <div class="md:col-span-8 divide-y divide-[#E4E1DA] border-t md:border-t-0 border-[#E4E1DA]">
            <div
              v-for="row in profileData.specificationMatrix"
              :key="row.index"
              class="py-6 first:pt-6 md:first:pt-0 last:pb-0 space-y-3"
            >
              <div class="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1">
                <div class="flex items-baseline gap-2.5">
                  <span class="editorial-meta text-[#991B1B] font-semibold">{{ row.index }}.</span>
                  <h3 class="editorial-title text-[#141413]">
                    {{ row.domain }}
                  </h3>
                </div>
                <span class="editorial-small text-[#575652] font-normal">
                  {{ row.caption }}
                </span>
              </div>

              <div class="flex flex-wrap gap-2 pt-1">
                <span
                  v-for="item in row.items"
                  :key="item"
                  class="editorial-meta px-3 py-1 rounded-[4px] bg-[#F2EFE9] border border-[#E4E1DA] text-[#141413]"
                >
                  {{ item }}
                </span>
              </div>
            </div>
          </div>

        </div>
      </section>

      <!-- =========================================================
           04 / EDUCATION & ACADEMIC HONORS
      ========================================================== -->
      <section
        id="education"
        tabindex="-1"
        class="scroll-mt-20 py-12 sm:py-16 border-b border-[#E4E1DA]"
      >
        <div class="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-10 items-start">

          <!-- Left Column (4 cols): Sticky Section Index + Title + Context -->
          <div class="md:col-span-4 md:sticky md:top-24 space-y-2">
            <div class="editorial-meta editorial-label text-[#991B1B] font-semibold">
              04 / ACADEMIC FOUNDATION
            </div>
            <h2 class="editorial-section text-[#141413]">
              Education &amp; Academic Honors
            </h2>
            <p class="editorial-prose text-[#575652]">
              Undergraduate computing degree and technical-vocational systems servicing background.
            </p>
          </div>

          <!-- Right Column (8 cols): Clean 2-Row Ledger -->
          <div class="md:col-span-8 divide-y divide-[#E4E1DA] border-t md:border-t-0 border-[#E4E1DA]">
            <article
              v-for="(edu, idx) in profileData.education"
              :key="idx"
              class="py-6 first:pt-6 md:first:pt-0 last:pb-0 space-y-2.5"
            >
              <div class="editorial-meta flex flex-wrap items-center justify-between gap-2">
                <span class="text-[#575652] font-medium">{{ edu.period }}</span>
                <span class="px-2.5 py-0.5 rounded-[4px] bg-[#991B1B]/10 border border-[#991B1B]/30 text-[#991B1B] font-semibold">
                  {{ edu.honor }}
                </span>
              </div>

              <div class="space-y-0.5">
                <h3 class="editorial-title text-[#141413]">
                  {{ edu.degree }}
                </h3>
                <p class="editorial-prose text-[#575652]">
                  {{ edu.institution }}
                </p>
              </div>

              <p class="editorial-prose text-[#141413]/85 pt-1">
                {{ edu.details }}
              </p>
            </article>
          </div>

        </div>
      </section>

      <!-- =========================================================
           05 / CERTIFICATIONS & VERIFIABLE CREDENTIALS (Interactive Ledger)
      ========================================================== -->
      <section
        id="certificates"
        tabindex="-1"
        class="scroll-mt-20 py-12 sm:py-16"
      >
        <div class="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-10 items-start">

          <!-- Left Column (4 cols): Sticky Section Index + Title + Context -->
          <div class="md:col-span-4 md:sticky md:top-24 space-y-2">
            <div class="editorial-meta editorial-label text-[#991B1B] font-semibold">
              05 / VERIFIABLE CREDENTIALS
            </div>
            <h2 class="editorial-section text-[#141413]">
              Certifications &amp; Credentials Ledger
            </h2>
            <p class="editorial-prose text-[#575652]">
              National certifications, industry course verifications, and official training records. Use Preview Certificate to inspect the original document.
            </p>
          </div>

          <!-- Right Column (8 cols): Interactive Credential Ledger Table/List View -->
          <div class="md:col-span-8 border-t border-[#141413]">
            <!-- Desktop Column Headers -->
            <div class="editorial-meta editorial-label hidden sm:grid sm:grid-cols-12 gap-4 py-2.5 border-b border-[#E4E1DA] text-[#575652]">
              <div class="col-span-3">Year / Issuer</div>
              <div class="col-span-6">Credential &amp; Core Competency</div>
              <div class="col-span-3 text-right">Document Proof</div>
            </div>

            <!-- Credential Rows -->
            <div class="divide-y divide-[#E4E1DA] border-b border-[#E4E1DA]">
              <div
                v-for="cert in profileData.certificates"
                :key="cert.id"
                class="py-4 grid grid-cols-1 sm:grid-cols-12 gap-2 sm:gap-4 items-start"
              >
                <!-- Col 1: Year / Issuer -->
                <div class="sm:col-span-3 flex sm:flex-col items-baseline justify-between sm:justify-start gap-2">
                  <span class="editorial-small font-semibold text-[#141413]">
                    {{ cert.issuer }}
                  </span>
                  <span class="editorial-meta text-[#575652]">
                    {{ cert.date }}
                  </span>
                </div>

                <!-- Col 2: Credential Title & Core Competency -->
                <div class="sm:col-span-6 space-y-0.5">
                  <h3 class="editorial-title text-[#141413]">
                    {{ cert.title }}
                  </h3>
                  <p class="editorial-prose text-[#575652]">
                    {{ cert.competency }}
                  </p>
                  <p class="editorial-prose mt-2 text-[#575652]">
                    {{ cert.description }}
                  </p>
                </div>

                <!-- Col 3: [Preview Certificate] Action -->
                <div class="sm:col-span-3 flex flex-wrap gap-x-4 sm:flex-col sm:items-end">
                  <a
                    :href="cert.imagePath"
                    target="_blank"
                    rel="noopener noreferrer"
                    class="control control--tertiary"
                    :aria-label="`Preview Certificate: ${cert.title} (opens in a new tab)`"
                  >
                    <span>Preview Certificate</span>
                    <ExternalLink :size="16" :stroke-width="2" aria-hidden="true" />
                  </a>
                  <a
                    v-if="hasVerificationLink(cert)"
                    :href="cert.verifyUrl"
                    target="_blank"
                    rel="noopener noreferrer"
                    class="control control--tertiary"
                    :aria-label="`Verify Official Record: ${cert.title} (opens in a new tab)`"
                  >
                    <span>Verify Official Record</span>
                    <ExternalLink :size="16" :stroke-width="2" aria-hidden="true" />
                  </a>
                  <span v-else class="editorial-small text-[#575652] sm:text-right">
                    {{ cert.verifyUrl }}
                  </span>
                </div>
              </div>
            </div>
          </div>

        </div>
      </section>

    </main>

    <!-- =========================================================
         06 / CONTACT & DIRECT CHANNELS (Grounded High-Contrast Footer Block)
    ========================================================== -->
    <footer
      id="contact"
      tabindex="-1"
      class="on-ink scroll-mt-20 mt-12 bg-[#141413] text-[#FAF8F5] border-t border-[#141413]"
    >
      <div class="max-w-[1080px] mx-auto px-4 sm:px-6 py-14 sm:py-20">
        <div class="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-10 items-start">

          <!-- Left Column (4 cols): Section Index + Title -->
          <div class="md:col-span-4 space-y-2">
            <div class="editorial-meta editorial-label text-[#FAF8F5]/60 font-semibold">
              06 / DIRECT CHANNELS
            </div>
            <h2 class="editorial-section text-[#FAF8F5]">
              Contact &amp; Inquiries
            </h2>
            <p class="editorial-prose text-[#FAF8F5]/70">
              Available for full-stack engineering roles, software consulting, and academic collaboration.
            </p>
          </div>

          <!-- Right Column (8 cols): Direct Contact Ledger -->
          <div class="md:col-span-8 space-y-8">
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-6 border-y border-[#FAF8F5]/15 py-6">

              <!-- Email with Direct Copy-to-Clipboard -->
              <div class="space-y-1.5">
                <div class="editorial-meta editorial-label text-[#FAF8F5]/60">
                  Electronic Mail
                </div>
                <div class="text-[#FAF8F5] font-medium break-all">
                  {{ profileData.email }}
                </div>
                <div class="flex flex-wrap items-center gap-x-4">
                  <button
                    type="button"
                    @click="copyEmailToClipboard"
                    class="control control--tertiary"
                  >
                    <Copy :size="16" :stroke-width="2" aria-hidden="true" />
                    <span>{{ emailCopied ? 'Copied' : 'Copy Email Address' }}</span>
                  </button>
                  <span class="sr-only" role="status">{{ emailCopied ? 'Email address copied' : '' }}</span>
                  <a
                    :href="`mailto:${profileData.email}`"
                    class="control control--tertiary"
                  >
                    <Mail :size="16" :stroke-width="2" aria-hidden="true" />
                    <span>Mail Client</span>
                  </a>
                </div>
              </div>

              <!-- Phone -->
              <div class="space-y-1.5">
                <div class="editorial-meta editorial-label text-[#FAF8F5]/60">
                  Direct Telephone / SMS
                </div>
                <div class="text-[#FAF8F5] font-medium">
                  <a :href="`tel:${profileData.phone.replace(/\s+/g, '')}`" class="control control--tertiary">
                    <span>{{ profileData.phone }}</span>
                  </a>
                </div>
                <p class="editorial-prose text-[#FAF8F5]/60">
                  Alt: {{ profileData.alternatePhone }} (Philippines, UTC+8)
                </p>
              </div>

              <!-- LinkedIn & GitHub -->
              <div class="space-y-1.5">
                <div class="editorial-meta editorial-label text-[#FAF8F5]/60">
                  Professional Networks
                </div>
                <div class="space-y-1">
                  <div>
                    <a
                      href="https://www.linkedin.com/in/jerold-amora-26233727b/"
                      target="_blank"
                      rel="noopener noreferrer"
                      class="control control--tertiary"
                    >
                      <span class="break-all">linkedin.com/in/jerold-amora</span>
                      <ExternalLink :size="16" :stroke-width="2" aria-hidden="true" />
                    </a>
                  </div>
                  <div>
                    <a
                      href="https://github.com/JEIT25"
                      target="_blank"
                      rel="noopener noreferrer"
                      class="control control--tertiary"
                    >
                      <span>github.com/JEIT25</span>
                      <ExternalLink :size="16" :stroke-width="2" aria-hidden="true" />
                    </a>
                  </div>
                </div>
              </div>

              <!-- Location -->
              <div class="space-y-1.5">
                <div class="editorial-meta editorial-label text-[#FAF8F5]/60">
                  Base Location &amp; Institution
                </div>
                <div class="text-[#FAF8F5] font-medium">
                  {{ profileData.location }}
                </div>
                <p class="editorial-prose text-[#FAF8F5]/60">
                  Caraga State University &ndash; Cabadbaran Campus
                </p>
              </div>

            </div>

            <!-- Colophon -->
            <div class="editorial-small flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-[#FAF8F5]/60">
              <span>&copy; 2026 Jerold M. Amora. All rights reserved.</span>
              <span>Set in Newsreader, Plus Jakarta Sans &amp; JetBrains Mono.</span>
            </div>
          </div>

        </div>
      </div>
    </footer>

    <!-- =========================================================
         CERTIFICATE LIGHTBOX / MODAL PREVIEW
    ========================================================== -->
    <Teleport to="body">
      <dialog
        ref="certificateDialog"
        class="editorial-dialog m-auto w-[calc(100%_-_2rem)] max-w-4xl max-h-[90dvh] bg-[#FAF8F5] text-[#141413] border border-[#141413] rounded-[4px] overflow-y-auto"
        :aria-label="activeCertModal?.title"
        @cancel.prevent="closeCertModal"
        @click.self="closeCertModal"
      >
        <div v-if="activeCertModal">
          <!-- Modal Header -->
          <div class="px-5 py-4 bg-[#F2EFE9] border-b border-[#E4E1DA] flex items-start justify-between gap-4">
            <div class="min-w-0 space-y-0.5">
              <div class="editorial-meta editorial-label text-[#991B1B] font-semibold">
                {{ activeCertModal.fullIssuer || activeCertModal.issuer }} &bull; Issued {{ activeCertModal.date }}
              </div>
              <h3 class="editorial-title text-[#141413]">
                {{ activeCertModal.title }}
              </h3>
            </div>

            <button
              type="button"
              @click="closeCertModal"
              class="control control--secondary shrink-0"
              autofocus
            >
              <span>Close</span>
            </button>
          </div>

          <!-- Modal Certificate Image Body -->
          <div class="p-4 sm:p-6 overflow-y-auto bg-[#FAF8F5] flex-1 flex flex-col items-center justify-center">
            <div class="w-full border border-[#E4E1DA] rounded-[4px] overflow-hidden bg-[#F2EFE9] flex items-center justify-center">
              <img
                :src="activeCertModal.imagePath"
                :alt="activeCertModal.title"
                class="w-full h-auto object-contain max-h-[65vh]"
              />
            </div>
          </div>

          <!-- Modal Footer with Competency & Verification Link -->
          <div class="editorial-small px-5 py-3.5 bg-[#F2EFE9] border-t border-[#E4E1DA] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <p class="editorial-prose text-[#575652]">
              {{ activeCertModal.description }}
            </p>

            <div class="flex-shrink-0">
              <a
                v-if="hasVerificationLink(activeCertModal)"
                :href="activeCertModal.verifyUrl"
                target="_blank"
                rel="noopener noreferrer"
                class="control control--tertiary"
              >
                <span>Verify Official Record</span>
                <ExternalLink :size="16" :stroke-width="2" aria-hidden="true" />
              </a>
              <span v-else class="text-[#575652]">
                {{ activeCertModal.verifyUrl }}
              </span>
            </div>
          </div>
        </div>
      </dialog>
    </Teleport>

  </div>
</template>

<style scoped>
.program-tag {
  cursor: help;
}

.program-tag:focus-visible {
  outline: 2px solid var(--color-crimson);
  outline-offset: 2px;
}

.program-tooltip {
  position: absolute;
  z-index: 10;
  inset-block-start: 100%;
  inset-inline: 0;
  padding-block-start: 0.375rem;
  opacity: 0;
  visibility: hidden;
  pointer-events: none;
  transform: translateY(-3px);
  transition:
    opacity var(--motion-time) ease-out,
    transform var(--motion-time) ease-out,
    visibility 0s linear var(--motion-time);
}

.program-tooltip--visible {
  z-index: 11;
  opacity: 1;
  visibility: visible;
  pointer-events: auto;
  transform: translateY(0);
  transition-delay: 0s;
}

.program-tooltip-text {
  display: block;
  inline-size: fit-content;
  max-inline-size: min(100%, 22rem);
  padding: 0.5rem 0.75rem;
  border: 1px solid var(--color-ink);
  border-radius: var(--control-radius);
  background: var(--color-ink);
  color: var(--color-paper);
  font: var(--weight-normal) var(--type-small)/1.5 var(--font-sans);
}

@media (prefers-reduced-motion: reduce) {
  .program-tooltip {
    transform: none;
    transition: none;
  }
}
</style>
