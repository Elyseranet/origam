<template>
    <span
            v-if="error"
            class="pg-scene-node__error"
            role="alert"
            v-bind="$attrs"
            data-cy="playground-preview-error"
            :data-instance-id="instance.id"
    >{{ errorLabel }}</span>

    <component
            :is="nativeTag"
            v-else-if="nativeTag"
            v-bind="{ ...previewProps, ...$attrs }"
            :data-instance-id="instance.id"
            :data-playground-instance="instance.id"
            :data-pg-selected="selectedMarker"
    >
        <template v-if="!isVoid">
            <template v-if="defaultSlot.text">{{ defaultSlot.text }}</template>
            <playground-scene-node
                    v-for="child in defaultSlot.children"
                    :key="child.id"
                    :instance="child"
                    :registry="registry"
                    :selected-id="selectedId"
                    @instance-emit="handleChildEmit"
            />
        </template>
    </component>

    <component
            :is="resolved"
            v-else-if="resolved"
            ref="subject"
            v-bind="{ ...previewProps, ...$attrs }"
            :data-instance-id="instance.id"
            :data-playground-instance="instance.id"
            :data-pg-selected="selectedMarker"
            v-on="emitListeners"
    >
        <template
                v-for="slot in filledSlots"
                :key="slot.name"
                #[slot.name]
        >
            <template v-if="slot.text">{{ slot.text }}</template>
            <playground-scene-node
                    v-for="child in slot.children"
                    :key="child.id"
                    :instance="child"
                    :registry="registry"
                    :selected-id="selectedId"
                    @instance-emit="handleChildEmit"
            />
        </template>
    </component>

    <span
            v-if="markerNeeded"
            hidden
            :data-playground-instance="instance.id"
            :[PLAYGROUND_MARKER_ATTRIBUTE]="''"
    />
</template>

<script setup lang="ts">
    import { computed, inject, onErrorCaptured, onMounted, onUpdated, ref, shallowRef, watch } from 'vue'
    import { useT } from '../../composables/I18n/useT'
    import { BENCH_CONTEXT_KEY, PLAYGROUND_MARKER_ATTRIBUTE } from '../../consts/Commons/bench.const'
    import { INNER_ZONE_LABELS } from '../../consts/Commons/inner-zone-label.const'
    import { isVoidElement, nativeAttrs, nativeTagOf, testComponentOf } from '../../utils/Commons/bench-scene.util'
    import { filledSlotNames, slotTextOf } from '../../utils/Commons/scene-instance.util'
    import type { IPlaygroundSceneNodeEmits, IPlaygroundSceneNodeProps, IPlaygroundSceneNodeSlot, IPlaygroundSceneNodeSlots } from '../../interfaces/Components/playground-scene-node.interface'
    import type { TComponentResolution } from '../../types/Commons/prop-value.type'

    /*********************************************************
     * Global
     ********************************************************/
    /*
     * The marker sibling makes this component multi-root, and Vue only falls
     * attributes through a single root: a host's `data-cy` (marketing's
     * `theming-live-*`) would be lost. Bound by hand on each branch instead.
     */
    defineOptions({ inheritAttrs: false })

    const props = withDefaults(defineProps<IPlaygroundSceneNodeProps>(), {
        selectedId: null
    })

    const emits = defineEmits<IPlaygroundSceneNodeEmits>()

    defineSlots<IPlaygroundSceneNodeSlots>()

    const { t } = useT()

    /*********************************************************
     * Resolution
     *
     * @description
     * Same contract as before lot D, now per node: `getComponent` is async
     * and cached by the registry, so ten `OrigamTab` children cost one load.
     ********************************************************/
    const resolved = shallowRef<TComponentResolution>(null)
    const error = shallowRef<string | null>(null)

    /*
     * #1727 — bench-only names. `bench` is `null` in the public playground, so
     * `html:` / `test:` stay "component not registered" there.
     */
    const bench = inject(BENCH_CONTEXT_KEY, null)
    const nativeTag = computed(() => (bench ? nativeTagOf(props.instance.componentName) : undefined))
    const isVoid = computed(() => !!nativeTag.value && isVoidElement(nativeTag.value))

    watch(() => props.instance.componentName, async name => {
        resolved.value = null
        error.value = null

        if (nativeTag.value) return

        try {
            const fixture = bench ? testComponentOf(name) : undefined

            resolved.value = fixture !== undefined ? (bench?.fixtures[fixture] ?? null) : await props.registry.getComponent(name)
            if (!resolved.value) error.value = t('playground.preview.component_not_found', 'component not registered')
        } catch (cause) {
            error.value = cause instanceof Error ? cause.message : String(cause)
        }
    }, { immediate: true })

    /*********************************************************
     * Render errors
     *
     * @description
     * ⛔ A scene can hold an instance that cannot render — a sub-component
     * added outside the parent it injects (`OrigamTab` throws without
     * `OrigamTabs`), a prop value the component rejects. Without this hook
     * the error climbs to the app and blanks the WHOLE playground; with it,
     * only this node is replaced by its message, and its siblings keep
     * rendering. Editing the instance clears the error and retries.
     ********************************************************/
    onErrorCaptured(cause => {
        error.value = cause instanceof Error ? cause.message : String(cause)

        return false
    })

    watch(() => props.instance, () => {
        if (error.value && resolved.value) error.value = null
    })

    /*********************************************************
     * Emits relay
     *
     * @description
     * One listener per emit the definition declares, as in lot B — built from
     * the metadata so an undeclared native event is not reported as an emit.
     * A child node's emits are relayed unchanged: they already carry the id
     * of the instance that fired them.
     ********************************************************/
    const emitListeners = computed<Record<string, (...args: unknown[]) => void>>(() => {
        const instance = props.instance
        if (bench?.quiet) return {}
        const events = props.registry.getComponentMetadata(instance.componentName)?.events ?? []

        return Object.fromEntries(events.map(event => [event.name, (...args: unknown[]) => emits('instance-emit', instance.id, event.name, args)]))
    })

    /*********************************************************
     * previewProps
     *
     * @description
     * `instance.props` plus a default accessible name for an inner zone the
     * preview itself listens to (#1156). A name set on the instance wins; the
     * scene and the generated code never see it.
     ********************************************************/
    const previewProps = computed(() => {
        const own = props.instance.props ?? {}
        const extra: Record<string, string> = {}

        for (const { event, prop, key, fallback } of INNER_ZONE_LABELS) {
            if (event in emitListeners.value && !(prop in own)) extra[prop] = t(key, fallback)
        }

        return nativeTag.value ? nativeAttrs(own) : { ...own, ...extra }
    })

    /*********************************************************
     * Readiness marker (#1727, G2)
     *
     * @description
     * A component whose root is a teleport, a fragment or a transition (29 of
     * the catalogue: overlays, `Fade`/`Slide*`…) has no element to receive the
     * fallthrough `data-playground-instance`, so the scene would never be
     * "ready". On the bench only, such an instance gets a hidden sibling
     * carrying the attribute — the DS is untouched. It is re-evaluated after
     * every update of this node, so a root that appears later (a `v-if` that
     * flips) removes the marker instead of duplicating the attribute.
     ********************************************************/
    const subject = ref<{ $el?: unknown } | null>(null)
    const markerNeeded = ref(false)

    const refreshMarker = () => {
        markerNeeded.value = !!bench && !nativeTag.value && !!resolved.value && !(subject.value?.$el instanceof Element)
    }

    onMounted(refreshMarker)
    onUpdated(refreshMarker)

    const handleChildEmit =(instanceId: string, name: string, args: unknown[]) => {
        emits('instance-emit', instanceId, name, args)
    }

    /*********************************************************
     * Slots
     *
     * @description
     * Only the slots that have something to render are passed — handing a
     * component an empty `default` would replace its own fallback content
     * with nothing. `slotContent` is rendered as TEXT, never as HTML: a
     * scene is serialisable and may arrive from a URL, so `v-html` here
     * would be an injection point.
     ********************************************************/
    const defaultSlot = computed<IPlaygroundSceneNodeSlot>(() => ({ name: 'default', text: slotTextOf(props.instance, 'default'), children: props.instance.children?.default ?? [] }))

    const filledSlots = computed<IPlaygroundSceneNodeSlot[]>(() => filledSlotNames(props.instance)
        .map(name => ({ name, text: slotTextOf(props.instance, name), children: props.instance.children?.[name] ?? [] })))

    /*********************************************************
     * Selection marker (lot E1, #1164)
     *
     * @description
     * `undefined` rather than `false` on every other node: Vue drops an
     * `undefined` attribute, so only the selected instance carries
     * `data-pg-selected` and the preview's outline rule matches one element.
     ********************************************************/
    const selectedMarker = computed(() => (props.selectedId === props.instance.id ? 'true' : undefined))

    const errorLabel = computed(() => t('playground.preview.node_error', '{name} could not render: {error}', {
        name: props.instance.componentName,
        error: error.value ?? ''
    }))

    /*********************************************************
     * Expose
     ********************************************************/
    defineExpose({})
</script>

<style lang="scss" scoped>
    .pg-scene-node__error {
        display: inline-block;
        padding: var(--pg-scene-node__error---padding, 4px 8px);
        border: 1px dashed var(--pg-scene-node__error---border-color, currentColor);
        font-size: var(--pg-scene-node__error---font-size, 0.8em);
    }
</style>

<style>
    :root {
        --pg-scene-node__error---padding: 4px 8px;
        --pg-scene-node__error---border-color: currentColor;
        --pg-scene-node__error---font-size: 0.8em;
    }
</style>
