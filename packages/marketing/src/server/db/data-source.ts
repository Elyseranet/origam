/**
 * data-source.ts — the TypeORM DataSource factory for the API-Reference store.
 *
 * Single source of truth for entities + migrations + naming strategy, shared by
 * the Nitro runtime (src/utils/db.util.ts), the migration CLI
 * (data-source.cli.ts) and the ingestion pipeline (scripts/db.ts).
 *
 * This module is import-safe: it only EXPORTS factories — it never builds a
 * DataSource at import time. That matters for the Nitro runtime, where the
 * health endpoint must load even when the database is unconfigured (it reports
 * `configured: false` instead of crashing). `resolveConnection` (which throws
 * when nothing is configured) is therefore only invoked lazily, by the caller.
 *
 * Connection options come from the environment via connection.mjs — no secret
 * is hardcoded. `synchronize` is always off; the schema is owned exclusively by
 * the versioned migrations. `SnakeNamingStrategy` keeps DB identifiers in
 * snake_case, matching both the entity property names and the migration DDL.
 *
 * ⚠️ `typeorm-naming-strategies@4.1.0` declares `peerDependencies.typeorm:
 * "^0.2.0 || ^0.3.0"` — unsatisfied by the `typeorm@1.1.1` this repo runs
 * (#559). pnpm installs it anyway (repo-wide `strict-peer-dependencies=false`
 * in .npmrc, unrelated to this pair — see its own comment there). Measured
 * compatible (#832), not merely assumed: `SnakeNamingStrategy` stays
 * `instanceof DefaultNamingStrategy`, its 8 methods used by this DataSource
 * return the expected values, and — the strongest check — `migration:generate`
 * against the 16 entities below produces a BYTE-IDENTICAL migration body with
 * `SnakeNamingStrategy` vs no naming strategy at all (`DefaultNamingStrategy`),
 * because every `@Entity()` here names its table explicitly and every column
 * is already snake_case. The dependency is pinned to the exact measured
 * version (`"4.1.0"`, no `^`) so a future minor bump — against an
 * already-mismatched peer range pnpm will not warn about — cannot change
 * behaviour silently. Re-run the measurement before bumping it.
 */

import 'reflect-metadata'

import { DataSource, type DataSourceOptions } from 'typeorm'
import { SnakeNamingStrategy } from 'typeorm-naming-strategies'

import { resolveConnection } from './connection.mjs'
import { MIGRATIONS_TABLE } from '../../consts/db.const'
import { ENTITIES } from '../../consts/db-entities.const'
import { InitDocReference1719600000001 } from './migrations/1719600000001-InitDocReference'
import { AddDocMeta1782000000001 } from './migrations/1782000000001-AddDocMeta'
import { AddDocEntrySvgKeys1785400000001 } from './migrations/1785400000001-AddDocEntrySvgKeys'
import { FixDocReferenceDataQuality1786000000001 } from './migrations/1786000000001-FixDocReferenceDataQuality'
import { FixAlertDismissableDemo1786100000001 } from './migrations/1786100000001-FixAlertDismissableDemo'
import { DropDocEntryDocUrl1796300000001 } from './migrations/1796300000001-DropDocEntryDocUrl'
import { DropDocEntryStoryUrl1796400000001 } from './migrations/1796400000001-DropDocEntryStoryUrl'
import { FixCatalogueContentGaps1796500000001 } from './migrations/1796500000001-FixCatalogueContentGaps'
import { SettleComponentKindExtra1796600000001 } from './migrations/1796600000001-SettleComponentKindExtra'
import { MergeStateFlagCatalogue1796700000001 } from './migrations/1796700000001-MergeStateFlagCatalogue'
import { AddDocPropDeclaredIn1796800000001 } from './migrations/1796800000001-AddDocPropDeclaredIn'
import { AddOverlayWasTopAtExposed1796900000001 } from './migrations/1796900000001-AddOverlayWasTopAtExposed'
import { RemoveBtnFlatProp1797000000001 } from './migrations/1797000000001-RemoveBtnFlatProp'
import { RenameStructuralVariants1797100000001 } from './migrations/1797100000001-RenameStructuralVariants'
import { AddSiteText1798200000001 } from './migrations/1798200000001-AddSiteText'
import { AddDocExampleOrphanedAt1798300000001 } from './migrations/1798300000001-AddDocExampleOrphanedAt'
import { FixReferenceTexts1799000000001 } from './migrations/1799000000001-FixReferenceTexts'
import { AddChartAnatomyZones1799100000001 } from './migrations/1799100000001-AddChartAnatomyZones'
import { AddFieldAnatomyZones1799200000001 } from './migrations/1799200000001-AddFieldAnatomyZones'
import { AddAnatomyZonesLot41799200000004 } from './migrations/1799200000004-AddAnatomyZonesLot4'
import { FixAnatomyOverlaps1799400000001 } from './migrations/1799400000001-FixAnatomyOverlaps'
import { MoveAudioWaveformSources1799500000001 } from './migrations/1799500000001-MoveAudioWaveformSources'
import { AddAnatomyZonesLot31799200000003 } from './migrations/1799200000003-AddAnatomyZonesLot3'
import { AddAnatomyZonesLot21799200000002 } from './migrations/1799200000002-AddAnatomyZonesLot2'
import { AddDocRelationComputed1799300000001 } from './migrations/1799300000001-AddDocRelationComputed'
import { AddDocTranslation1797200000001 } from './migrations/1797200000001-AddDocTranslation'
import { RemoveCardTypeProp1798400000001 } from './migrations/1798400000001-RemoveCardTypeProp'
import { AddInfiniteScrollResetExposed1798500000001 } from './migrations/1798500000001-AddInfiniteScrollResetExposed'

/** Build the DataSource options from the environment (throws if unconfigured). */
export function buildDataSourceOptions (env: NodeJS.ProcessEnv = process.env): DataSourceOptions {
    return {
        type: 'postgres',
        ...resolveConnection(env),
        entities: ENTITIES,
        migrations: [InitDocReference1719600000001, AddDocMeta1782000000001, AddDocEntrySvgKeys1785400000001, FixDocReferenceDataQuality1786000000001, FixAlertDismissableDemo1786100000001, DropDocEntryDocUrl1796300000001, DropDocEntryStoryUrl1796400000001, FixCatalogueContentGaps1796500000001, SettleComponentKindExtra1796600000001, MergeStateFlagCatalogue1796700000001, AddDocPropDeclaredIn1796800000001, AddOverlayWasTopAtExposed1796900000001, RemoveBtnFlatProp1797000000001, RenameStructuralVariants1797100000001, AddDocTranslation1797200000001, AddSiteText1798200000001, AddDocExampleOrphanedAt1798300000001, RemoveCardTypeProp1798400000001, AddInfiniteScrollResetExposed1798500000001, FixReferenceTexts1799000000001, AddChartAnatomyZones1799100000001, AddFieldAnatomyZones1799200000001, AddAnatomyZonesLot21799200000002, AddAnatomyZonesLot31799200000003, AddAnatomyZonesLot41799200000004, AddDocRelationComputed1799300000001, FixAnatomyOverlaps1799400000001, MoveAudioWaveformSources1799500000001],
        migrationsTableName: MIGRATIONS_TABLE,
        namingStrategy: new SnakeNamingStrategy(),
        synchronize: false,
        logging: false,
    } as DataSourceOptions
}

/** Build (not yet initialized) a DataSource from the environment. */
export function createDataSource (env: NodeJS.ProcessEnv = process.env): DataSource {
    return new DataSource(buildDataSourceOptions(env))
}
