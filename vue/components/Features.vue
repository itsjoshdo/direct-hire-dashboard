<script setup>
import { ref, onMounted, onUnmounted } from 'vue'
import { sources, FEATURES } from '../data/features.js'
import InstantAlertMock from './InstantAlertMock.vue'
import AutoApplyMock from './AutoApplyMock.vue'
import ResumeMock from './ResumeMock.vue'
import DirectHireMock from './DirectHireMock.vue'

const active = ref(0)
const started = ref(false)
const sectionRef = ref(null)

let observer = null

onMounted(() => {
  observer = new IntersectionObserver(
    ([entry]) => { if (entry.isIntersecting) started.value = true },
    { threshold: 0.2 }
  )
  if (sectionRef.value) observer.observe(sectionRef.value)
})

onUnmounted(() => observer && observer.disconnect())

function handleProgressEnd() {
  active.value = (active.value + 1) % FEATURES.length
}
</script>

<template>
  <section ref="sectionRef" class="features" id="features">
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

      <!-- Main content -->
      <div class="container features-body">
        <!-- Left: feature list -->
        <div class="features-list">
          <div
            v-for="(f, i) in FEATURES"
            :key="f.id"
            class="features-item"
            :class="{ 'is-active': i === active }"
            @click="active = i"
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
                v-if="started && i === active"
                :key="`pb-${active}`"
                class="features-progress-bar"
                :style="{ animationDuration: `${f.duration}ms` }"
                @animationend="handleProgressEnd"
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
  </section>
</template>
