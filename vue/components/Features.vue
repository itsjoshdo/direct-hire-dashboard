<script setup>
import { ref, onMounted, onUnmounted } from 'vue'
import { sources, FEATURES } from '../data/features.js'
import InstantAlertMock from './InstantAlertMock.vue'
import AutoApplyMock from './AutoApplyMock.vue'
import ResumeMock from './ResumeMock.vue'
import DirectHireMock from './DirectHireMock.vue'

const active = ref(0)
const subProgress = ref(0)
const scrollEl = ref(null)

/* Desktop: scroll progress through the tall track pins the panel and drives
   which of the four steps is active, so all four unfold before the page
   continues. Mobile (< 860px): the track isn't pinned and steps are tapped. */
const isDesktop = () => window.matchMedia('(min-width: 860px)').matches
let raf = 0

function update() {
  raf = 0
  const el = scrollEl.value
  if (!el || !isDesktop()) return
  const rect = el.getBoundingClientRect()
  const total = rect.height - window.innerHeight
  if (total <= 0) return
  const scrolled = Math.min(Math.max(-rect.top, 0), total)
  const scaled = (scrolled / total) * FEATURES.length
  const idx = Math.min(FEATURES.length - 1, Math.floor(scaled))
  active.value = idx
  subProgress.value = Math.min(Math.max(scaled - idx, 0), 1)
}

function onScroll() {
  if (!raf) raf = requestAnimationFrame(update)
}

onMounted(() => {
  window.addEventListener('scroll', onScroll, { passive: true })
  window.addEventListener('resize', onScroll)
  update()
})

onUnmounted(() => {
  window.removeEventListener('scroll', onScroll)
  window.removeEventListener('resize', onScroll)
  if (raf) cancelAnimationFrame(raf)
})

/* On desktop a click scrolls to that step's band (scroll then drives active);
   on mobile it just selects the step. */
function handleItemClick(i) {
  const el = scrollEl.value
  if (el && isDesktop()) {
    const rect = el.getBoundingClientRect()
    const total = rect.height - window.innerHeight
    const target = window.scrollY + rect.top + ((i + 0.5) / FEATURES.length) * total
    window.scrollTo({ top: target, behavior: 'smooth' })
  } else {
    active.value = i
  }
}
</script>

<template>
  <section class="features" id="features">
    <div class="features-inner">
      <!-- Section header -->
      <div class="container">
        <div class="section-header section-header--center scroll-fade">
          <p class="section-label">How It Works</p>
          <h2 class="section-title">Inside 15,000+ companies.<br />Before jobs go public.</h2>
          <p class="section-body">
            The real edge isn't job boards — it's direct access. JobNova monitors 15,000+ company
            career pages in real-time, catching openings the moment they're posted. Job boards are
            just the backup.
          </p>
        </div>

        <!-- Primary source — company career pages -->
        <div class="features-primary-source scroll-fade">
          <div class="features-primary-stat">
            <span class="features-primary-num">15,000+</span>
            <span class="features-primary-unit">company career pages</span>
          </div>
          <div class="features-primary-divider" />
          <div class="features-primary-body">
            <p class="features-primary-desc">
              Monitored directly and in real-time. Most openings never reach LinkedIn or Indeed
              first — we catch them the moment they go live, giving you a window no job board can
              match.
            </p>
            <div class="features-primary-badge">
              <span class="features-primary-dot" />
              Our primary source
            </div>
          </div>
        </div>

        <!-- Supplementary — job board logos -->
        <p class="features-sources-label scroll-fade">Also monitors every major job board</p>
        <div class="features-sources scroll-fade">
          <div v-for="s in sources" :key="s.name" class="features-source">
            <img
              :src="s.logo"
              :alt="s.name"
              class="features-source-logo"
              :style="s.name === 'Monster' ? { borderRadius: 0 } : undefined"
            />
            <span class="features-source-name">{{ s.name }}</span>
          </div>
        </div>
      </div>

      <!-- Main content — pinned while scroll unfolds all four steps -->
      <div class="features-scroll" ref="scrollEl">
        <div class="features-sticky">
          <div class="container features-body">
            <!-- Left: feature list -->
            <div class="features-list">
              <div
                v-for="(f, i) in FEATURES"
                :key="f.id"
                class="features-item"
                :class="{ 'is-active': i === active }"
                @click="handleItemClick(i)"
              >
                <div class="features-item-content">
                  <p class="features-item-label">{{ f.label }}</p>
                  <h3 class="features-item-title">{{ f.title }}</h3>
                  <div class="features-item-desc">
                    <div class="features-item-desc-inner">
                      <p>{{ f.body }}</p>
                    </div>
                  </div>
                </div>

                <div class="features-progress">
                  <div
                    class="features-progress-bar"
                    :style="{ width: i < active ? '100%' : i === active ? `${subProgress * 100}%` : '0%' }"
                  />
                </div>
              </div>
            </div>

            <!-- Right: preview -->
            <div class="features-preview-wrap">
              <div
                v-for="(f, i) in FEATURES"
                :key="f.id"
                class="features-preview"
                :class="{ 'is-active': i === active }"
              >
                <InstantAlertMock v-if="f.id === 'notification'" :active="i === active" />
                <AutoApplyMock v-else-if="f.id === 'auto-apply'" :active="i === active" />
                <ResumeMock v-else-if="f.id === 'resume'" :active="i === active" />
                <DirectHireMock v-else-if="f.id === 'direct-hire'" :active="i === active" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
