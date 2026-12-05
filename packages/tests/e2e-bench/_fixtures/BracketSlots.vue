
<template>
    <div
            v-if="host === 'bracket'"
            class="story-shell"
    >
        <origam-bracket
                :rounds="SINGLE_ELIM_4"
                :data-cy="`bracket-slot-${filled}-host`"
        >
            <template
                    v-if="filled === 'match'"
                    #match="{ match }"
            >
                <div
                        class="custom-match"
                        data-cy="bracket-slot-match-card"
                >
                    <strong>{{ match.competitorA?.name ?? 'TBD' }}</strong>
                    vs
                    <strong>{{ match.competitorB?.name ?? 'TBD' }}</strong>
                </div>
            </template>
            <template
                    v-if="filled === 'competitor'"
                    #competitor="{ competitor, isWinner }"
            >
                <div
                        :class="['custom-competitor', { 'custom-competitor--winner': isWinner }]"
                        data-cy="bracket-slot-competitor-row"
                >
                    <span>{{ competitor?.name ?? 'TBD' }}</span>
                </div>
            </template>
        </origam-bracket>
    </div>

    <div
            v-else
            class="story-round-shell"
            style="width: 280px"
    >
        <origam-bracket-round
                :round="SAMPLE_ROUND"
                :index="0"
                :total-rounds="3"
        >
            <template
                    v-if="filled === 'round-title'"
                    #round-title="{ round }"
            >
                <div
                        class="custom-round-title"
                        data-cy="round-slot-title"
                >
                    {{ round.title }}
                </div>
            </template>
            <template
                    v-if="filled === 'match'"
                    #match="{ match }"
            >
                <div
                        class="custom-match-card"
                        data-cy="round-slot-match"
                >
                    {{ match.competitorA.name }} vs {{ match.competitorB.name }}
                </div>
            </template>
            <template
                    v-if="filled === 'competitor'"
                    #competitor="{ competitor, isWinner }"
            >
                <div
                        :class="['custom-competitor', { 'custom-competitor--winner': isWinner }]"
                        data-cy="round-slot-competitor"
                >
                    <span>{{ competitor?.name ?? 'TBD' }}</span>
                </div>
            </template>
        </origam-bracket-round>
    </div>
</template>

<script setup lang="ts">
    import { SINGLE_ELIM_4 } from '../_support/bracket-data'

    /*********************************************************
     * Global
     *
     * @description
     * The `Slots - Match` / `Slots - Competitor` Variants of the Histoire
     * `OrigamBracket` story and the `Slots - Round-title` / `Match` / `Competitor`
     * Variants of `OrigamBracketRound`: the slots receive `{ match }` /
     * `{ competitor, isWinner }` / `{ round }`, which cannot travel in a JSON scene.
     * `host` picks the bracket or the round, `filled` the slot that is filled.
     ********************************************************/
    defineProps<{
        host: 'bracket' | 'round'
        filled: 'match' | 'competitor' | 'round-title'
    }>()

    defineSlots<Record<string, never>>()

    const SAMPLE_ROUND = {
        id: 'qf',
        title: 'Quarter-finals',
        matches: [{
            id: 'sm1',
            competitorA: { id: 't1', name: 'T1', seed: 1 },
            competitorB: { id: 'g2', name: 'G2', seed: 4 },
            scoreA: 2,
            scoreB: 1,
            winnerId: 't1',
            status: 'completed'
        }]
    }

    /*********************************************************
     * Expose
     ********************************************************/
    defineExpose({})
</script>
