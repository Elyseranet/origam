
<template>
    <div class="story-shell">
        <origam-empty-state
                v-if="filled === 'icon'"
                preset="no-results"
                title="No results found"
                description="Try a different keyword or broaden the filters."
        >
            <template #icon>
                <svg
                        class="story-illustration"
                        style="width: 64px; height: 64px"
                        viewBox="0 0 64 64"
                        fill="none"
                        stroke="currentColor"
                        stroke-width="3"
                        stroke-linecap="round"
                        stroke-linejoin="round"
                        aria-hidden="true"
                >
                    <circle
                            cx="28"
                            cy="28"
                            r="18"
                    />
                    <line
                            x1="42"
                            y1="42"
                            x2="56"
                            y2="56"
                    />
                    <line
                            x1="20"
                            y1="28"
                            x2="36"
                            y2="28"
                    />
                </svg>
            </template>
        </origam-empty-state>

        <origam-empty-state
                v-else-if="filled === 'title'"
                preset="no-data"
                description="Create your first item to get started."
        >
            <template #title>
                <strong>Custom <em>title</em> markup</strong>
            </template>
        </origam-empty-state>

        <origam-empty-state
                v-else-if="filled === 'description'"
                preset="no-data"
                title="No items yet"
        >
            <template #description>
                <span>Custom <strong>description</strong> with rich markup.</span>
            </template>
        </origam-empty-state>

        <div
                v-else-if="filled === 'actions'"
                class="story-col"
        >
            <origam-empty-state
                    preset="no-data"
                    title="No projects yet"
                    description="Create a project to start tracking work."
            >
                <template #actions>
                    <origam-btn>Create project</origam-btn>
                </template>
            </origam-empty-state>
            <origam-empty-state
                    preset="no-data"
                    title="No projects yet"
                    description="Create a new project or import from a CSV."
            >
                <template #actions>
                    <origam-btn>Create project</origam-btn>
                    <origam-btn>Import CSV</origam-btn>
                </template>
            </origam-empty-state>
        </div>

        <origam-empty-state
                v-else
                preset="no-data"
        >
            <div class="story-custom">
                <span class="story-custom__eyebrow">Inbox zero</span>
                <h3 class="story-custom__title">All caught up.</h3>
                <p class="story-custom__body">You have read every message in this conversation thread.</p>
            </div>
        </origam-empty-state>
    </div>
</template>

<script setup lang="ts">
    /*********************************************************
     * Global
     *
     * @description
     * The `Slots - Icon` / `Title` / `Description` / `Actions` / `Default` Variants
     * of the Histoire `OrigamEmptyState` story. Their slot content is markup a scene
     * cannot carry (an inline `<svg>` is off the native-element allowlist, and
     * `<strong>Custom <em>title</em> markup</strong>` mixes text and elements).
     * `filled` picks the Variant.
     ********************************************************/
    defineProps<{
        filled: 'icon' | 'title' | 'description' | 'actions' | 'default'
    }>()

    defineSlots<Record<string, never>>()

    /*********************************************************
     * Expose
     ********************************************************/
    defineExpose({})
</script>
