/** A translatable description inside an API response: its i18n key and where to write the translation. */
export interface IReferenceTranslationSlot {
    key: string
    target: Record<string, any>
    field: 'descriptionFallback' | 'description'
}
