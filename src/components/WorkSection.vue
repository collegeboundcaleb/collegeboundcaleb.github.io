<script setup lang="ts">
import { projects } from '../data/content'
import PhotoSlot from './PhotoSlot.vue'
</script>

<template>
  <section id="work" class="section wrap">
    <header class="section-head">
      <span class="number">01</span>
      <h2>Project work</h2>
      <p>Full-stack and AI applications for campus organizations, public information and healthcare training.</p>
    </header>

    <article v-for="project in projects" :key="project.title" v-reveal class="story">
      <PhotoSlot
        class="visual"
        :name="project.photo"
        :alt="project.photoAlt"
        :hint="project.photoHint"
        :label="project.title"
        :tone="project.tone"
      />

      <div class="text">
        <p class="meta">
          <span class="status">{{ project.status }}</span>
          {{ project.meta }}
        </p>
        <h3>{{ project.title }}</h3>
        <p class="summary">{{ project.summary }}</p>
        <ul class="points">
          <li v-for="point in project.points" :key="point">{{ point }}</li>
        </ul>
        <ul class="tags" aria-label="Technologies">
          <li v-for="tech in project.tech" :key="tech">{{ tech }}</li>
        </ul>
        <div v-if="project.links" class="project-links">
          <a
            v-for="link in project.links"
            :key="link.href"
            class="text-link"
            :href="link.href"
            target="_blank"
            rel="noopener"
          >
            {{ link.label }} ↗
          </a>
        </div>
      </div>
    </article>
  </section>
</template>

<style scoped>
.story {
  display: grid;
  grid-template-columns: 1.15fr 1fr;
  align-items: center;
  gap: clamp(2rem, 6vw, 5rem);
  padding-block: clamp(2.5rem, 6vw, 4.5rem);
  border-top: 1px solid var(--rule);
}

.story:nth-of-type(even) .visual {
  order: 2;
}

.meta {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0.75rem;
  font-size: 0.85rem;
  color: var(--muted);
}

.status {
  padding: 0.15rem 0.7rem;
  border: 1px solid var(--accent);
  border-radius: 999px;
  color: var(--accent);
  font-size: 0.72rem;
  font-weight: 700;
  letter-spacing: 0.08em;
  text-transform: uppercase;
}

h3 {
  margin-block: 1rem 0.5rem;
  font-size: clamp(2rem, 3.4vw, 2.75rem);
  line-height: 1.08;
}

.summary {
  margin-block: 0.75rem;
  color: var(--muted);
}

.points {
  margin-bottom: 1.5rem;
}

.project-links {
  display: flex;
  flex-wrap: wrap;
  gap: 1rem 1.5rem;
  margin-top: 1.5rem;
}

@media (max-width: 820px) {
  .story {
    grid-template-columns: 1fr;
  }

  .story:nth-of-type(even) .visual {
    order: 0;
  }

  .visual {
    margin-right: 12px;
  }
}
</style>
