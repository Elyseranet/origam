/** Une fiche du catalogue qui porte sa ligne d'import (§5.1), calculée par le serveur. */
export interface ICatalogImportable {
    /** Ligne d'import vérifiée contre le baril du sous-chemin ; `null` quand le symbole n'y est pas exporté. */
    importStatement?: string | null
}
