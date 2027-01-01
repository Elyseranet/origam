export enum BLOCKQUOTE_LANG {
    /** French — uses « guillemets » and French typographic conventions. */
    FR = 'fr',
    /** English — uses "curly double quotes" and English conventions. */
    EN = 'en',
    /** Spanish — uses «comillas angulares» and Spanish conventions. */
    ES = 'es',
    /** German — uses „Anführungszeichen" and German conventions. */
    DE = 'de',
    /** Auto — inherits the document language attribute. */
    AUTO = 'auto'
}

export enum BLOCKQUOTE_VARIANT {
    /** Standard left-border blockquote styling. */
    DEFAULT = 'default',
    /** Refined typographic style with decorative top and bottom rules. */
    ELEGANT = 'elegant',
    /** Large decorative quotation marks framing the content. */
    QUOTED = 'quoted',
    /** Minimal chrome — no border, subtle text weight contrast only. */
    MINIMAL = 'minimal',
    /** Pull-quote style — enlarged text floated within a long-form article. */
    PULL = 'pull'
}
