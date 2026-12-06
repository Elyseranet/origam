<template>
    <div>
        <origam-input
                v-model="model"
                v-bind="$attrs"
        >
            <template
                    v-for="name in forwardedSlots"
                    #[name]="scope"
            >
                <slot
                        :name="name"
                        v-bind="scope ?? {}"
                />
            </template>
            <template #default="{ id, isDisabled, isReadonly }">
                <input
                        :id="id"
                        v-model="model"
                        :disabled="isDisabled"
                        :readonly="isReadonly"
                        style="border: none; outline: none; background: transparent; width: 100%;"
                />
            </template>
        </origam-input>
        <p
                v-if="statusCy"
                :data-cy="statusCy"
                style="margin-top: 8px; font-size: 13px;"
        >{{ statusPrefix }}{{ model }}</p>
    </div>
</template>

<script setup lang="ts">
    /*********************************************************
     * Global
     *
     * @description
     * `OrigamInput` with the native `<input>` the Histoire `OrigamInput` story
     * puts in its scoped `#default` slot (`{ id, isDisabled, isReadonly }`), and
     * the optional status line some Variants print under it (#1727, G3). The
     * scene's attributes (`data-cy`, `hint`, `prependIcon`…) fall through onto the
     * `OrigamInput`; its named slots are forwarded.
     ********************************************************/
    import { computed, ref, useSlots } from 'vue'

    defineOptions({ inheritAttrs: false })

    defineProps<{ statusCy?: string, statusPrefix?: string }>()
    defineSlots<Record<string, never>>()

    const slots = useSlots()
    const model = ref('')
    const forwardedSlots = computed(() => Object.keys(slots).filter(name => name !== 'default'))

    /*********************************************************
     * Expose
     ********************************************************/
    defineExpose({})
</script>
