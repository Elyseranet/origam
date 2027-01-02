/**
 * MoveAudioWaveformSources — OrigamAudioWaveform moved from the Audio family to SliderField (#1709): point the
 * `source_file` of its entries at the new path, for databases that already hold the rows.
 *
 * Only rows still citing an old path are touched: idempotent.
 * Rollback (`down`): the reverse replacement.
 */

import type { MigrationInterface, QueryRunner } from 'typeorm'

import { DB_TABLES } from '../../../consts/db.const'

export class MoveAudioWaveformSources1799500000001 implements MigrationInterface {
    name = 'MoveAudioWaveformSources1799500000001'

    public async up (q: QueryRunner): Promise<void> {
        await this.move(q, 'Audio', 'SliderField')
    }

    public async down (q: QueryRunner): Promise<void> {
        await this.move(q, 'SliderField', 'Audio')
    }

    private async move (q: QueryRunner, from: string, to: string): Promise<void> {
        await q.query(
            `UPDATE ${DB_TABLES.DOC_ENTRY} SET source_file = replace(source_file, $1, $2)
             WHERE source_file ~ $3`,
            [`/${from}/`, `/${to}/`, `^packages/ds/src/[a-z]+/${from}/(OrigamAudioWaveform\\.|audio-waveform\\.)`]
        )
    }
}
