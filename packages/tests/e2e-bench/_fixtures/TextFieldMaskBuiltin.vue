<template>
    <div>
        <origam-text-field
                v-model="model"
                mask="phone:fr"
                label="French mobile (mask)"
                data-cy="textfield-mask-builtin"
                @valid="v => valid = v"
                @complete="e => complete = e.complete"
        />
        <div
                data-cy="textfield-mask-builtin-status"
                style="margin-top: 8px; font-family: monospace; font-size: 12px;"
        >
            unmasked = {{ model }} · complete = {{ complete }} · valid = {{ valid }}
        </div>
    </div>
</template>

<script setup lang="ts">
    /*********************************************************
     * Global
     *
     * @description
     * Same markup as the `Prop — mask (built-in patterns)` Variant of the
     * Histoire story (#1727): the `@complete` / `@valid` payloads are read back
     * from a status line, which a JSON scene cannot wire.
     ********************************************************/
    import { ref } from 'vue'

    defineSlots<Record<string, never>>()

    const model = ref('')
    const valid = ref<boolean | undefined>(undefined)
    const complete = ref(false)

    /*********************************************************
     * Expose
     ********************************************************/
    defineExpose({})
</script>
