<script setup>
/* ── Instant Job Notification ─────────────────────────────────────
   A live monitoring console. A dense grid of company career pages is
   continuously swept by a radar; the instant a page posts a new role
   the tile pings and an alert fires — and a head-start timeline shows
   JobNova alerting you *now*, hours before the role surfaces on the
   job boards. */
import { ref, watch, onUnmounted } from 'vue'
import { ScanLine, Bell, Zap } from 'lucide-vue-next'
import { PAGE_COUNT, initialTiles, flipTiles } from '../data/features.js'

const props = defineProps({ active: { type: Boolean, default: false } })

const tiles = ref(Array(PAGE_COUNT).fill(null))
const hit = ref(null)
const pages = ref(15000)

let flipTimer = 0
let pagesRaf = 0
let pagesTicker = 0

function clearAll() {
  clearInterval(flipTimer)
  cancelAnimationFrame(pagesRaf)
  clearInterval(pagesTicker)
}

watch(
  () => props.active,
  (active) => {
    clearAll()

    if (!active) {
      tiles.value = Array(PAGE_COUNT).fill(null)
      hit.value = null
      pages.value = 15000
      return
    }

    /* Flip a tile to a newly-detected company on a steady cadence. */
    const first = flipTiles(initialTiles())
    tiles.value = first.tiles
    hit.value = first.hit
    flipTimer = setInterval(() => {
      const next = flipTiles(tiles.value)
      tiles.value = next.tiles
      hit.value = next.hit
    }, 3400)

    /* Ramp the live "pages watched" counter, then keep it ticking. */
    const start = performance.now()
    const from = 15000, to = 15247, dur = 1400
    const tick = (now) => {
      const t = Math.min((now - start) / dur, 1)
      const eased = 1 - Math.pow(1 - t, 3)
      pages.value = Math.round(from + (to - from) * eased)
      if (t < 1) pagesRaf = requestAnimationFrame(tick)
    }
    pagesRaf = requestAnimationFrame(tick)
    pagesTicker = setInterval(() => {
      pages.value += Math.floor(Math.random() * 2) + 1
    }, 1100)
  },
  { immediate: true }
)

onUnmounted(clearAll)
</script>

<template>
  <div class="ijn" :key="active ? 'on' : 'off'">
    <!-- Header — scanner status bar -->
    <div class="ijn-head">
      <div class="ijn-scanner">
        <span class="ijn-scan-icon"><ScanLine :size="16" :stroke-width="2.25" /></span>
        <div class="ijn-scan-copy">
          <span class="ijn-scan-title">
            Monitoring <b class="ijn-scan-num">{{ pages.toLocaleString() }}+</b> career pages
          </span>
          <span class="ijn-scan-status">
            <span class="ijn-scan-track"><span class="ijn-scan-sweep" /></span>
            Scanning in real time
          </span>
        </div>
      </div>
    </div>

    <!-- Monitoring grid with rotating radar sweep -->
    <div class="ijn-grid-wrap">
      <span class="ijn-radar" />
      <span class="ijn-radar-ring" />
      <div class="ijn-grid">
        <template v-for="(tile, i) in tiles" :key="i">
          <div
            v-if="tile"
            class="ijn-cell ijn-cell--logo"
            :class="{ 'is-hit': hit && hit.cell === i }"
          >
            <img :src="tile.logo" :alt="tile.name" />
            <template v-if="hit && hit.cell === i">
              <span class="ijn-ping" />
              <span class="ijn-new-tag"><Zap :size="9" :stroke-width="2.5" /> New</span>
            </template>
          </div>
          <div
            v-else
            class="ijn-cell ijn-cell--page"
            :style="{ '--d': `${(i % 5) * 0.4 + i * 0.07}s` }"
          >
            <span class="ijn-page-bar" />
            <span class="ijn-page-bar ijn-page-bar--short" />
          </div>
        </template>
      </div>
    </div>

    <!-- Instant alert — you're first -->
    <div class="ijn-alert" :key="hit ? `${hit.cell}-${hit.company.name}` : 'init'">
      <span class="ijn-alert-icon"><Bell :size="17" :stroke-width="2.25" /></span>
      <div class="ijn-alert-body">
        <div class="ijn-alert-top">
          <span class="ijn-alert-title">New opening detected</span>
          <span class="ijn-first"><Zap :size="11" :stroke-width="2.5" /> You're first</span>
        </div>
        <span class="ijn-alert-meta">
          {{ hit ? `${hit.role} at ${hit.company.name} · just now` : 'Scanning for new postings…' }}
        </span>
      </div>
    </div>
  </div>
</template>
