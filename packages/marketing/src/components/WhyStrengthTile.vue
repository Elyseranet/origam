<template>
    <origam-card
        tag="div"
        class="why-tile"
        :class="classes"
        rounded="var(--catalog-tile---radius)"
        elevation="none"
        border
        :border-color="borderColor"
        :bg-color="backgroundColor"
        :data-cy="`why-strength-${ strength.id }`"
        :data-shape="strength.shape"
    >
        <enso-seal
            v-if="hasPlate"
            :value="plateValue"
            class="why-tile__plate"
            :class="{ 'why-tile__plate--text': isTextPlate }"
            aria-hidden="true"
        />

        <div class="why-tile__body">
            <p class="why-tile__eyebrow">
                <i
                    class="why-tile__dot"
                    aria-hidden="true"
                />
                <span>{{ t(strength.eyebrowKey, strength.eyebrowFallback) }}</span>
            </p>

            <origam-title
                tag="h3"
                class="why-tile__name"
            >
                {{ t(strength.titleKey, strength.titleKey, strength.titleParams) }}
            </origam-title>

            <p class="why-tile__text">
                {{ t(strength.descriptionKey, strength.descriptionKey, strength.descriptionParams) }}
            </p>
        </div>
    </origam-card>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useT } from '~/composables/useT'
import type { IWhyStrengthTileProps } from '~/interfaces/why-origam.interface'

/*********************************************************
 * Props, emits & slots
 *
 * @description
 * Une force de /why-origam en carte de la mosaïque v4 (#1648) : même carte (rayon, filet, point pastel) que
 * `CatalogTile`, mais sans lien : une force n'est pas une entrée du catalogue, et `CatalogTile` n'a qu'une
 * cible, le lien de son nom. `shape` choisit le format (petit, large, haut) ; `highlight` est la mise en avant
 * pastel avec la branche de cerisier. La planche est un sceau enso, décoratif.
 ********************************************************/
const props = defineProps<IWhyStrengthTileProps>()

defineEmits([])

defineSlots<Record<string, never>>()

const { t } = useT()

/*********************************************************
 * Rendu
 ********************************************************/
const hasPlate = computed(() => props.strength.plateValue !== undefined || props.strength.plateKey !== undefined)
const isTextPlate = computed(() => props.strength.plateValue === undefined)
const plateValue = computed(() => props.strength.plateValue ?? t(props.strength.plateKey ?? '', props.strength.plateFallback))

const classes = computed(() => [
    `why-tile--${ props.strength.shape }`,
    `why-tile--${ props.strength.pastel }`,
    { 'why-tile--highlight': props.strength.highlight, 'why-tile--plate': hasPlate.value }
])

const backgroundColor = computed(() => (props.strength.highlight ? `var(--origam-color__pastel--${ props.strength.pastel }---bg)` : 'var(--origam-color__surface---raised)'))
const borderColor = computed(() => (props.strength.highlight ? `var(--origam-color__pastel--${ props.strength.pastel }---border)` : 'var(--catalog-tile__border---color)'))

/*********************************************************
 * Expose
 *
 * @description
 * Rien à piloter depuis l'extérieur.
 ********************************************************/
defineExpose({})
</script>

<style scoped lang="scss">
$pastels: sakura, lavande, ciel, abricot, matcha;

.why-tile {
    --why-tile---dot: var(--origam-color__action--primary---bg);
    --origam-card---display: block;
    --origam-card__content---display: grid;
    --enso-seal---size: 120px;

    position: relative;
    block-size: 100%;
    min-block-size: 0;
    padding: 0;
    overflow: hidden;

    @each $pastel in $pastels {
        &--#{$pastel} {
            --why-tile---dot: var(--origam-color__pastel--#{$pastel}---dot);
        }
    }

    :deep(.origam-card__content) {
        block-size: 100%;
        min-inline-size: 0;
        min-block-size: 0;
    }

    &--wide.why-tile--plate :deep(.origam-card__content) {
        grid-template-columns: 42% 1fr;
    }

    &--tall :deep(.origam-card__content) {
        grid-template-rows: 47% 1fr;
    }

    &--highlight::before {
        content: '';
        position: absolute;
        inset-block-start: -12px;
        inset-inline-start: -14px;
        z-index: 3;
        inline-size: 150px;
        block-size: 110px;
        background: image-set(url('/brand/enso/shared/sakura-corner-220.avif') 1x, url('/brand/enso/shared/sakura-corner-440.avif') 2x) left top / contain no-repeat;
        transform: scaleX(-1);
        pointer-events: none;
    }

    &__plate {
        position: relative;
        z-index: 1;
        align-self: center;
        justify-self: center;
        margin: 10px;

        &--text :deep(.enso-seal__value) {
            font-size: 18cqi;
        }
    }

    &__body {
        position: relative;
        z-index: 1;
        display: flex;
        flex-direction: column;
        gap: 7px;
        min-block-size: 0;
        min-inline-size: 0;
        padding: 18px;
    }

    &--tall &__body {
        padding: 14px 16px 16px;
    }

    &__eyebrow {
        display: flex;
        align-items: center;
        gap: 8px;
        margin: 0;
        font-size: 11px;
        font-weight: 600;
        letter-spacing: 0.12em;
        text-transform: uppercase;
        color: var(--origam-color__text---source);
    }

    &__dot {
        flex: none;
        inline-size: 8px;
        block-size: 8px;
        border-radius: 50%;
        background: var(--why-tile---dot);
    }

    &__name {
        --origam-title---font-size: 17px;
        --origam-title---font-weight: 700;
        --origam-title---letter-spacing: normal;
        --origam-title---line-height: 1.25;

        margin: 0;
        color: var(--origam-color__text---primary);
    }

    &--highlight &__name {
        --origam-title---font-size: 21px;
    }

    &__text {
        margin: 0;
        font-size: 13.5px;
        line-height: 1.5;
        color: var(--origam-color__text---source);
    }
}
</style>
