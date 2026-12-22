<script setup lang="ts">
import { profile } from '../data/content'
import { findPhoto } from '../data/photos'

const headshot = findPhoto('headshot')
</script>

<template>
  <section class="hero wrap">
    <div class="copy">
      <p class="kicker">
        <span class="dot" aria-hidden="true"></span>
        Graduating May 2027 · Open to full-time opportunities
      </p>

      <h1>
        I turn slow, old workflows into software people <em>actually like using.</em>
      </h1>

      <p class="lede">
        I’m Caleb, a full-stack software engineer working in C#, .NET, Vue and TypeScript. I build at
        ArcBest while finishing an Honors B.S. in Computer Science at the University of Arkansas.
      </p>

      <div class="actions">
        <a class="button" href="#work">See my work</a>
        <a class="button button-ghost" :href="profile.resume" download>Download resume</a>
      </div>
    </div>

    <div class="portrait">
      <div class="disc" aria-hidden="true"></div>
      <img
        v-if="headshot"
        :src="headshot"
        alt="Professional portrait of Caleb Carpenter"
        width="768"
        height="992"
      />

      <svg class="stamp" viewBox="0 0 200 200" aria-hidden="true">
        <circle cx="100" cy="100" r="98" />
        <defs>
          <path id="ring" d="M100 100 m-74 0 a74 74 0 1 1 148 0 a74 74 0 1 1 -148 0" />
        </defs>
        <text>
          <textPath href="#ring" textLength="462">OPEN TO WORK • MAY 2027 • SOFTWARE •</textPath>
        </text>
        <text class="star" x="100" y="118" text-anchor="middle">✳</text>
      </svg>
    </div>
  </section>
</template>

<style scoped>
.hero {
  display: grid;
  grid-template-columns: 1.35fr 1fr;
  align-items: center;
  gap: clamp(2rem, 6vw, 5rem);
  padding-block: clamp(3rem, 8vw, 6.5rem);
}

.kicker {
  display: flex;
  align-items: center;
  gap: 0.65rem;
  margin-bottom: 1.5rem;
  font-size: 0.82rem;
  font-weight: 600;
  letter-spacing: 0.1em;
  text-transform: uppercase;
}

.dot {
  flex: none;
  width: 0.6rem;
  height: 0.6rem;
  border-radius: 50%;
  background: var(--accent);
}

h1 {
  font-size: clamp(2.6rem, 6vw, 4.9rem);
  line-height: 1.02;
  letter-spacing: -0.035em;
}

em {
  color: var(--accent);
  font-weight: 400;
}

.lede {
  max-width: 34rem;
  margin-block: 1.75rem 2rem;
  font-size: 1.15rem;
  color: var(--muted);
}

.actions {
  display: flex;
  flex-wrap: wrap;
  gap: 1rem;
}

.portrait {
  position: relative;
  width: 100%;
  max-width: 27rem;
  justify-self: center;
}

.portrait img {
  position: relative;
  width: 100%;
  aspect-ratio: 4 / 5;
  object-fit: cover;
  object-position: center 18%;
}

.disc {
  position: absolute;
  inset: 5%;
  border-radius: 50%;
  background: var(--accent);
  translate: 7% 5%;
}

.stamp {
  position: absolute;
  width: 36%;
  left: -4%;
  bottom: -4%;
  animation: spin 28s linear infinite;
}

.stamp circle {
  fill: var(--ink);
}

.stamp text {
  fill: var(--paper);
  font: 600 14px var(--sans);
  letter-spacing: 0.08em;
}

.stamp .star {
  font-size: 56px;
}

@keyframes spin {
  to {
    rotate: 360deg;
  }
}

@media (max-width: 820px) {
  .hero {
    grid-template-columns: 1fr;
  }

  .portrait {
    max-width: 20rem;
  }
}
</style>
