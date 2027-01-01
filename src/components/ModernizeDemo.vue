<script setup lang="ts">
import { ref } from 'vue'

/** How much of the modern screen is revealed, in percent */
const reveal = ref(60)

const rows = [
  { id: '000182', region: 'Central', status: 'Ready' },
  { id: '000183', region: 'West', status: 'Ready' },
  { id: '000184', region: 'South', status: 'Review' },
  { id: '000185', region: 'West', status: 'Ready' },
]
</script>

<template>
  <section class="rebuild">
    <div class="wrap">
      <header v-reveal class="head">
        <h2>Legacy systems rebuilt <em>for web access.</em></h2>
        <p>
          At ArcBest, I replace legacy terminal screens with web applications that reduce manual
          steps and make data easier to review. One rebuild is estimated to save business users about
          150 hours each year.
        </p>
      </header>

      <figure v-reveal>
        <div class="frame" :style="{ '--split': `${100 - reveal}%` }">
          <div class="screen terminal" aria-hidden="true">
            <pre>
 OPS0420        RECORD MAINTENANCE
 ----------------------------------
 ENTER ONE RECORD PER SCREEN

 RECORD ID  . . . 000184
 REGION CD  . . . 07
 STATUS CD  . . . H_
 EFF DATE . . . . 060126

 *** INVALID STATUS CODE ***

 PF1=HELP  PF3=EXIT  PF5=SAVE</pre>
          </div>

          <div class="screen modern" aria-hidden="true">
            <div class="sidebar">
              <strong>Operations</strong>
              <span class="current">Bulk update</span>
              <span>Records</span>
              <span>History</span>
            </div>
            <div class="content">
              <div class="app-bar">
                <strong>Bulk update</strong>
                <span class="chip">records.csv ✓</span>
              </div>
              <div class="row labels">
                <span>Record</span>
                <span>Region</span>
                <span>Status</span>
              </div>
              <div v-for="row in rows" :key="row.id" class="row">
                <span>{{ row.id }}</span>
                <span>{{ row.region }}</span>
                <span class="pill" :class="{ warn: row.status === 'Review' }">{{ row.status }}</span>
              </div>
              <span class="apply">Apply changes</span>
            </div>
          </div>

          <div class="handle" aria-hidden="true"><span>⇆</span></div>

          <input
            v-model.number="reveal"
            type="range"
            min="0"
            max="100"
            aria-label="Reveal the modern web app over the legacy terminal screen"
          />
        </div>
        <figcaption>
          Interactive comparison using sample data, not ArcBest’s actual screens.
        </figcaption>
      </figure>
    </div>
  </section>
</template>

<style scoped>
.rebuild {
  padding-block: clamp(4rem, 9vw, 7rem);
  background: var(--paper-2);
  border-block: 1px solid var(--ink);
}

.head {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 2rem;
  align-items: end;
  margin-bottom: 3rem;
}

h2 {
  font-size: clamp(2.2rem, 4.5vw, 3.6rem);
  line-height: 1.05;
}

em {
  color: var(--accent);
  font-weight: 400;
}

.head p {
  color: var(--muted);
  font-size: 1.05rem;
}

.frame {
  container-type: inline-size;
  position: relative;
  aspect-ratio: 16 / 9;
  max-width: 62rem;
  margin-inline: auto;
  overflow: hidden;
  border: 1px solid var(--ink);
  box-shadow: 14px 14px 0 var(--ink);
  user-select: none;
}

.screen {
  position: absolute;
  inset: 0;
  overflow: hidden;
  font-size: 1.75cqw;
}

.terminal {
  background: #07140b;
  color: #5dfc8a;
  padding: 2.5cqw;
}

pre {
  font: 1em / 1.55 ui-monospace, 'Cascadia Code', Consolas, monospace;
}

.modern {
  display: grid;
  grid-template-columns: 38% 1fr;
  background: #fff;
  clip-path: inset(0 0 0 var(--split));
}

.sidebar {
  display: flex;
  flex-direction: column;
  gap: 0.6em;
  padding: 3.5cqw 2.5cqw;
  background: var(--paper);
  border-right: 1px solid #e4e4e4;
}

.sidebar strong {
  margin-bottom: 0.6em;
  font: 600 1.35em var(--serif);
}

.sidebar span {
  padding: 0.45em 0.8em;
  border-radius: 0.5em;
}

.sidebar .current {
  background: var(--ink);
  color: var(--paper);
}

.content {
  display: flex;
  flex-direction: column;
  padding: 3.5cqw;
}

.app-bar {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 1.5cqw;
  font-size: 1.35em;
}

.chip,
.pill {
  border-radius: 999px;
  padding: 0.2em 0.8em;
  font-size: 0.75em;
  font-weight: 600;
  background: #dcefe2;
  color: #17603a;
}

.row {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  justify-items: start;
  padding-block: 0.75em;
  border-bottom: 1px solid #e4e4e4;
}

.labels {
  font-size: 0.8em;
  font-weight: 700;
  text-transform: uppercase;
  color: #666;
}

.warn {
  background: #fdf0cf;
  color: #7a5200;
}

.apply {
  align-self: flex-end;
  margin-top: auto;
  padding: 0.7em 1.4em;
  border-radius: 0.5em;
  background: var(--accent);
  color: #fff;
  font-weight: 600;
}

.handle {
  position: absolute;
  inset-block: 0;
  left: var(--split);
  width: 3px;
  translate: -50%;
  background: var(--accent);
  pointer-events: none;
}

.handle span {
  position: absolute;
  top: 50%;
  left: 50%;
  translate: -50% -50%;
  display: grid;
  place-items: center;
  width: 2.75rem;
  height: 2.75rem;
  border-radius: 50%;
  background: var(--accent);
  color: #fff;
  font-size: 1.2rem;
}

/* The slider moves the reveal from the right edge, so mirror it to follow the pointer */
input {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  margin: 0;
  opacity: 0;
  cursor: ew-resize;
  direction: rtl;
  touch-action: pan-y;
}

.frame:has(input:focus-visible) {
  outline: 3px solid var(--accent);
  outline-offset: 4px;
}

figcaption {
  margin-top: 2rem;
  text-align: center;
  font-size: 0.85rem;
  color: var(--muted);
}

@media (max-width: 720px) {
  .head {
    grid-template-columns: 1fr;
  }

  .frame {
    aspect-ratio: 1;
    margin-right: 14px;
  }

  .screen {
    font-size: 3.6cqw;
  }

  .terminal {
    padding: 4cqw 2cqw;
  }

  .modern {
    grid-template-columns: 34% 1fr;
  }

  .sidebar,
  .content {
    padding: 4cqw 2cqw;
  }

  .sidebar span {
    padding-inline: 0.4em;
  }

  .chip {
    display: none;
  }
}
</style>
