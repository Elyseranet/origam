/**
 * Fond de la dernière bande de la page : le ciel du CTA en part, sans couture.
 * `sunken` suit `EnsoSection` : sunken en clair, overlay en sombre (le sunken sombre est trop
 * proche de l'encre) ; le ciel garde alors le fond de la feuille du CTA, qui suit le mode.
 */
export type TCtaSurface = 'default' | 'sunken' | 'overlay'
