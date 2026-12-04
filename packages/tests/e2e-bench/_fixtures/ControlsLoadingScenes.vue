<template>
    <template v-if="variant === 'btn'">
<div style="display: flex; gap: 16px; flex-wrap: wrap; align-items: center;">
				<origam-btn :loading="{ type: 'line' }"     text="Line"             data-cy="btn-loading-line"/>
				<origam-btn :loading="{ type: 'line' }"     text="Line primary"     color="primary" data-cy="btn-loading-line-primary"/>
				<origam-btn :loading="{ type: 'circular' }" text="Circular"         bg-color="info" data-cy="btn-loading-circular-override"/>
				<origam-btn :loading="{ type: 'circular' }" text="Circular success" bg-color="success" data-cy="btn-loading-circular-success"/>
			</div>
			<!-- #1086: the circular spinner REPLACES a prepend icon / the icon of an icon button (same width as at rest) -->
			<div style="display: flex; gap: 16px; flex-wrap: wrap; align-items: center; margin-top: 16px;">
				<origam-btn text="Save" prepend-icon="mdi-content-save" data-cy="btn-rest-prepend"/>
				<origam-btn :loading="{ type: 'circular' }" text="Save" prepend-icon="mdi-content-save" data-cy="btn-loading-prepend"/>
				<origam-btn icon="mdi-content-save" aria-label="Save" data-cy="btn-rest-icon"/>
				<origam-btn :loading="{ type: 'circular' }" icon="mdi-content-save" aria-label="Save" data-cy="btn-loading-icon"/>
				<origam-btn text="Save" data-cy="btn-rest-plain"/>
				<origam-btn :loading="{ type: 'circular' }" text="Save" data-cy="btn-loading-plain"/>
			</div>
    </template>
    <template v-if="variant === 'switch'">
<div style="display: flex; gap: 16px; flex-wrap: wrap; align-items: center;">
				<origam-switch
						:loading="{ type: 'circular' }"
						:model-value="true"
						label="Saving switch (circular)"
						data-cy="switch-loading-circular"
				/>
				<origam-switch
						:loading="{ type: 'line' }"
						:model-value="true"
						label="Saving switch (line)"
						data-cy="switch-loading-line"
				/>
			</div>
    </template>
    <template v-if="variant === 'field'">
<div style="display: flex; gap: 16px; flex-wrap: wrap; align-items: center;">
				<origam-field
						:loading="{ type: 'line' }"
						label="Saving field (line)"
						data-cy="field-loading-line"
				>
					<template #default="{ id, onFocus, onBlur }">
						<input :id="id" class="origam-field__input" value="Saved value" data-cy="field-loading-line-input" @focus="onFocus" @blur="onBlur"/>
					</template>
				</origam-field>
				<origam-field
						:loading="{ type: 'circular' }"
						label="Saving field (circular)"
						data-cy="field-loading-circular"
				>
					<template #default="{ id, onFocus, onBlur }">
						<input :id="id" class="origam-field__input" value="Saved value" data-cy="field-loading-circular-input" @focus="onFocus" @blur="onBlur"/>
					</template>
				</origam-field>
			</div>
    </template>
    <template v-if="variant === 'text-field'">
<div style="display: flex; gap: 16px; flex-wrap: wrap; align-items: center;">
				<origam-text-field
						:loading="{ type: 'circular' }"
						model-value="Saved value"
						label="Saving field (circular)"
						data-cy="textfield-loading-circular"
				/>
				<origam-text-field
						:loading="{ type: 'line' }"
						model-value="Saved value"
						label="Saving field (line)"
						data-cy="textfield-loading-line"
				/>
			</div>
    </template>
    <template v-if="variant === 'select'">
<div style="display: flex; gap: 16px; flex-wrap: wrap; align-items: center;">
				<origam-select
						:loading="{ type: 'circular' }"
						:items="['Alpha', 'Beta']" model-value="Alpha"
						label="Saving select (circular)"
						data-cy="select-loading-circular"
				/>
				<origam-select
						:loading="{ type: 'line' }"
						:items="['Alpha', 'Beta']" model-value="Alpha"
						label="Saving select (line)"
						data-cy="select-loading-line"
				/>
			</div>
    </template>
    <template v-if="variant === 'textarea-field'">
<div style="display: flex; gap: 16px; flex-wrap: wrap; align-items: center;">
				<origam-textarea-field
						:loading="{ type: 'circular' }"
						model-value="Saved text"
						label="Saving textarea (circular)"
						data-cy="textarea-loading-circular"
				/>
				<origam-textarea-field
						:loading="{ type: 'line' }"
						model-value="Saved text"
						label="Saving textarea (line)"
						data-cy="textarea-loading-line"
				/>
			</div>
    </template>
</template>

<script setup lang="ts">
    /*********************************************************
     * Global
     *
     * @description
     * #1727 L7c — the fixed `Loading` Variant of six control stories (Btn, Switch,
     * Field, TextField, Select, TextareaField), markup and `data-cy` unchanged.
     * A scene names the fixture and picks one control with `variant`.
     ********************************************************/
    defineProps<{ variant: 'btn' | 'switch' | 'field' | 'text-field' | 'select' | 'textarea-field' }>()
    defineSlots<Record<string, never>>()

    /*********************************************************
     * Expose
     ********************************************************/
    defineExpose({})
</script>
