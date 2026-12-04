<template>
    <origam-file-field-drag-n-drop-item
            :file="file"
            :index="0"
    />
</template>

<script setup lang="ts">
    /*********************************************************
     * Global
     *
     * @description
     * `origam-file-field-drag-n-drop-item` with the mock `File` the Histoire story builds through `mockFile()` (#1727, G3):
     * a `File` (name + a fabricated size) cannot travel in a JSON scene. The scene's
     * `fileName` picks the name; every other attribute (`downloadable`, …) falls through.
     ********************************************************/
    const props = defineProps<{ fileName: string }>()

    defineSlots<Record<string, never>>()

    const file = new File([new Blob([new Uint8Array(64)], { type: 'application/pdf' })], props.fileName, { type: 'application/pdf' })
    Object.defineProperty(file, 'size', { value: 65536 })

    /*********************************************************
     * Expose
     ********************************************************/
    defineExpose({})
</script>
