<template>
    <origam-file-field
            v-model="files"
            label="Upload"
            dropzone
            data-cy="file-field-dropzone-single"
            style="max-width: 400px"
    />
</template>

<script setup lang="ts">
    /*********************************************************
     * Global
     *
     * @description
     * The Histoire `Prop — dropzone (single file)` Variant (#1727, G3): the model is
     * seeded with a real `File` (`contract.pdf`, 128 000 bytes without allocating them),
     * which a JSON scene cannot carry.
     ********************************************************/
    import { ref } from 'vue'

    defineSlots<Record<string, never>>()

    const mockFile = (name: string, type: string, size: number): File => {
        const file = new File([new Blob([new Uint8Array(Math.min(size, 64))], { type })], name, { type })
        Object.defineProperty(file, 'size', { value: size })
        return file
    }

    const files = ref([mockFile('contract.pdf', 'application/pdf', 128_000)])

    /*********************************************************
     * Expose
     ********************************************************/
    defineExpose({})
</script>
