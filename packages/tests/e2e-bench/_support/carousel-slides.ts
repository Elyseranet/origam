/*********************************************************
 * Slides of `OrigamCarousel.story.vue` (#1727 L5b)
 *
 * @description
 * The same four slides the Histoire story declared in its `<script setup>`, as
 * data: the scene builder (`n()`) and the `test:Carousel*` fixtures (scoped
 * slots a scene cannot carry) both read them, so they stay in step.
 ********************************************************/
export const SLIDES = [
    { label: 'Slide 1', color: '#1976d2' },
    { label: 'Slide 2', color: '#388e3c' },
    { label: 'Slide 3', color: '#d32f2f' },
    { label: 'Slide 4', color: '#f57c00' }
]

/** The inline style of a slide's content `<div>`, as the story wrote it. */
export const slideStyle = (color: string): string =>
    `background: ${color}; height: 100%; display: flex; align-items: center; justify-content: center; font-size: 1.5rem; color: white;`
