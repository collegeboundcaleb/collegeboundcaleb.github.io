import type { Directive } from 'vue'

const observers = new WeakMap<Element, IntersectionObserver>()

/** Fades an element in the first time it scrolls into view. */
export const reveal: Directive<HTMLElement> = {
  mounted(el) {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    // Anything already on screen stays visible, so there is no flash on load
    if (el.getBoundingClientRect().top < window.innerHeight) return

    el.classList.add('reveal')
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry?.isIntersecting) return
      el.classList.add('revealed')
      observer.disconnect()
    })
    observer.observe(el)
    observers.set(el, observer)
  },
  unmounted(el) {
    observers.get(el)?.disconnect()
  },
}
