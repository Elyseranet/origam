<template>
    <div class="story-shell">
        <button
                v-if="shuffle"
                class="story-btn"
                type="button"
                @click="shuffleCards"
        >
            Shuffle items
        </button>
        <origam-masonry
                v-bind="$attrs"
                :columns="3"
                gap="md"
                class="masonry-host"
        >
            <div
                    v-for="card in cards"
                    :key="card.id"
                    class="card"
                    :style="{ height: card.height + 'px' }"
            >
                <span class="card__index">#{{ card.id }}</span>
                <span class="card__height">{{ card.height }}px</span>
            </div>
        </origam-masonry>
    </div>
</template>

<script setup lang="ts">
    import { ref } from 'vue'

    /*********************************************************
     * Global
     *
     * @description
     * The four Variants of the Histoire Masonry story (`Design`, `Functional`,
     * `Slots - Default`, `Default`): cards + a "Shuffle items" button whose click
     * reorders a reactive list — state a JSON scene cannot hold. The styles are the
     * story's own scoped ones (the specs read heights, positions and `.card`).
     * `count` is 9 (preview) or 16 (all); `shuffle` shows the button; every other
     * attribute goes to `<origam-masonry>`.
     ********************************************************/
    defineOptions({ inheritAttrs: false })

    const props = withDefaults(defineProps<{ count?: 9 | 16, shuffle?: boolean }>(), {
        count: 9,
        shuffle: false
    })

    defineSlots<Record<string, never>>()

    interface ICard { id: number, height: number }

    const SEEDED_HEIGHTS = [180, 240, 110, 320, 200, 150, 280, 130, 220, 170, 260, 140, 310, 190, 250, 160]

    const cards = ref<ICard[]>(SEEDED_HEIGHTS.slice(0, props.count).map((height, i) => ({ id: i + 1, height })))

    const shuffleCards = () => {
        const next = [...cards.value]

        for (let i = next.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1))

            ;[next[i], next[j]] = [next[j], next[i]]
        }

        cards.value = next
    }

    /*********************************************************
     * Expose
     ********************************************************/
    defineExpose({})
</script>

<style scoped>
    .story-shell {
        display: flex;
        flex-direction: column;
        gap: 24px;
        padding: 16px;
    }

    .story-btn {
        align-self: flex-start;
        padding: 6px 12px;
        font: 0.875rem/1 system-ui, sans-serif;
        border: 1px solid var(--origam-color__border---subtle, rgba(0, 0, 0, 0.16));
        border-radius: 4px;
        background: var(--origam-color__surface---default, #fff);
        cursor: pointer;
    }

    .masonry-host {
        padding: 8px;
        border: 1px dashed var(--origam-color__border---subtle, rgba(0, 0, 0, 0.16));
        border-radius: 6px;
        background: var(--origam-color__surface---subtle, #f7f7f7);
    }

    .card {
        padding: 12px;
        background: var(--origam-color__surface---default, #fff);
        border: 1px solid var(--origam-color__border---subtle, rgba(0, 0, 0, 0.12));
        border-radius: 4px;
        font: 0.875rem/1 system-ui, sans-serif;
        color: var(--origam-color__text---primary, #1a1a1a);
        display: flex;
        flex-direction: column;
        justify-content: space-between;
        box-sizing: border-box;
    }

    .card__index {
        font-weight: 600;
    }

    .card__height {
        font-size: 0.75rem;
        color: var(--origam-color__text---secondary, #555);
    }
</style>
