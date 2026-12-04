<template>
    <div class="story-bottom-nav-shell">
        <origam-bottom-nav :model-value="true" :items="navItems">
            <template #item="{ props: itemProps, index }">
                <origam-btn
                        v-bind="itemProps"
                        :prepend-icon="MDI_ICONS.STAR"
                        :data-cy="`slot-item-${index}`"
                />
            </template>
        </origam-bottom-nav>
    </div>
</template>

<script setup lang="ts">
    /*********************************************************
     * Bench test component — Histoire Variant "Slots - Item" (#1727, lot L4)
     *
     * @description
     * Ported from variant #7 of the story, markup unchanged: a scoped
     * slot or a function cannot travel in a JSON scene. Attributes fall through
     * to the root on purpose: that is how the bench's `data-playground-instance`
     * marker reaches it.
     ********************************************************/
    import { MDI_ICONS } from 'origam/enums'
    import type { IBottomNavProps } from 'origam/interfaces'

    defineSlots<Record<string, never>>()

    const navItems: Array<IBottomNavProps['items'][number]> = [
            { text: 'Home',    prependIcon: MDI_ICONS.HOME,    value: 'home'    },
            { text: 'Search',  prependIcon: MDI_ICONS.MAGNIFY, value: 'search'  },
            { text: 'Profile', prependIcon: MDI_ICONS.ACCOUNT, value: 'profile' },
        ]

    defineExpose({})
</script>

<style scoped>
	.story-bottom-nav-shell {
		position: relative;
		width: 100%;
		height: 80px;
		overflow: hidden;
	}

	.story-bottom-nav-layout-shell {
		position: relative;
		width: 100%;
		height: 240px;
		overflow: hidden;
		border: 1px dashed var(--origam-color__border---default, #ccc);
	}

	.story-bottom-nav-layout-hint {
		padding: 12px;
	}
</style>
