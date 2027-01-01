import { cloneVNode, Comment, Fragment, h, Text } from 'vue'

import { CODE_GROUP_EMBED_PROPS } from '../../consts/Code/code-group.const'

import { trimBlankLines } from '../Code/trim-blank-lines.util'

import type { VNode } from 'vue'

import type {
    ICodeGroupItem,
    ICodeGroupRenderedItem,
    ICodeGroupResolvedItem,
    ICodeGroupResolveOptions
} from '../../interfaces/Code/code-group.interface'

/*********************************************************
 * flattenCodeGroupVNodes
 *
 * @description
 * Walks a default-slot vnode list, going through fragments (`v-for`), and
 * returns the component vnodes only: comments and whitespace text are the
 * template's noise, not tabs.
 *
 * @param nodes Default slot VNodes.
 * @returns The component VNodes, without comments or text.
 ********************************************************/
export function flattenCodeGroupVNodes (nodes: VNode[] | undefined): VNode[] {
    const out: VNode[] = []

    for (const node of nodes ?? []) {
        if (node.type === Fragment && Array.isArray(node.children)) {
            out.push(...flattenCodeGroupVNodes(node.children as VNode[]))
        } else if (node.type !== Comment && node.type !== Text) {
            out.push(node)
        }
    }

    return out
}

/*********************************************************
 * extractCodeGroupText
 *
 * @description
 * Text content of a child's default slot, used when the block gives its code
 * in the slot rather than in the `code` prop (same rule as `<OrigamCode>`:
 * leading and trailing blank lines dropped).
 *
 * @param node Child VNode of the code group.
 * @returns Its slot text without leading and trailing blank lines.
 ********************************************************/
export function extractCodeGroupText (node: VNode): string {
    const children = node.children as unknown
    const raw = typeof children === 'object' && children !== null && !Array.isArray(children)
        ? (children as { default?: () => unknown }).default?.()
        : children

    const parts: string[] = []
    const visit = (value: unknown): void => {
        if (value == null || typeof value === 'boolean') return
        if (typeof value === 'string' || typeof value === 'number') { parts.push(String(value)); return }
        if (Array.isArray(value)) { value.forEach(visit); return }
        visit((value as { children?: unknown }).children)
    }
    visit(raw)

    return trimBlankLines(parts.join(''))
}

/*********************************************************
 * resolveCodeGroupSlotItems
 *
 * @description
 * Builds the tabs of the slot form. The label is the child's `label`, else its
 * `filename`, else its position, so a block is never left without a tab.
 *
 * @param nodes Default slot VNodes.
 * @returns One item per code block, with its label, value, code and
 * VNode.
 ********************************************************/
export function resolveCodeGroupSlotItems (nodes: VNode[] | undefined): ICodeGroupResolvedItem[] {
    return flattenCodeGroupVNodes(nodes).map((vnode, index) => {
        const attrs = (vnode.props ?? {}) as Record<string, string | number | undefined>
        const label = String(attrs.label ?? attrs.filename ?? index + 1)

        return {
            label,
            value: String(attrs.value ?? label),
            code: typeof attrs.code === 'string' ? attrs.code : extractCodeGroupText(vnode),
            lang: attrs.lang as ICodeGroupResolvedItem['lang'],
            filename: attrs.filename as string | undefined,
            vnode
        }
    })
}

/*********************************************************
 * resolveCodeGroupItems
 *
 * @description
 * Builds the items of `<OrigamCodeGroup>` from the code blocks of
 * its default slot, or from `items` when the slot is empty, each
 * with the code block to render.
 *
 * @param items Items given through the prop.
 * @param nodes Default slot VNodes.
 * @param options Code component, group label, translate function and
 * display options.
 * @returns The items, each with the VNode to render.
 *
 * @remarks
 * `items` is `readonly unknown[]` on purpose: the published `.vue` has its
 * types stripped, so the prop arrives as `unknown[]` and an
 * `ICodeGroupItem[]` parameter would be a type error for consumers that
 * check it.
 ********************************************************/
export function resolveCodeGroupItems (
    items: readonly unknown[],
    nodes: VNode[] | undefined,
    options: ICodeGroupResolveOptions
): ICodeGroupRenderedItem[] {
    const fromSlot = resolveCodeGroupSlotItems(nodes)
    const source: ICodeGroupResolvedItem[] = fromSlot.length > 0
        ? fromSlot
        : (items as ICodeGroupItem[]).map((item) => ({ ...item, value: item.value ?? item.label }))

    return source.map((item, index) => {
        const params = { label: item.label, position: index + 1, total: source.length }
        const scrollerAriaLabel = options.label
            ? options.t('origam.code_group.scroller_aria_label_group', { ...params, group: options.label })
            : options.t('origam.code_group.scroller_aria_label', params)
        const embed = {
            ...CODE_GROUP_EMBED_PROPS,
            lineNumbers: options.lineNumbers || undefined,
            wrap: options.wrap || undefined,
            scrollerAriaLabel
        }

        const vnode = item.vnode
            ? cloneVNode(item.vnode, { ...embed, label: undefined, value: undefined })
            : h(options.codeComponent, { code: item.code, lang: item.lang, filename: item.filename, ...embed })

        return { ...item, vnode }
    })
}

/*********************************************************
 * findCodeGroupItem
 *
 * @description
 * The item whose `value` is the active one, the first item when none matches.
 *
 * @param items Rendered items.
 * @param value Active value.
 * @returns The matching item, else the first one.
 ********************************************************/
export function findCodeGroupItem (items: ICodeGroupRenderedItem[], value: unknown): ICodeGroupRenderedItem | undefined {
    return items.find((item) => item.value === value) ?? items[0]
}
