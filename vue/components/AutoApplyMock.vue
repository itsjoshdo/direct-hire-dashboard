<script setup>
/* ── AI Auto Apply ────────────────────────────────────────────────
   A filter + auto-apply engine: job findings stream in from every
   direction into a large intake, the machine filters out the irrelevant
   ones (dropped with an ✗) and auto-applies only to the matches, which
   leave the smaller output pipe in a single line as "✓ Applied". */
import { toRef } from 'vue'
import { SlidersHorizontal, Clock, Cog, X, Check } from 'lucide-vue-next'
import { useCountUp } from '../composables/useCountUp.js'
import { OUT_FEED, OUT_CYCLE, INTAKE_FEEDS } from '../data/features.js'

const props = defineProps({ active: { type: Boolean, default: false } })

const count = useCountUp(300, toRef(props, 'active'), 1900)

const feedDirs = ['tl', 'l', 'bl']
</script>

<template>
  <div class="mch" :key="active ? 'on' : 'off'">
    <div class="mch-header">
      <div class="mch-criteria-bar">
        <span class="mch-criteria-icon"><SlidersHorizontal :size="13" :stroke-width="2.25" /></span>
        <span class="mch-criteria-label">Your Criteria · Set Once</span>
        <span class="mch-criteria-chip">Senior</span>
        <span class="mch-criteria-chip">Remote</span>
        <span class="mch-criteria-chip">$120k+</span>
      </div>
      <div class="mch-clock-pill">
        <Clock :size="12" :stroke-width="2.5" class="mch-clock-icon" /> Around the clock
      </div>
    </div>

    <div class="mch-stage">
      <!-- intake — job findings stream in from three directions -->
      <div v-for="dir in feedDirs" :key="dir" class="mch-feed" :class="`mch-feed--${dir}`">
        <span
          v-for="(co, n) in INTAKE_FEEDS[dir]"
          :key="co.name"
          class="mch-chip"
          :style="{ '--d': `${-n * 0.82}s` }"
        >
          <span class="mch-chip-ico"><img :src="co.logo" :alt="co.name" /></span>
          <span class="mch-chip-bars"><i /><i /></span>
        </span>
      </div>

      <!-- the machine -->
      <div class="mch-unit">
        <span class="mch-mouth mch-mouth--in" />
        <span class="mch-mouth mch-mouth--out" />
        <div class="mch-body">
          <div class="mch-body-top">
            <span class="mch-vent" />
            <div class="mch-leds">
              <i :style="{ '--d': '0s' }" />
              <i :style="{ '--d': '0.4s' }" />
              <i :style="{ '--d': '0.8s' }" />
            </div>
          </div>
          <div class="mch-window">
            <span class="mch-core" />
            <div class="mch-gears">
              <span class="mch-gear mch-gear--1"><Cog :size="46" :stroke-width="1.5" /></span>
              <span class="mch-gear mch-gear--2"><Cog :size="34" :stroke-width="1.5" /></span>
              <span class="mch-gear mch-gear--3"><Cog :size="40" :stroke-width="1.5" /></span>
            </div>
            <span class="mch-scan" />
          </div>
          <div class="mch-readout">
            <div class="mch-readout-num">{{ count }}<i>+</i></div>
            <div class="mch-readout-meta">
              <span class="mch-readout-label">Matched &amp; applied</span>
              <span class="mch-readout-bar"><i /></span>
            </div>
          </div>
        </div>
        <!-- stamp press over the output -->
        <div class="mch-stamp">
          <span class="mch-stamp-rod" />
          <span class="mch-stamp-head"><Check :size="15" :stroke-width="3.5" /></span>
        </div>
      </div>

      <!-- filtered out — irrelevant jobs are discarded -->
      <div class="mch-reject">
        <span
          v-for="n in [0, 1, 2]"
          :key="n"
          class="mch-chip mch-chip--reject"
          :style="{ '--d': `${-n * 1.7}s` }"
        >
          <span class="mch-chip-ico mch-chip-ico--x"><X :size="10" :stroke-width="2.8" /></span>
          <span class="mch-chip-bars"><i /><i /></span>
        </span>
      </div>

      <!-- output — only the matches, applied, leaving in a single line -->
      <div class="mch-out">
        <div
          v-for="(c, i) in OUT_FEED"
          :key="i"
          class="mch-card mch-card--applied"
          :style="{ '--d': `${(i / OUT_FEED.length) * -OUT_CYCLE}s` }"
        >
          <span class="mch-card-logo"><img :src="c.company.logo" :alt="c.company.name" /></span>
          <div class="mch-card-text">
            <span class="mch-card-co">{{ c.company.name }}</span>
            <span class="mch-card-sub mch-card-sub--ok">
              <Check :size="9" :stroke-width="3.5" /> {{ c.role }} · Applied
            </span>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
