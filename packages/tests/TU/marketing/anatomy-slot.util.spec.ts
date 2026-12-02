/**
 * anatomy-slot.util.spec.ts — zone d'anatomie de chaque slot (§4.3), déduite du
 * snippet `anatomy.code` (forme réelle du seed, OrigamAlert).
 */
import { describe, expect, it } from 'vitest'

import { anatomySlotZones } from '~/utils/anatomy-slot.util'

const legend = [
    { num: 1, cls: '.origam-alert', descriptionKey: '', descriptionFallback: '' },
    { num: 2, cls: '.origam-alert__prepend', descriptionKey: '', descriptionFallback: '' },
    { num: 4, cls: '.origam-alert__header', descriptionKey: '', descriptionFallback: '' },
    { num: 5, cls: '.origam-alert__body', descriptionKey: '', descriptionFallback: '' },
    { num: 6, cls: '.origam-alert__close', descriptionKey: '', descriptionFallback: '' }
]

const code = `<div class="origam-alert" role="status">
  <span class="origam-alert__underlay" />
  <!-- prepend: <slot name="ignored" /> -->
  <div class="origam-alert__prepend">
    <slot name="prepend" />
  </div>
  <div class="origam-alert__content">
    <div class="origam-alert__header">
      <span class="origam-alert__title">
        <slot name="title" />
      </span>
    </div>
    <div class="origam-alert__body">
      <img src="x.png">
      <slot name="text" />
      <slot />
    </div>
  </div>
  <div class="origam-alert__close"><slot name="close" /></div>
</div>`

describe('anatomySlotZones', () => {
    const zones = anatomySlotZones(code, legend)

    it('rattache un slot à son conteneur de légende', () => {
        expect(zones.prepend).toEqual([2])
        expect(zones.close).toEqual([6])
    })

    it('remonte jusqu’au premier ancêtre présent dans la légende', () => {
        expect(zones.title).toEqual([4])
    })

    it('`<slot />` sans nom est le slot `default`, une balise vide ne casse pas la pile', () => {
        expect(zones.text).toEqual([5])
        expect(zones.default).toEqual([5])
    })

    it('ignore les commentaires et n’invente rien pour un slot absent du snippet', () => {
        expect(zones.ignored).toBeUndefined()
        expect(zones.wrapper).toBeUndefined()
    })

    it('sans légende, aucune zone', () => {
        expect(anatomySlotZones(code, [])).toEqual({})
    })
})
