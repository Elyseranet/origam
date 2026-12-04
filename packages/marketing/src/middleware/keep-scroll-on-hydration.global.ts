/**
 * keep-scroll-on-hydration — la navigation initiale ne remet pas la page en haut (#1635).
 *
 * Nuxt reporte le défilement de la première navigation à la fin de l'hydratation puis le rejoue avec
 * `from === START_LOCATION` : le routeur par défaut renvoie alors `{ top: 0 }` sur toute page dont le chemin
 * n'est pas `/`. Un visiteur qui a déjà lu pendant l'hydratation est ramené en haut. Le HTML est rendu par le
 * serveur : au chargement, la page est déjà à sa place (le navigateur restaure lui-même un rechargement et
 * défile à l'ancre), il n'y a rien à « remettre ».
 *
 * `meta.scrollToTop` accepte une fonction (API publique de Nuxt) : on la refuse uniquement quand `from` est la
 * route de départ du routeur (aucun enregistrement associé). Le retour en haut à chaque changement de page et
 * la restauration au retour arrière passent toujours par le routeur par défaut.
 */
export default defineNuxtRouteMiddleware(to => {
    to.meta.scrollToTop = (_to, from) => from.matched.length > 0
})
