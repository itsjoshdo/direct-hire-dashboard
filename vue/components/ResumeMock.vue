<script setup>
/* ── AI Resume Customizer ─────────────────────────────────────────
   Two-phase story that visualises "re-tune your resume for every role":
   first a job description is scanned and its key requirements are
   extracted, then the resume is re-tailored to match — those same
   keywords injected and an ATS score counting to 99%. */
import { ref, computed, watch, onUnmounted } from 'vue'
import { ScanLine, Clock, Sparkles, Briefcase, MapPin, DollarSign } from 'lucide-vue-next'
import { useCountUp } from '../composables/useCountUp.js'

const props = defineProps({ active: { type: Boolean, default: false } })

const phase = ref('scan') // 'scan' | 'tailor'
const keywords = ['Roadmapping', 'AI / ML', 'Stakeholder Mgmt', 'Go-to-Market']

const score = useCountUp(99, computed(() => props.active && phase.value === 'tailor'), 1500)

/* split the 11000ms feature cycle 50/50 — scan for 5.5s, tailor for
   5.5s, then loop (resets to scan whenever the panel is hidden). */
let timers = []
function clearTimers() {
  timers.forEach(clearTimeout)
  timers = []
}

watch(
  () => props.active,
  (active) => {
    clearTimers()
    if (!active) {
      phase.value = 'scan'
      return
    }
    const run = () => {
      phase.value = 'scan'
      timers.push(setTimeout(() => { phase.value = 'tailor' }, 5500))
      timers.push(setTimeout(run, 11000))
    }
    run()
  },
  { immediate: true }
)

onUnmounted(clearTimers)
</script>

<template>
  <div class="resume-mock" :key="active ? 'on' : 'off'">
    <div v-if="phase === 'scan'" class="resume-stage" key="scan">
      <div class="resume-mock-doc resume-jd">
        <span class="resume-scan" />
        <div class="resume-jd-head">
          <div class="resume-jd-id">
            <div class="resume-jd-logo" />
            <div>
              <div class="resume-doc-name">Senior Product Manager</div>
              <div class="resume-jd-posted"><Clock :size="10" /> Posted 2h ago</div>
            </div>
          </div>
          <span class="resume-jd-badge"><Briefcase :size="11" /> Job Description</span>
        </div>

        <div class="resume-jd-meta">
          <span class="resume-jd-chip"><MapPin :size="11" /> Remote</span>
          <span class="resume-jd-chip"><Briefcase :size="11" /> Full-time</span>
          <span class="resume-jd-chip"><DollarSign :size="11" /> $180k–$220k</span>
        </div>

        <div class="resume-jd-section">
          <div class="resume-jd-label">What you'll do</div>
          <div class="resume-jd-reqs">
            <div class="resume-jd-req"><span class="resume-jd-dot" /><span class="resume-jd-bar" :style="{ width: '90%' }" /></div>
            <div class="resume-jd-req"><span class="resume-jd-dot" /><span class="resume-jd-bar" :style="{ width: '78%' }" /></div>
          </div>
        </div>

        <div class="resume-jd-section">
          <div class="resume-jd-label">Requirements</div>
          <div class="resume-jd-reqs">
            <div v-for="(k, i) in keywords" :key="k" class="resume-jd-req">
              <span class="resume-jd-dot" />
              <span class="resume-jd-tag" :style="{ '--d': `${0.5 + i * 0.42}s` }">{{ k }}</span>
              <span class="resume-jd-bar" :style="{ width: ['34%', '26%', '38%', '28%'][i] }" />
            </div>
          </div>
        </div>
      </div>

      <div class="resume-scanbar">
        <span class="resume-scanbar-icon"><ScanLine :size="18" :stroke-width="2.25" /></span>
        <div class="resume-meter-text">
          <span class="resume-meter-title">Scanning job description</span>
          <span class="resume-meter-sub">Extracting role requirements…</span>
        </div>
      </div>
    </div>

    <div v-else class="resume-stage" key="tailor">
      <div class="resume-mock-doc resume-cv">
        <div class="resume-cv-head">
          <div class="resume-cv-id">
            <div class="resume-cv-avatar" />
            <div>
              <div class="resume-doc-name">My Resume</div>
              <div class="resume-doc-role">Senior Product Manager</div>
            </div>
          </div>
          <div class="resume-cv-contact">
            <span class="resume-cv-contact-line" :style="{ width: '56px' }" />
            <span class="resume-cv-contact-line" :style="{ width: '40px' }" />
            <span class="resume-cv-contact-line" :style="{ width: '48px' }" />
          </div>
        </div>

        <div class="resume-cv-section">
          <div class="resume-cv-label">Summary</div>
          <div class="resume-cv-summary">
            <span class="resume-cv-bar resume-cv-bar--meta" :style="{ width: '97%' }" />
            <span class="resume-cv-bar resume-cv-bar--meta" :style="{ width: '86%' }" />
          </div>
        </div>

        <div class="resume-cv-section">
          <div class="resume-cv-label">Experience</div>
          <div class="resume-cv-entry">
            <div class="resume-cv-entry-top">
              <span class="resume-cv-bar resume-cv-bar--title" :style="{ width: '150px' }" />
              <span class="resume-cv-bar resume-cv-bar--date" :style="{ width: '58px' }" />
            </div>
            <span class="resume-cv-bar resume-cv-bar--meta" :style="{ width: '34%' }" />
            <div class="resume-cv-bullets">
              <span class="resume-cv-bullet"><i /><b :style="{ width: '88%' }" /></span>
            </div>
          </div>
          <div class="resume-cv-entry">
            <div class="resume-cv-entry-top">
              <span class="resume-cv-bar resume-cv-bar--title" :style="{ width: '128px' }" />
              <span class="resume-cv-bar resume-cv-bar--date" :style="{ width: '52px' }" />
            </div>
            <span class="resume-cv-bar resume-cv-bar--meta" :style="{ width: '30%' }" />
          </div>
        </div>

        <div class="resume-cv-section">
          <div class="resume-cv-label">Education</div>
          <div class="resume-cv-entry">
            <div class="resume-cv-entry-top">
              <span class="resume-cv-bar resume-cv-bar--title" :style="{ width: '138px' }" />
              <span class="resume-cv-bar resume-cv-bar--date" :style="{ width: '50px' }" />
            </div>
            <span class="resume-cv-bar resume-cv-bar--meta" :style="{ width: '28%' }" />
          </div>
        </div>

        <div class="resume-cv-section">
          <div class="resume-cv-label">Skills · tailored to role</div>
          <div class="resume-doc-keywords">
            <span
              v-for="(k, i) in keywords"
              :key="k"
              class="resume-kw"
              :style="{ '--d': `${0.35 + i * 0.22}s` }"
            >
              <Sparkles :size="11" /> {{ k }}
            </span>
          </div>
        </div>
      </div>

      <div class="resume-meter">
        <div class="resume-meter-ring" :style="{ '--p': `${score * 3.6}deg` }">
          <span class="resume-meter-num">{{ score }}<i>%</i></span>
        </div>
        <div class="resume-meter-text">
          <span class="resume-meter-title">ATS Score · Tailored</span>
          <span class="resume-meter-sub">Re-tuned for this role</span>
        </div>
      </div>
    </div>
  </div>
</template>
