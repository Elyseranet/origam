/** Nature d'un membre exposé par `defineExpose` (§4.4) : ce qu'on peut en faire sur la ref du composant. */
export enum EXPOSED_KIND {
    METHOD = 'method',
    REACTIVE = 'reactive',
    VALUE = 'value'
}

/** Ce que l'aperçu du défaut d'une variable CSS peint (§4.5) : la variable elle-même, appliquée à la propriété qu'elle gouverne. */
export enum CUSTOMIZE_PREVIEW {
    NONE = 'none',
    COLOR = 'color',
    RADIUS = 'radius',
    SHADOW = 'shadow'
}
