<template>
    <div style="height: 320px; border: 1px solid var(--origam-color__border---subtle, #ccc);">
        <origam-app :full-height="false">
            <origam-app-bar title="Drawer + select">
                <template #prepend>
                    <origam-btn :icon="MDI_ICONS.MENU" aria-label="Toggle" @click="open = !open"/>
                </template>
            </origam-app-bar>
            <origam-drawer v-model="open" temporary>
                <div style="padding: 16px;">
                    <origam-select
                            v-model="value"
                            :items="['Alpha', 'Beta', 'Gamma']"
                            label="Drawer select"
                            data-cy="drawer-select"
                    />
                </div>
            </origam-drawer>
            <origam-main>
                <p style="padding: 16px;">Escape stacking: select menu inside a modal drawer (#1859).</p>
            </origam-main>
        </origam-app>
    </div>
</template>

<script setup lang="ts">
    /*********************************************************
     * Bench test component — #1859: Escape in a select open inside a modal drawer.
     ********************************************************/
    import { ref } from 'vue'
    import { MDI_ICONS } from 'origam/enums'

    defineSlots<Record<string, never>>()
    const open = ref(false)
    const value = ref<string | undefined>(undefined)
    defineExpose({})
</script>
