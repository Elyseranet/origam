<template>
    <origam-list>
        <origam-list-group title="Mail">
            <template #activator="{ props: activatorProps }">
                <origam-list-group-activator
                        v-bind="activatorProps"
                        tag="div"
                >
                    Mail
                </origam-list-group-activator>
            </template>
            <template #items>
                <origam-list-item title="Inbox" />
                <origam-list-item title="Sent" />
            </template>
        </origam-list-group>
    </origam-list>
</template>

<script setup lang="ts">
    /*********************************************************
     * Global
     *
     * @description
     * Scoped `#activator` slot receiving the group's activator props.
     ********************************************************/
    defineSlots<Record<string, never>>()

    /*********************************************************
     * Expose
     ********************************************************/
    defineExpose({})
</script>
