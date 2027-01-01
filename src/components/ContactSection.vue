<script setup lang="ts">
import { onBeforeUnmount, ref } from 'vue'
import { profile } from '../data/content'

const status = ref<'idle' | 'copied' | 'failed'>('idle')
const year = new Date().getFullYear()
let timer: number | undefined

async function copyEmail() {
  try {
    await navigator.clipboard.writeText(profile.email)
    status.value = 'copied'
  } catch {
    status.value = 'failed'
  }
  window.clearTimeout(timer)
  timer = window.setTimeout(() => (status.value = 'idle'), 2500)
}

onBeforeUnmount(() => window.clearTimeout(timer))

const labels = { idle: 'Copy email', copied: 'Copied ✓', failed: 'Copy failed' }
</script>

<template>
  <footer id="contact" class="contact">
    <div class="wrap">
      <p class="eyebrow">04 · Contact</p>
      <h2>Full-time opportunities. <em>May 2027.</em></h2>
      <p class="lede">
        I’m available for full-time software engineering roles beginning after graduation in May
        2027.
      </p>

      <a class="email" :href="`mailto:${profile.email}`">{{ profile.email }}</a>

      <div class="actions">
        <button class="button" type="button" @click="copyEmail">
          <span aria-live="polite">{{ labels[status] }}</span>
        </button>
        <a class="button button-ghost" :href="profile.linkedin" target="_blank" rel="noopener">
          LinkedIn ↗
        </a>
        <a class="button button-ghost" :href="profile.github" target="_blank" rel="noopener">
          GitHub ↗
        </a>
        <a class="button button-ghost" :href="profile.resume" download>Resume ↓</a>
      </div>

      <div class="foot">
        <span>© {{ year }} {{ profile.name }}</span>
        <span>Built with Vue</span>
        <a href="#top">Back to top ↑</a>
      </div>
    </div>
  </footer>
</template>

<style scoped>
.contact {
  padding-top: clamp(4.5rem, 10vw, 8rem);
  background: var(--ink);
  color: var(--paper);
}

.eyebrow {
  font-size: 0.78rem;
  font-weight: 700;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  color: var(--accent-bright);
}

h2 {
  margin-block: 1.25rem;
  font-size: clamp(2.8rem, 8vw, 6.5rem);
  line-height: 1;
  letter-spacing: -0.035em;
}

em {
  color: var(--accent-bright);
  font-weight: 400;
}

.lede {
  max-width: 32rem;
  color: #c7d2e3;
  font-size: 1.1rem;
}

.email {
  display: inline-block;
  margin-block: 2.5rem 2rem;
  font: 400 clamp(1.15rem, 4vw, 2.5rem) var(--serif);
  overflow-wrap: anywhere;
  text-underline-offset: 0.3em;
  text-decoration-thickness: 1px;
}

.actions {
  display: flex;
  flex-wrap: wrap;
  gap: 1rem;
}

.button {
  background: var(--paper);
  border-color: var(--paper);
  color: var(--ink);
}

.button-ghost {
  background: transparent;
  color: var(--paper);
}

.foot {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  gap: 1rem;
  margin-top: 5rem;
  padding-block: 1.75rem;
  border-top: 1px solid rgb(255 255 255 / 0.18);
  font-size: 0.85rem;
  color: #c7d2e3;
}
</style>
