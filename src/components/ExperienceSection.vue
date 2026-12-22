<script setup lang="ts">
import { experience } from '../data/content'
import PhotoSlot from './PhotoSlot.vue'
</script>

<template>
  <section id="experience" class="section wrap">
    <header class="section-head">
      <span class="number">02</span>
      <h2>Experience</h2>
      <p>Enterprise engineering, XR research and a student organization of my own.</p>
    </header>

    <article v-for="job in experience" :key="job.company" v-reveal class="job">
      <div>
        <h3>{{ job.company }}</h3>
        <p class="place">{{ job.place }}</p>
      </div>

      <div>
        <div v-for="role in job.roles" :key="role.title" class="role">
          <h4>{{ role.title }}</h4>
          <p class="dates">{{ role.dates }}</p>
          <ul class="points">
            <li v-for="point in role.points" :key="point">{{ point }}</li>
          </ul>
        </div>
      </div>
    </article>

    <article v-reveal class="leadership">
      <div>
        <p class="eyebrow">Leadership · Jan 2025 – Present</p>
        <h3>XR at Arkansas</h3>
        <p class="role-name">Founder &amp; President</p>
        <ul class="points">
          <li>
            Founded and direct a Registered Student Organization of 10+ student developers building
            extended reality projects.
          </li>
          <li>
            Architect and lead hands-on workshops on XR marker tracking, 3D modeling in Blender and
            Unity/OpenXR fundamentals.
          </li>
        </ul>
      </div>

      <PhotoSlot
        class="visual"
        name="xr-at-arkansas"
        alt="Caleb leading an XR at Arkansas workshop"
        hint="You teaching a workshop, or the club together"
        label="XR at Arkansas"
        tone="accent"
      />
    </article>
  </section>
</template>

<style scoped>
.job {
  display: grid;
  grid-template-columns: 1fr 2fr;
  gap: 2rem;
  padding-block: 2.5rem;
  border-top: 1px solid var(--rule);
}

h3 {
  font-size: 1.75rem;
  line-height: 1.15;
}

.place,
.dates {
  font-size: 0.88rem;
  color: var(--muted);
}

.place {
  margin-top: 0.5rem;
}

.role + .role {
  margin-top: 2.25rem;
}

h4 {
  font-size: 1.1rem;
}

.dates {
  margin-bottom: 0.75rem;
}

.leadership {
  display: grid;
  grid-template-columns: 1fr 1fr;
  align-items: center;
  gap: clamp(2rem, 6vw, 5rem);
  margin-top: 1.5rem;
  padding-block: 3.5rem 1rem;
  border-top: 1px solid var(--ink);
}

.leadership h3 {
  margin-top: 0.75rem;
  font-size: clamp(2rem, 4vw, 3rem);
}

.eyebrow {
  font-size: 0.78rem;
  font-weight: 700;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  color: var(--accent);
}

.role-name {
  margin-bottom: 1rem;
  font-weight: 600;
}

@media (max-width: 820px) {
  .job,
  .leadership {
    grid-template-columns: 1fr;
  }

  .job {
    gap: 1.25rem;
  }

  .visual {
    margin-right: 12px;
  }
}
</style>
