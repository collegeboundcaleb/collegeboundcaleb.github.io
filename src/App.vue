<script setup lang="ts">
import SiteHeader from './components/SiteHeader.vue'
import HeroSection from './components/HeroSection.vue'
import StatsBand from './components/StatsBand.vue'
import WorkSection from './components/WorkSection.vue'
import ModernizeDemo from './components/ModernizeDemo.vue'
import ExperienceSection from './components/ExperienceSection.vue'
import AboutSection from './components/AboutSection.vue'
import ContactSection from './components/ContactSection.vue'
</script>

<template>
  <a class="skip" href="#main">Skip to content</a>
  <SiteHeader />
  <main id="main">
    <HeroSection />
    <StatsBand />
    <WorkSection />
    <ModernizeDemo />
    <ExperienceSection />
    <AboutSection />
  </main>
  <ContactSection />
</template>
