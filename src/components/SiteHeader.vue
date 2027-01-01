<script setup lang="ts">
import { ref } from 'vue'
import { profile } from '../data/content'

const open = ref(false)
const links = [
  { href: '#work', label: 'Work' },
  { href: '#experience', label: 'Experience' },
  { href: '#about', label: 'About' },
  { href: '#contact', label: 'Contact' },
]
</script>

<template>
  <header id="top" class="header" @keydown.esc="open = false">
    <div class="wrap bar">
      <a class="brand" href="#top" @click="open = false">{{ profile.name }}</a>

      <button
        class="toggle"
        type="button"
        :aria-expanded="open"
        aria-controls="site-nav"
        @click="open = !open"
      >
        {{ open ? 'Close' : 'Menu' }}
      </button>

      <nav id="site-nav" :class="{ open }" aria-label="Main">
        <a v-for="link in links" :key="link.href" :href="link.href" @click="open = false">
          {{ link.label }}
        </a>
        <a class="resume" :href="profile.resume" target="_blank" rel="noopener">Resume ↗</a>
      </nav>
    </div>
  </header>
</template>

<style scoped>
.header {
  position: sticky;
  top: 0;
  z-index: 20;
  background: rgb(238 242 248 / 0.92);
  backdrop-filter: blur(10px);
  border-bottom: 1px solid var(--ink);
}

.bar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  min-height: 4.25rem;
}

.brand {
  font: 600 1.35rem var(--serif);
  letter-spacing: -0.02em;
  text-decoration: none;
}

nav {
  display: flex;
  align-items: center;
  gap: 2rem;
  font-size: 0.95rem;
  font-weight: 500;
}

nav a {
  text-decoration: none;
}

nav a:not(.resume):hover {
  color: var(--accent);
}

.resume {
  padding: 0.5rem 1.1rem;
  background: var(--ink);
  color: var(--paper);
  border-radius: 999px;
}

.resume:hover {
  background: var(--accent);
}

.toggle {
  display: none;
}

@media (max-width: 720px) {
  .toggle {
    display: block;
    background: none;
    border: 1px solid var(--ink);
    border-radius: 999px;
    padding: 0.4rem 1rem;
    font: 500 0.9rem var(--sans);
    cursor: pointer;
  }

  nav {
    display: none;
    width: 100%;
    flex-direction: column;
    align-items: flex-start;
    gap: 1.1rem;
    padding: 0.5rem 0 1.5rem;
    font-size: 1.1rem;
  }

  nav.open {
    display: flex;
  }
}
</style>
