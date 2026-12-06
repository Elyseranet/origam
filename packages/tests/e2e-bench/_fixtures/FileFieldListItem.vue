<template>
    <ul
            role="list"
            style="padding: 24px; max-width: 480px; margin: 0; list-style: none;"
    >
        <origam-file-field-list-item
                :file="FILE"
                :index="0"
                color="primary"
                downloadable
                show-size
        />
    </ul>
</template>

<script setup lang="ts">
    /*********************************************************
     * Global
     *
     * @description
     * `file` takes a `File`, which a JSON scene cannot carry. Same `mockFile` as
     * the `Design` Variant of the Histoire story (`design.pdf`, 256 000 bytes).
     ********************************************************/
    defineSlots<Record<string, never>>()

    const FILE = new File([new Blob([new Uint8Array(64)], { type: 'application/pdf' })], 'design.pdf', { type: 'application/pdf' })
    Object.defineProperty(FILE, 'size', { value: 256000 })

    /*********************************************************
     * Expose
     ********************************************************/
    defineExpose({})
</script>
