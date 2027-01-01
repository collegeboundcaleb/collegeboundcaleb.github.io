<script setup lang="ts">
import { findPhoto } from '../data/photos'

const props = defineProps<{
  name: string
  alt: string
  hint: string
  label: string
  tone: 'accent' | 'ink' | 'forest' | 'blue'
}>()

const src = findPhoto(props.name)
const isDev = import.meta.env.DEV
</script>

<template>
  <figure class="slot" :class="`photo-${name}`">
    <img v-if="src" :src="src" :alt="alt" loading="lazy" />

    <div v-else-if="isDev" class="slot-empty">
      <strong>Add a photo</strong>
      <span>{{ hint }}</span>
      <code>src/assets/photos/{{ name }}.jpg</code>
    </div>

    <div v-else class="slot-cover" :class="`tone-${tone}`" aria-hidden="true">
      <span>{{ label }}</span>
    </div>
  </figure>
</template>

<style scoped>
.slot {
  aspect-ratio: 4 / 3;
  overflow: hidden;
  border: 1px solid var(--ink);
  background: var(--paper-2);
  box-shadow: 12px 12px 0 var(--ink);
}

img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: center top;
  transition: transform 0.6s ease;
}

.slot:hover img {
  transform: scale(1.03);
}

.photo-canine-rag {
  background: #fff;
}

.photo-canine-rag img {
  object-fit: contain;
  object-position: center;
}

.photo-canine-rag:hover img {
  transform: scale(1.01);
}

.photo-xr-simulation img {
  object-position: center 34%;
}

.photo-xr-at-arkansas img {
  object-position: center 42%;
}

.slot-empty,
.slot-cover {
  height: 100%;
  display: flex;
  flex-direction: column;
  padding: 1.5rem;
}

.slot-empty {
  align-items: center;
  justify-content: center;
  gap: 0.5rem;
  text-align: center;
  border: 2px dashed var(--muted);
  color: var(--muted);
}

code {
  font-size: 0.75rem;
  overflow-wrap: anywhere;
}

.slot-cover {
  justify-content: flex-end;
  color: #fff;
  font: 500 clamp(2.2rem, 5vw, 3.6rem) / 0.95 var(--serif);
  letter-spacing: -0.03em;
  background-image: repeating-radial-gradient(
    circle at 100% 0,
    transparent 0 34px,
    rgb(255 255 255 / 0.14) 34px 35px
  );
}

.tone-accent {
  background-color: var(--accent);
}

.tone-ink {
  background-color: var(--ink);
}

.tone-forest {
  background-color: #1f4d3a;
}

.tone-blue {
  background-color: #23418f;
}
</style>
