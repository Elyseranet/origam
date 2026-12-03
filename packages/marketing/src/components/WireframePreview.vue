<template>
  <div
    class="wireframe-preview"
    inert
  >
    <client-only>
      <div
        ref="resizeRef"
        class="wireframe-preview__canvas"
        :style="canvasStyle"
      >
      <origam-skeleton-group animation="none">
          <template v-if="id === 'dashboard'">
            <div class="wf wf--dashboard">
              <div class="wf__sidebar">
                <origam-skeleton
                  variant="text"
                  width="60%"
                  height="12px"
                  rounded="sm"
                  class="wf__logo"
                />
                <origam-divider class="wf__sidebar-divider" />
                <origam-list density="compact" nav class="wf__nav">
                  <origam-list-item
                    v-for="n in 5"
                    :key="n"
                    :class="{ 'wf__nav-item--active': n === 1 }"
                    density="compact"
                  >
                    <template #prepend>
                      <origam-skeleton
                        variant="circular"
                        width="14px"
                        rounded="full"
                        class="wf__nav-icon"
                      />
                    </template>
                    <origam-skeleton
                      variant="text"
                      :width="`${55 + n * 7}%`"
                      height="10px"
                      rounded="sm"
                    />
                  </origam-list-item>
                </origam-list>
              </div>
    
              <div class="wf__main">
                <div class="wf__topbar">
                  <origam-skeleton
                    variant="text"
                    width="120px"
                    height="12px"
                    rounded="sm"
                  />
                  <origam-spacer />
                  <origam-skeleton
                    variant="circular"
                    width="24px"
                    rounded="full"
                  />
                </div>
    
                <origam-grid
                  columns="repeat(3, 1fr)"
                  gap="0.5rem"
                  class="wf__stat-grid"
                >
                  <origam-grid-item
                    v-for="k in 3"
                    :key="k"
                  >
                    <origam-card
                      class="wf__stat-card"
                      rounded="md"
                      border
                      flat
                    >
                      <template #default>
                        <div class="wf__stat-inner">
                          <origam-skeleton
                            variant="text"
                            width="40%"
                            height="8px"
                            rounded="sm"
                          />
                          <origam-skeleton
                            variant="text"
                            width="55%"
                            height="18px"
                            rounded="sm"
                          />
                        </div>
                      </template>
                    </origam-card>
                  </origam-grid-item>
                </origam-grid>
    
                <origam-card
                  class="wf__chart-placeholder"
                  rounded="md"
                  border
                  flat
                >
                  <template #default>
                    <origam-skeleton
                      variant="rectangular"
                      height="100%"
                    />
                  </template>
                </origam-card>
              </div>
            </div>
          </template>
    
          <template v-else-if="id === 'settings'">
            <div class="wf wf--settings">
              <div class="wf__settings-sidebar">
                <origam-list density="compact" nav class="wf__settings-nav">
                  <origam-list-subheader>
                    <origam-skeleton
                      variant="text"
                      width="60%"
                      height="8px"
                      rounded="sm"
                    />
                  </origam-list-subheader>
                  <origam-list-item
                    v-for="n in 4"
                    :key="n"
                    density="compact"
                    :class="{ 'wf__nav-item--active': n === 1 }"
                  >
                    <origam-skeleton
                      variant="text"
                      :width="`${50 + n * 8}%`"
                      height="10px"
                      rounded="sm"
                    />
                  </origam-list-item>
                </origam-list>
              </div>
    
              <div class="wf__settings-content">
                <origam-skeleton
                  variant="text"
                  width="40%"
                  height="14px"
                  rounded="sm"
                  class="wf__settings-title"
                />
    
                <div
                  v-for="row in 3"
                  :key="row"
                  class="wf__settings-row"
                >
                  <origam-skeleton
                    variant="text"
                    width="30%"
                    height="8px"
                    rounded="sm"
                  />
                  <origam-skeleton
                    variant="rectangular"
                    height="22px"
                    rounded="sm"
                  />
                </div>
    
                <div class="wf__settings-toggle-row">
                  <origam-skeleton
                    variant="text"
                    width="50%"
                    height="9px"
                    rounded="sm"
                  />
                  <origam-skeleton
                    variant="pill"
                    width="32px"
                    height="18px"
                  />
                </div>
    
                <origam-divider class="wf__settings-divider" />
    
                <div class="wf__settings-actions">
                  <origam-btn
                    color="primary"
                    size="small"
                    variant="flat"
                    disabled
                    aria-hidden="true"
                  >
                    {{ t('wireframe.preview.save', 'Save') }}
                  </origam-btn>
                  <origam-btn
                    size="small"
                    variant="outlined"
                    disabled
                    aria-hidden="true"
                  >
                    {{ t('wireframe.preview.cancel', 'Cancel') }}
                  </origam-btn>
                </div>
              </div>
            </div>
          </template>
    
          <template v-else-if="id === 'auth'">
            <div class="wf wf--auth">
              <origam-card
                class="wf__auth-card"
                rounded="lg"
                border
                flat
              >
                <template #default>
                  <div class="wf__auth-inner">
                    <origam-skeleton
                      variant="circular"
                      width="36px"
                      rounded="full"
                      class="wf__auth-logo"
                    />
    
                    <origam-skeleton
                      variant="text"
                      width="50%"
                      height="13px"
                      rounded="sm"
                      class="wf__auth-headline"
                    />
    
                    <div class="wf__auth-fields">
                      <div
                        v-for="f in 2"
                        :key="f"
                        class="wf__auth-field"
                      >
                        <origam-skeleton
                          variant="text"
                          width="35%"
                          height="8px"
                          rounded="sm"
                        />
                        <origam-skeleton
                          variant="rectangular"
                          height="24px"
                          rounded="sm"
                        />
                      </div>
                    </div>
    
                    <origam-btn
                      color="primary"
                      block
                      size="small"
                      variant="flat"
                      disabled
                      aria-hidden="true"
                    >
                      {{ t('wireframe.preview.sign_in', 'Sign in') }}
                    </origam-btn>
    
                    <origam-divider>
                      <template #default>
                        <origam-skeleton
                          variant="text"
                          width="24px"
                          height="8px"
                          rounded="sm"
                        />
                      </template>
                    </origam-divider>
    
                    <origam-skeleton
                      variant="rectangular"
                      height="24px"
                      rounded="sm"
                      class="wf__auth-oauth"
                    />
                  </div>
                </template>
              </origam-card>
            </div>
          </template>
    
          <template v-else-if="id === 'list-detail'">
            <div class="wf wf--list-detail">
              <origam-list density="compact" class="wf__master">
                <origam-list-subheader>
                  <origam-skeleton
                    variant="text"
                    width="50%"
                    height="8px"
                    rounded="sm"
                  />
                </origam-list-subheader>
                <origam-list-item
                  v-for="n in 6"
                  :key="n"
                  density="compact"
                  :class="{ 'wf__nav-item--active': n === 2 }"
                >
                  <template #prepend>
                    <origam-skeleton
                      variant="circular"
                      width="20px"
                      rounded="full"
                    />
                  </template>
                  <div class="wf__master-item">
                    <origam-skeleton
                      variant="text"
                      :width="`${50 + n * 6}%`"
                      height="9px"
                      rounded="sm"
                    />
                    <origam-skeleton
                      variant="text"
                      width="40%"
                      height="7px"
                      rounded="sm"
                    />
                  </div>
                </origam-list-item>
              </origam-list>
    
              <origam-divider direction="vertical" />
    
              <div class="wf__detail">
                <origam-skeleton
                  variant="text"
                  width="55%"
                  height="14px"
                  rounded="sm"
                  class="wf__detail-title"
                />
    
                <div class="wf__detail-chips">
                  <origam-chip
                    v-for="c in 2"
                    :key="c"
                    size="x-small"
                    pill
                    color="primary"
                    aria-hidden="true"
                  >
                    {{ t('wireframe.preview.tag', 'tag') }}
                  </origam-chip>
                </div>
    
                <origam-skeleton
                  v-for="p in 3"
                  :key="p"
                  variant="text"
                  :width="`${70 + p * 8}%`"
                  height="8px"
                  rounded="sm"
                  class="wf__detail-line"
                />
    
                <div class="wf__detail-actions">
                  <origam-btn
                    color="primary"
                    size="small"
                    variant="flat"
                    disabled
                    aria-hidden="true"
                  >
                    {{ t('wireframe.preview.open', 'Open') }}
                  </origam-btn>
                </div>
              </div>
            </div>
          </template>
    
          <template v-else-if="id === 'pricing'">
            <div class="wf wf--pricing">
              <origam-grid
                columns="repeat(3, 1fr)"
                gap="0.5rem"
                class="wf__pricing-grid"
              >
                <origam-grid-item
                  v-for="(plan, pi) in 3"
                  :key="pi"
                >
                  <origam-card
                    class="wf__pricing-card"
                    :color="pi === 1 ? 'primary' : undefined"
                    :border="pi !== 1"
                    :elevation="pi === 1 ? 'md' : undefined"
                    rounded="lg"
                    flat
                  >
                    <template #default>
                      <div class="wf__pricing-inner">
                        <origam-chip
                          v-if="pi === 1"
                          size="x-small"
                          pill
                          class="wf__pricing-badge"
                          aria-hidden="true"
                        >
                          {{ t('wireframe.preview.popular', 'Popular') }}
                        </origam-chip>
    
                        <origam-skeleton
                          variant="text"
                          width="50%"
                          height="10px"
                          rounded="sm"
                        />
                        <origam-skeleton
                          variant="text"
                          width="65%"
                          height="20px"
                          rounded="sm"
                          class="wf__pricing-price"
                        />
    
                        <origam-divider />
    
                        <div class="wf__pricing-features">
                          <div
                            v-for="f in 4"
                            :key="f"
                            class="wf__pricing-feature"
                          >
                            <origam-skeleton
                              variant="circular"
                              width="10px"
                              rounded="full"
                            />
                            <origam-skeleton
                              variant="text"
                              :width="`${55 + f * 8}%`"
                              height="8px"
                              rounded="sm"
                            />
                          </div>
                        </div>
    
                        <origam-btn
                          block
                          size="small"
                          :variant="pi === 1 ? 'flat' : 'outlined'"
                          :color="pi === 1 ? undefined : 'primary'"
                          disabled
                          aria-hidden="true"
                          class="wf__pricing-cta"
                        >
                          {{ t('wireframe.preview.get_started', 'Get started') }}
                        </origam-btn>
                      </div>
                    </template>
                  </origam-card>
                </origam-grid-item>
              </origam-grid>
            </div>
          </template>
    
          <template v-else-if="id === 'landing'">
            <div class="wf wf--landing">
              <div class="wf__landing-hero">
                <origam-skeleton
                  variant="text"
                  width="55%"
                  height="18px"
                  rounded="sm"
                  class="wf__landing-headline"
                />
                <origam-skeleton
                  variant="text"
                  width="70%"
                  height="9px"
                  rounded="sm"
                />
                <div class="wf__landing-cta-row">
                  <origam-btn
                    color="primary"
                    size="small"
                    variant="flat"
                    disabled
                    aria-hidden="true"
                  >
                    {{ t('wireframe.preview.cta_primary', 'Get started') }}
                  </origam-btn>
                  <origam-btn
                    size="small"
                    variant="outlined"
                    disabled
                    aria-hidden="true"
                  >
                    {{ t('wireframe.preview.cta_secondary', 'Learn more') }}
                  </origam-btn>
                </div>
              </div>
    
              <origam-grid
                columns="repeat(3, 1fr)"
                gap="0.5rem"
                class="wf__landing-features"
              >
                <origam-grid-item
                  v-for="f in 3"
                  :key="f"
                >
                  <origam-card
                    class="wf__landing-feature-card"
                    rounded="md"
                    border
                    flat
                  >
                    <template #default>
                      <div class="wf__landing-feature-inner">
                        <origam-skeleton
                          variant="circular"
                          width="20px"
                          rounded="full"
                        />
                        <origam-skeleton
                          variant="text"
                          width="60%"
                          height="10px"
                          rounded="sm"
                        />
                        <origam-skeleton
                          variant="text"
                          width="85%"
                          height="8px"
                          rounded="sm"
                        />
                      </div>
                    </template>
                  </origam-card>
                </origam-grid-item>
              </origam-grid>
    
              <origam-card
                class="wf__landing-cta-block"
                color="primary"
                rounded="lg"
              >
                <template #default>
                  <div class="wf__landing-cta-inner">
                    <origam-skeleton
                      variant="text"
                      width="50%"
                      height="12px"
                      rounded="sm"
                    />
                    <origam-btn
                      size="small"
                      variant="flat"
                      bg-color="white"
                      disabled
                      aria-hidden="true"
                    >
                      {{ t('wireframe.preview.cta_primary', 'Get started') }}
                    </origam-btn>
                  </div>
                </template>
              </origam-card>
            </div>
          </template>
      </origam-skeleton-group>
      </div>
    </client-only>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useResizeObserver } from 'origam/composables'
import { useT } from '~/composables/useT'
import type { IWireframePreviewProps } from '~/interfaces/wireframes.interface'

/*********************************************************
 * Props, emits & slots
 *
 * @description
 * L'aperçu vivant d'une mise en page : de vrais composants Origam (squelettes, cartes, listes, boutons), jamais une image.
 * Décor : `inert`, la planche d'une tuile de la mosaïque n'est pas une cible de navigation. Rendu côté client seulement.
 ********************************************************/
defineProps<IWireframePreviewProps>()

defineEmits([])

defineSlots<Record<string, never>>()

const { t } = useT()

/*********************************************************
 * Mise à l'échelle
 *
 * @description
 * La toile a une largeur fixe et la hauteur de son contenu (qui varie selon la mise en page et les points de rupture du DS) : on la
 * mesure, et le CSS la réduit à la planche (`scale` = min des deux rapports) sans jamais rien couper.
 ********************************************************/
const { resizeRef, contentRect } = useResizeObserver()

const canvasStyle = computed(() => (contentRect.value ? { '--wireframe-preview---height': `${ contentRect.value.height }px` } : undefined))

defineExpose({})
</script>

<style scoped lang="scss">
.wireframe-preview {
    --wireframe-preview---width: 440px;
    --wireframe-preview---height: 300px;

    position: relative;
    block-size: 100%;
    inline-size: 100%;
    min-inline-size: 0;
    overflow: hidden;
    container-type: size;

    &__canvas {
        position: absolute;
        inset: 50% auto auto 50%;
        inline-size: var(--wireframe-preview---width);
        translate: -50% -50%;
        scale: min(calc(100cqw / var(--wireframe-preview---width)), calc(100cqh / var(--wireframe-preview---height)));
    }
}

.wf {
    block-size: 100%;
    min-block-size: 100%;

    &--dashboard {
        display: grid;
        grid-template-columns: 72px 1fr;
        block-size: 100%;
    }

    &--settings {
        display: grid;
        grid-template-columns: 80px 1fr;
        block-size: 100%;
    }

    &--auth {
        display: flex;
        align-items: center;
        justify-content: center;
        block-size: 100%;
        padding: var(--origam-space---3, 0.75rem);
    }

    &--list-detail {
        display: grid;
        grid-template-columns: 110px 1px 1fr;
        block-size: 100%;
        overflow: hidden;
    }

    &--pricing {
        padding: var(--origam-space---2, 0.5rem);
        block-size: 100%;
    }

    &--landing {
        padding: var(--origam-space---3, 0.75rem);
        display: flex;
        flex-direction: column;
        gap: var(--origam-space---2, 0.5rem);
        block-size: 100%;
        overflow: hidden;
    }

    &__sidebar {
        background: var(--origam-color__surface---default, #fff);
        border-inline-end: 1px solid var(--origam-color__border---default, rgba(0, 0, 0, 0.08));
        padding: var(--origam-space---2, 0.5rem) var(--origam-space---2, 0.5rem);
        display: flex;
        flex-direction: column;
        gap: var(--origam-space---2, 0.5rem);
    }

    &__logo {
        margin-block-start: var(--origam-space---1, 0.25rem);
        margin-block-end: var(--origam-space---1, 0.25rem);
    }

    &__sidebar-divider {
        margin-block: var(--origam-space---1, 0.25rem);
    }

    &__nav {
        flex: 1;
        gap: 0;
    }

    &__nav-icon {
        flex-shrink: 0;
    }

    &__nav-item--active {
        background: var(--origam-color__action--primary---bgSubtle, #ede9fe);
        border-radius: var(--origam-radius---sm, 4px);
    }

    &__main {
        display: flex;
        flex-direction: column;
        padding: var(--origam-space---2, 0.5rem);
        gap: var(--origam-space---2, 0.5rem);
        overflow: hidden;
    }

    &__topbar {
        display: flex;
        align-items: center;
        padding-block: var(--origam-space---1, 0.25rem);
        border-block-end: 1px solid var(--origam-color__border---default, rgba(0, 0, 0, 0.08));
        padding-block-end: var(--origam-space---2, 0.5rem);
    }

    &__stat-grid {
        flex-shrink: 0;
    }

    &__stat-card {
        block-size: 100%;
    }

    &__stat-inner {
        padding: var(--origam-space---2, 0.5rem);
        display: flex;
        flex-direction: column;
        gap: var(--origam-space---1, 0.25rem);
    }

    &__chart-placeholder {
        flex: 1;
        min-block-size: 60px;
        overflow: hidden;
    }

    &__settings-sidebar {
        border-inline-end: 1px solid var(--origam-color__border---default, rgba(0, 0, 0, 0.08));
        background: var(--origam-color__surface---default, #fff);
        overflow: hidden;
    }

    &__settings-nav {
        overflow: hidden;
    }

    &__settings-content {
        padding: var(--origam-space---3, 0.75rem);
        display: flex;
        flex-direction: column;
        gap: var(--origam-space---3, 0.75rem);
        overflow: hidden;
    }

    &__settings-title {
        flex-shrink: 0;
    }

    &__settings-row {
        display: flex;
        flex-direction: column;
        gap: var(--origam-space---1, 0.25rem);
    }

    &__settings-toggle-row {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: var(--origam-space---2, 0.5rem);
    }

    &__settings-divider {
        flex-shrink: 0;
    }

    &__settings-actions {
        display: flex;
        gap: var(--origam-space---2, 0.5rem);
        margin-block-start: auto;
    }

    &__auth-card {
        inline-size: 100%;
        max-inline-size: 200px;
    }

    &__auth-inner {
        padding: var(--origam-space---3, 0.75rem);
        display: flex;
        flex-direction: column;
        align-items: center;
        gap: var(--origam-space---2, 0.5rem);
    }

    &__auth-logo {
        flex-shrink: 0;
    }

    &__auth-headline {
        align-self: center;
    }

    &__auth-fields {
        inline-size: 100%;
        display: flex;
        flex-direction: column;
        gap: var(--origam-space---2, 0.5rem);
    }

    &__auth-field {
        display: flex;
        flex-direction: column;
        gap: var(--origam-space---1, 0.25rem);
    }

    &__auth-oauth {
        inline-size: 100%;
    }

    &__master {
        overflow: hidden;
        background: var(--origam-color__surface---default, #fff);
    }

    &__master-item {
        display: flex;
        flex-direction: column;
        gap: var(--origam-space---1, 0.25rem);
        flex: 1;
        min-inline-size: 0;
    }

    &__detail {
        padding: var(--origam-space---3, 0.75rem);
        display: flex;
        flex-direction: column;
        gap: var(--origam-space---2, 0.5rem);
        overflow: hidden;
    }

    &__detail-title {
        flex-shrink: 0;
    }

    &__detail-chips {
        display: flex;
        gap: var(--origam-space---1, 0.25rem);
        flex-shrink: 0;
    }

    &__detail-line {
        flex-shrink: 0;
    }

    &__detail-actions {
        margin-block-start: auto;
    }

    &__pricing-grid {
        block-size: 100%;
    }

    /*
      Les CTA doivent etre alignes EN BAS des trois cartes, meme quand une
      carte a moins de contenu que sa voisine.

      La grille etire deja les trois cartes a la meme hauteur (mesure : 184px
      chacune). Ce qui cassait, c'est le maillon du milieu :
      `.origam-card__content` est en `display: block` et ne remplit PAS la
      carte (mesure : 159px dans une carte de 184). Le `block-size: 100%` de
      l'inner resolvait donc sur 159, pas sur 184 — d'ou un CTA remonte de
      32px sur les deux cartes courtes, et un debordement de 5px sur celle du
      milieu, plus haute a cause de sa pastille « Popular ».

      On chaine donc l'etirement sur toute la profondeur — carte, contenu,
      inner — au lieu de demander « 100% » a un parent qui ne fait pas 100%.
      `min-block-size: 0` a chaque etage : sans lui, un enfant flex refuse de
      passer sous sa taille de contenu et le debordement revient.

      ⚠️ Le `:deep` porte sur un enfant interne du DS. C'est assume ici — une
      carte a hauteur imposee dont le contenu ne s'etire pas est un manque
      cote DS, pas un besoin propre au wireframe. A regler la-bas, pas par un
      contournement de plus dans cette page.
    */
    &__pricing-card {
        block-size: 100%;
        display: flex;
        flex-direction: column;

        :deep(.origam-card__content) {
            flex: 1;
            min-block-size: 0;
            display: flex;
            flex-direction: column;
        }
    }

    &__pricing-inner {
        padding: var(--origam-space---2, 0.5rem);
        display: flex;
        flex-direction: column;
        gap: var(--origam-space---2, 0.5rem);
        flex: 1;
        min-block-size: 0;
    }

    &__pricing-badge {
        align-self: flex-start;
    }

    &__pricing-price {
        flex-shrink: 0;
    }

    &__pricing-features {
        flex: 1;
        display: flex;
        flex-direction: column;
        gap: var(--origam-space---1, 0.25rem);
    }

    &__pricing-feature {
        display: flex;
        align-items: center;
        gap: var(--origam-space---1, 0.25rem);
    }

    /*
      ⛔ `origam-btn` avec la prop `block` pose `flex-grow: 1`. Dans une
      colonne flex, le bouton ABSORBE donc l'espace libre au lieu de rester
      en bas : mesure sur les cartes courtes, 51px de haut contre 28px sur
      celle du milieu qui n'a pas d'espace a reprendre.

      C'est ce que la premiere version de ce correctif avait produit — les
      trois CTA etaient bien alignes par le bas (ecart 0), et pourtant le
      rendu etait faux. Les chiffres disaient oui, la capture disait non.

      On epingle donc le CTA a sa taille naturelle ; c'est
      `.wf__pricing-features` qui reprend seul l'espace libre, et le bouton
      se retrouve en bas sans s'etirer.
    */
    &__pricing-cta {
        flex: 0 0 auto;
    }

    &__landing-hero {
        display: flex;
        flex-direction: column;
        align-items: center;
        gap: var(--origam-space---1, 0.25rem);
        text-align: center;
        padding-block: var(--origam-space---2, 0.5rem);
    }

    &__landing-headline {
        flex-shrink: 0;
    }

    &__landing-cta-row {
        display: flex;
        gap: var(--origam-space---2, 0.5rem);
        margin-block-start: var(--origam-space---1, 0.25rem);
    }

    &__landing-features {
        flex-shrink: 0;
    }

    &__landing-feature-card {
        block-size: 100%;
    }

    &__landing-feature-inner {
        padding: var(--origam-space---2, 0.5rem);
        display: flex;
        flex-direction: column;
        gap: var(--origam-space---1, 0.25rem);
    }

    &__landing-cta-block {
        flex-shrink: 0;
    }

    &__landing-cta-inner {
        padding: var(--origam-space---2, 0.5rem) var(--origam-space---3, 0.75rem);
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: var(--origam-space---2, 0.5rem);
    }
}
</style>
