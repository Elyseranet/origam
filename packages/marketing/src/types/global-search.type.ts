import type { TReferenceKind } from './api-reference.type'

/** Filtre de catégorie de la palette ⌘K : une des 8 catégories, ou toutes. */
export type TGlobalSearchCategory = TReferenceKind | 'all'

/** Signature de `t()` (composable `useT`) telle que reçue par les fonctions pures de la palette. */
export type TTranslate = (key: string, fallback?: string, named?: Record<string, unknown>) => string
