<template>
    <form
            data-cy="add-more-host"
            @submit.prevent="submits++"
    >
        <origam-add-more
                v-model="people"
                v-bind="$attrs"
                :item-factory="factory"
        >
            <template #default="{ item, index, update, disabled, readonly }">
                <origam-text-field
                        v-model="(item as IPerson).name"
                        :data-cy="`add-more-field-${index}`"
                        :label="`Name ${index + 1}`"
                        :disabled="disabled"
                        :readonly="readonly"
                />
                <origam-btn
                        :data-cy="`add-more-update-${index}`"
                        text="Set"
                        :disabled="disabled || readonly"
                        @click="update({ name: 'updated' })"
                />
            </template>

            <template
                    v-if="customActions"
                    #actions="{ add, canAdd }"
            >
                <origam-btn
                        data-cy="add-more-custom-add"
                        text="Custom add"
                        :disabled="!canAdd"
                        @click="add"
                />
            </template>

            <template
                    v-if="customActions"
                    #item-actions="{ index, remove, canRemove }"
            >
                <origam-btn
                        :data-cy="`add-more-custom-remove-${index}`"
                        text="Custom remove"
                        :disabled="!canRemove"
                        @click="remove"
                />
            </template>
        </origam-add-more>

        <output data-cy="add-more-model">{{ JSON.stringify(people) }}</output>
        <output data-cy="add-more-submits">{{ submits }}</output>
    </form>
</template>

<script setup lang="ts">
    import { ref } from 'vue'

    /*********************************************************
     * Global
     *
     * @description
     * `OrigamAddMore` needs a scoped slot and a v-model, which a JSON scene cannot carry.
     * Scene props fall through to the component.
     ********************************************************/
    interface IPerson {
        name: string
    }

    const props = withDefaults(defineProps<{ customActions?: boolean, factoryName?: string }>(), {
        factoryName: ''
    })

    defineOptions({ inheritAttrs: false })

    defineSlots<Record<string, never>>()

    const people = ref<Array<unknown>>([{ name: 'Ada' }, { name: 'Grace' }, { name: 'Linus' }])
    const submits = ref(0)
    const factory = () => ({ name: props.factoryName })

    /*********************************************************
     * Expose
     ********************************************************/
    defineExpose({})
</script>
