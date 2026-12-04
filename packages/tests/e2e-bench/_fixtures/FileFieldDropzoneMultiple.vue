<template>
    <origam-file-field
            v-model="files"
            label="Upload"
            multiple
            dropzone
            data-cy="file-field-dropzone-multiple"
            style="max-width: 400px"
    />
</template>

<script setup lang="ts">
    /*********************************************************
     * Global
     *
     * @description
     * The Histoire `Prop — dropzone (multiple files)` Variant (#1727, G3): the model is
     * seeded with three real `File`s, which a JSON scene cannot carry.
     ********************************************************/
    import { ref } from 'vue'

    defineSlots<Record<string, never>>()

    const mockFile = (name: string, type: string, size: number): File => {
        const file = new File([new Blob([new Uint8Array(Math.min(size, 64))], { type })], name, { type })
        Object.defineProperty(file, 'size', { value: size })
        return file
    }

    const files = ref([
        mockFile('one.txt', 'text/plain', 1_024),
        mockFile('two.txt', 'text/plain', 2_048),
        mockFile('three.txt', 'text/plain', 4_096)
    ])

    /*********************************************************
     * Expose
     ********************************************************/
    defineExpose({})
</script>
