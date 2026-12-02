<template>
    <section
            class="pg-dock"
            :aria-label="dockLabel"
            data-cy="playground-dock"
    >
        <div class="pg-dock__bar">
            <origam-tabs
                    v-model="tab"
                    :aria-label="dockLabel"
            >
                <origam-tab
                        v-for="item in tabs"
                        :key="item.id"
                        :value="item.id"
                        :text="item.label"
                        :aria-expanded="open && tab === item.id"
                        aria-controls="pg-dock-body"
                        :data-cy="item.dataCy"
                        @click="handleTab(item.id)"
                        @keydown.enter.space="handleTab(item.id)"
                />
            </origam-tabs>
        </div>

        <div
                v-show="open"
                id="pg-dock-body"
                data-cy="playground-dock-body"
        >
            <div
                    v-show="tab === 'code'"
                    role="tabpanel"
            >
                <slot name="code"/>
            </div>
            <div
                    v-show="tab === 'snippets'"
                    role="tabpanel"
            >
                <slot name="snippets"/>
            </div>
            <div
                    v-show="tab === 'events'"
                    role="tabpanel"
            >
                <slot name="events"/>
            </div>
        </div>
    </section>
</template>

<script setup lang="ts">
    import { computed, ref, watch } from 'vue'
    import { useT } from '../../composables/I18n/useT'
    import type { IPlaygroundDockSlots } from '../../interfaces/Components/playground-dock.interface'

    defineSlots<IPlaygroundDockSlots>()

    const { t } = useT()

    /*********************************************************
     * State
     *
     * @description
     * Repliable, replié par défaut — c'est l'écran "défaut" du lot 2. Son
     * contenu (Code / Snippets / Events) arrive dans un lot ultérieur; ce
     * lot livre uniquement la coque repliable.
     ********************************************************/
    const open = ref(false)

    const dockLabel = computed(() => t('playground.dock.handle', 'Code · Snippets · Events'))
    const tab = ref<'code' | 'snippets' | 'events'>('code')

    const tabs = computed(() => [
        { id: 'code' as const, label: t('playground.dock.code', 'Code'), dataCy: 'playground-dock-handle' },
        { id: 'snippets' as const, label: t('playground.dock.snippets', 'Snippets'), dataCy: 'playground-dock-tab-snippets' },
        { id: 'events' as const, label: t('playground.dock.events', 'Events'), dataCy: 'playground-dock-tab-events' }
    ])

    /*
     * Cliquer l'onglet dont le panneau est ouvert le replie ; cliquer un autre l'ouvre. `v-model` a déjà
     * posé `tab` quand le clic arrive : on compare donc à `openedTab`, le dernier panneau réellement ouvert.
     */
    const openedTab = ref<'code' | 'snippets' | 'events' | null>(null)

    const handleTab = (id: 'code' | 'snippets' | 'events') => {
        const isClosing = open.value && openedTab.value === id

        open.value = !isClosing
        openedTab.value = isClosing ? null : id
        tab.value = id
    }

    watch(tab, (next) => {
        if (open.value) openedTab.value = next
    })

    defineExpose({})
</script>

<style lang="scss" scoped>
    .pg-dock {
        grid-area: dock;
        border-block-start: 1px solid var(--pg-dock---border-color, var(--origam-color__border---default, #e5e5e5));

        &__bar {
            padding-inline: var(--pg-dock__bar---padding-inline, 10px);
        }
    }
</style>


<style>
    :root {
        --pg-dock__bar---padding-inline: 10px;
    }
</style>
