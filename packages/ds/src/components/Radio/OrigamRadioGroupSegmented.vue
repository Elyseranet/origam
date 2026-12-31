<template>
	<slot />
</template>

<script
		lang="ts"
		setup
>
	/*********************************************************
	 * Styles only (#2081)
	 *
	 * @description
	 * Carries the segmented look of `OrigamRadioGroup`, which renders it only when `segmented` is set: a
	 * server render ships the styles of the components it rendered, so other pages do not pay for them. The
	 * empty slot is there to hydrate cleanly, an empty template does not.
	 *
	 * @description
	 * Not scoped, since it styles its parent's tree: the doubled root class stands for the scope attribute and
	 * keeps every specificity.
	 ********************************************************/
	defineOptions({inheritAttrs: false})
</script>

<style lang="scss">
	/*
	 * Segmented look (#1127). CSS only, so it is right before hydration: the checked state is read from the
	 * native input (`:has`), never from a class. The input covers the whole segment and stays clickable.
	 */
	.origam-radio-group--segmented.origam-radio-group--segmented {
		// The segment is a rectangle: the control's halo and focus shape follow it.
		--origam-selection-control__input---border-radius: 0;

		// the group label sits beside the track, as for round radios
		.origam-input__control {
			flex-wrap: wrap;
			align-items: center;
			column-gap: var(--origam-space---3);
		}

		.origam-selection-control-group {
			display: inline-flex;
			flex-flow: row nowrap;
			gap: 0;
			max-width: 100%;
			overflow: hidden;
			border: var(--origam-border__width---thin) solid var(--origam-radio-group--segmented---border-color);
			border-radius: var(--origam-radio-group--segmented---border-radius);
		}

		&.origam-input--error .origam-selection-control-group {
			border-color: var(--origam-color__feedback--danger---fgSubtle);
		}

		// `rounded` values that only emit a class
		.origam-selection-control-group.origam-radio-group--rounded {
			border-radius: var(--origam-radius---md);
		}

		.origam-selection-control-group.origam-radio-group--rounded-shaped {
			border-radius: var(--origam-radius---xl) 0;
		}

		.origam-selection-control-group.origam-radio-group--rounded-shaped-invert {
			border-radius: 0 var(--origam-radius---xl);
		}

		.origam-radio {
			flex: 1 1 auto;
			min-width: 0;

			// errors and messages belong to the group, a segment has no room for them
			.origam-input__details {
				display: none;
			}
		}

		.origam-radio + .origam-radio {
			border-inline-start: var(--origam-border__width---thin) solid var(--origam-radio-group--segmented---border-color);
		}

		.origam-selection-control {
			justify-content: center;
			min-height: calc(var(--origam-radio-group__segment---height) + var(--origam-selection-control---density, 0px));
			color: var(--origam-radio-group__segment---color);
		}

		.origam-selection-control__wrapper,
		.origam-selection-control__input {
			width: 100%;
			height: 100%;
		}

		.origam-selection-control__wrapper {
			position: absolute;
			inset: 0;
		}

		// the native radio's margin and round shape would cut the hit area out of the segment
		.origam-selection-control__input input {
			appearance: none;
			margin: 0;
			border-radius: 0;
		}

		.origam-selection-control__input > .origam-icon {
			display: none;
		}

		.origam-selection-control__label {
			padding-inline: var(--origam-radio-group__segment---padding-inline);
			text-align: center;
		}

		// The radios' `bgColor` / `color` land on the input box and the label, partly as inline styles. Here the
		// input box covers the segment and the label sits on its fill: both are neutralised, hence `!important`.
		// The error rule of the control, (0,4,0), would also colour the label on the checked fill.
		.origam-selection-control__input {
			background-color: transparent !important;
		}

		.origam-selection-control .origam-selection-control__label .origam-label {
			color: inherit !important;
			background-color: transparent !important;
		}

		.origam-selection-control:has(input:checked) {
			background-color: var(--origam-radio-group__segment---background-color-checked);
			background-image: var(--origam-radio-group__segment---background-image-checked);
			color: var(--origam-radio-group__segment---color-checked);
		}

		// The ring is drawn inside the segment: the track clips anything outside.
		.origam-selection-control:has(input:focus-visible) {
			outline: var(--origam-border__width---2, 2px) solid var(--origam-color__border---focus);
			outline-offset: calc(-2 * var(--origam-border__width---2, 2px));
		}

		// on a `bgColor` track the focus token may vanish: the paired text colour does not
		.origam-radio-group__track--filled .origam-selection-control:has(input:focus-visible),
		.origam-selection-control:has(input:checked:focus-visible) {
			outline-color: currentColor;
		}

		.origam-selection-control--focus-visible .origam-selection-control__input {
			outline: none;
		}

		@media (prefers-reduced-motion: no-preference) {
			.origam-selection-control {
				transition: background-color 0.2s, color 0.2s;
			}
		}

		@media (forced-colors: active) {
			.origam-selection-control:has(input:checked) {
				forced-color-adjust: none;
				background-color: Highlight;
				color: HighlightText;
			}

			.origam-selection-control:has(input:focus-visible) {
				outline-color: CanvasText;
			}

			.origam-selection-control:has(input:checked:focus-visible) {
				outline-color: HighlightText;
			}
		}
	}
</style>
