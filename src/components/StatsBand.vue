<script setup lang="ts">
import { stats } from '../data/content'
</script>

<template>
  <section class="stats" aria-label="Highlights">
    <dl class="wrap grid">
      <div v-for="stat in stats" :key="stat.value" class="stat">
        <dt>
          {{ stat.value }} <small v-if="stat.unit">{{ stat.unit }}</small>
        </dt>
        <dd>{{ stat.label }}</dd>
      </div>
    </dl>
  </section>
</template>

<style scoped>
.stats {
  background: var(--ink);
  color: var(--paper);
}

.grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
}

.stat {
  padding: 2.5rem 1.5rem;
  border-left: 1px solid rgb(255 255 255 / 0.18);
}

.stat:first-child {
  border-left: 0;
  padding-left: 0;
}

dt {
  font: 500 clamp(2.6rem, 4.5vw, 3.8rem) / 1 var(--serif);
  letter-spacing: -0.03em;
}

small {
  font: italic 400 1.2rem var(--serif);
  letter-spacing: 0;
  color: var(--accent-bright);
}

dd {
  margin-top: 0.85rem;
  font-size: 0.93rem;
  color: #c7d2e3;
}

@media (max-width: 820px) {
  .grid {
    grid-template-columns: repeat(2, 1fr);
  }

  .stat {
    padding: 1.75rem 1rem;
  }

  .stat:nth-child(odd) {
    border-left: 0;
    padding-left: 0;
  }
}

@media (max-width: 420px) {
  .grid {
    grid-template-columns: 1fr;
  }

  .stat {
    padding-inline: 0;
    border-left: 0;
  }
}
</style>
