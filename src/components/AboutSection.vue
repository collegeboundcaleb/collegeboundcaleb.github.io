<script setup lang="ts">
import { skills, strengths } from '../data/content'
import { findPhoto } from '../data/photos'

const photo = findPhoto('about')
</script>

<template>
  <section id="about" class="section wrap">
    <header class="section-head">
      <span class="number">03</span>
      <h2>About me</h2>
      <p>My experience beyond the project list.</p>
    </header>

    <div class="intro">
      <img
        v-if="photo"
        v-reveal
        :src="photo"
        alt="Caleb presenting a software project to an audience"
        width="1050"
        height="1400"
        loading="lazy"
      />

      <ol>
        <li v-for="strength in strengths" :key="strength.title" v-reveal>
          <h3>{{ strength.title }}</h3>
          <p>{{ strength.body }}</p>
        </li>
      </ol>
    </div>

    <div v-reveal class="details">
      <div class="education">
        <h3>Education</h3>
        <p class="school">University of Arkansas</p>
        <p>Honors B.S. in Computer Science, Minor in Mathematics</p>
        <p class="muted">Expected May 2027 · GPA 3.85</p>
        <ul class="points">
          <li>Student Undergraduate Research Fellowship (2026)</li>
          <li>Chancellor’s &amp; Dean’s List (2024–2026)</li>
        </ul>
      </div>

      <div>
        <h3>Technical toolkit</h3>
        <div v-for="skill in skills" :key="skill.group" class="skill">
          <h4>{{ skill.group }}</h4>
          <ul class="tags">
            <li v-for="item in skill.items" :key="item">{{ item }}</li>
          </ul>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.intro {
  display: grid;
  grid-template-columns: 1fr 1.1fr;
  gap: clamp(2rem, 6vw, 5rem);
  align-items: center;
}

img {
  width: 100%;
  aspect-ratio: 4 / 5;
  object-fit: cover;
  object-position: center 58%;
  border: 1px solid var(--ink);
  box-shadow: 12px 12px 0 var(--accent);
}

ol {
  list-style: none;
}

ol li {
  padding-block: 1.6rem;
  border-bottom: 1px solid var(--rule);
}

ol li:last-child {
  border-bottom: 0;
}

ol h3 {
  font-size: clamp(1.6rem, 2.8vw, 2.2rem);
  margin-bottom: 0.4rem;
}

ol p,
.muted {
  color: var(--muted);
}

.details {
  display: grid;
  grid-template-columns: 1fr 1.6fr;
  gap: clamp(2rem, 6vw, 5rem);
  margin-top: 4.5rem;
  padding-top: 3rem;
  border-top: 1px solid var(--ink);
}

.details h3 {
  margin-bottom: 1.25rem;
  font-size: 1.75rem;
}

.school {
  font-weight: 600;
}

.education .points {
  margin-top: 1rem;
}

.skill + .skill {
  margin-top: 1.5rem;
}

h4 {
  margin-bottom: 0.6rem;
  font-size: 0.78rem;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  color: var(--muted);
}

@media (max-width: 820px) {
  .intro,
  .details {
    grid-template-columns: 1fr;
  }

  img {
    width: calc(100% - 12px);
  }
}
</style>
