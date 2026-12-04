<template>
    <div style="padding: 16px;">
        <origam-dialog
                v-model="open"
                title="Dialog"
                bg-color="surface"
                size="default"
        >
            <template #activator="{ props: a }">
                <origam-btn
                        v-bind="a"
                        text="Open (Design)"
                />
            </template>
            <template #content>
                <p style="padding: 0 16px;">Design variant preview.</p>
            </template>
            <template #footer>
                <div style="padding: 8px 16px; text-align: right;">
                    <origam-btn
                            text="Close"
                            @click="open = false"
                    />
                </div>
            </template>
        </origam-dialog>
    </div>
</template>

<script setup lang="ts">
    import { ref } from 'vue'

    /*********************************************************
     * Global
     *
     * @description
     * The `#activator` slot receives `{ props }` to spread on the trigger — a scoped slot, so not
     * expressible in a JSON scene. `Design` Variant of the Histoire `OrigamDialog` story.
     ********************************************************/
    defineSlots<Record<string, never>>()

    const open = ref(false)

    /*********************************************************
     * Expose
     ********************************************************/
    defineExpose({})
</script>
