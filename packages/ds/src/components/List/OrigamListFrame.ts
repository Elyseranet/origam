import { cloneVNode, defineComponent, h } from 'vue'

/*********************************************************
 * OrigamListFrame (#1171)
 *
 * @description
 * Optional frame of `<OrigamList>`. Without `wrap` it renders the list element ALONE (no wrapper, same root element and `$el` as before `limit` existed); with `wrap` the list and its toggle become siblings in a `div`.
 ********************************************************/
export default defineComponent({
    name: 'OrigamListFrame',
    inheritAttrs: false,
    props: {
        wrap: Boolean
    },
    setup (props, { attrs, slots }) {
        // SSR hands the consumer's scoped-style attribute (`data-v-…`) down as attrs: put it back on the list element (#2041).
        return () => {
            const list = slots.list?.() ?? []

            return props.wrap
                ? h('div', { class: 'origam-list-frame' }, [...list, ...(slots.toggle?.() ?? [])])
                : list[0] && cloneVNode(list[0], attrs)
        }
    }
})
