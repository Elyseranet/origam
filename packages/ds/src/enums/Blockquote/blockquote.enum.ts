export enum BLOCKQUOTE_LANG {
    /*********************************************************
     * FR
     *
     * @description
     * French — uses « guillemets » and French typographic conventions.
     ********************************************************/
    FR = 'fr',
    /*********************************************************
     * EN
     *
     * @description
     * English — uses "curly double quotes" and English conventions.
     ********************************************************/
    EN = 'en',
    /*********************************************************
     * ES
     *
     * @description
     * Spanish — uses «comillas angulares» and Spanish conventions.
     ********************************************************/
    ES = 'es',
    /*********************************************************
     * DE
     *
     * @description
     * German — uses „Anführungszeichen" and German conventions.
     ********************************************************/
    DE = 'de',
    /*********************************************************
     * AUTO
     *
     * @description
     * Auto — inherits the document language attribute.
     ********************************************************/
    AUTO = 'auto'
}

export enum BLOCKQUOTE_VARIANT {
    /*********************************************************
     * DEFAULT
     *
     * @description
     * Standard left-border blockquote styling.
     ********************************************************/
    DEFAULT = 'default',
    /*********************************************************
     * ELEGANT
     *
     * @description
     * Refined typographic style with decorative top and bottom rules.
     ********************************************************/
    ELEGANT = 'elegant',
    /*********************************************************
     * QUOTED
     *
     * @description
     * Large decorative quotation marks framing the content.
     ********************************************************/
    QUOTED = 'quoted',
    /*********************************************************
     * MINIMAL
     *
     * @description
     * Minimal chrome — no border, subtle text weight contrast only.
     ********************************************************/
    MINIMAL = 'minimal',
    /*********************************************************
     * PULL
     *
     * @description
     * Pull-quote style — enlarged text floated within a long-form article.
     ********************************************************/
    PULL = 'pull'
}
