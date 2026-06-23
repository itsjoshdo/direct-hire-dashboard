<script setup>
/* ── Direct Hire Signal ───────────────────────────────────────────
   Hiring managers with their referral status and a confirmation banner. */
import { Check } from 'lucide-vue-next'

const props = defineProps({ active: { type: Boolean, default: false } })

const managers = [
  { initial: 'O', color: '#635BFF', photo: '/img/headshots/olivia-bennet.png',  name: 'Olivia Bennett', title: 'Head of Engineering',  company: 'Stripe',    status: 'referred'    },
  { initial: 'M', color: '#5E6AD2', photo: '/img/headshots/marcus-webb.png',    name: 'Marcus Webb',    title: 'Design Lead',           company: 'Figma',     status: 'connected'   },
  { initial: 'S', color: '#E50914', photo: '/img/headshots/sofia-ramirez.png',  name: 'Sofia Ramirez',  title: 'VP of Product',         company: 'Netflix',   status: 'signal-sent' },
  { initial: 'A', color: '#4285F4', photo: '/img/headshots/amara-okafor.png',   name: 'Amara Okafor',   title: 'Engineering Manager',   company: 'Google',    status: 'referred'    },
  { initial: 'A', color: '#0866FF', photo: '/img/headshots/aisha-rahman.png',   name: 'Aisha Rahman',   title: 'Head of Talent',        company: 'Meta',      status: 'connected'   },
  { initial: 'T', color: '#1DB954', photo: '/img/headshots/tom-bradley.png',    name: 'Tom Bradley',    title: 'Senior Recruiter',      company: 'Spotify',   status: 'signal-sent' },
  { initial: 'M', color: '#FF0000', photo: '/img/headshots/mei-lin.png',        name: 'Mei Lin',        title: 'Creative Director',     company: 'Adobe',     status: 'referred'    },
  { initial: 'D', color: '#FF9900', photo: '/img/headshots/diego-morales.png',  name: 'Diego Morales',  title: 'Operations Manager',    company: 'Amazon',    status: 'connected'   },
  { initial: 'A', color: '#FF5A5F', photo: '/img/headshots/arjun-gupta.png',    name: 'Arjun Gupta',    title: 'Engineering Lead',      company: 'Airbnb',    status: 'signal-sent' },
  { initial: 'F', color: '#00C4CC', photo: '/img/headshots/fatima-ahmadi.png',  name: 'Fatima Ahmadi',  title: 'Head of Design',        company: 'Canva',     status: 'referred'    },
  { initial: 'H', color: '#0061FF', photo: '/img/headshots/hamza-haddad.png',   name: 'Hamza Haddad',   title: 'Director of Product',   company: 'Uber',      status: 'connected'   },
  { initial: 'M', color: '#1DB954', photo: '/img/headshots/mathew-wang.png',    name: 'Mathew Wang',    title: 'VP of Engineering',     company: 'Dropbox',   status: 'signal-sent' },
]
const loop = [...managers, ...managers]

const statusLabel = (status) =>
  status === 'referred' ? '✓ Referred' : status === 'connected' ? 'Connected' : 'Signal sent'
</script>

<template>
  <div class="dhm" :key="active ? 'on' : 'off'">
    <div class="dhm-stream">
      <div class="dhm-track">
        <div v-for="(m, i) in loop" :key="i" class="dhm-row">
          <div class="dhm-avatar" :style="{ background: m.color }">
            <img class="dhm-avatar-img" :src="m.photo" :alt="m.name" loading="lazy" />
          </div>
          <div class="dhm-info">
            <span class="dhm-name">{{ m.name }}</span>
            <span class="dhm-role">{{ m.title }} · {{ m.company }}</span>
          </div>
          <span class="dhm-status" :class="`dhm-status--${m.status}`">
            {{ statusLabel(m.status) }}
          </span>
        </div>
      </div>
    </div>

    <div class="dhm-confirm">
      <div class="dhm-confirm-glow" />
      <div class="dhm-confirm-left">
        <span class="dhm-confirm-icon"><Check :size="14" :stroke-width="3" /></span>
        <div class="dhm-confirm-copy">
          <span class="dhm-confirm-title">Referral confirmed</span>
          <span class="dhm-confirm-sub">Olivia Bennett · Head of Engineering at Stripe</span>
        </div>
      </div>
    </div>
  </div>
</template>
