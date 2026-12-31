/**
 * admin — middleware nommé de protection de route.
 *
 * Déclaré via definePageMeta({ middleware: 'admin' }) sur chaque page admin
 * sauf /admin (la page de connexion elle-même, qui reste publique).
 *
 * Il tourne aussi au SSR : sans redirection côté serveur, le HTML de la page protégée est
 * hydraté par la page de connexion (écart d'hydratation).
 *
 * Cette garde est purement UX : elle empêche d'afficher une page vide ou
 * une erreur 401 à un utilisateur non connecté. La vraie barrière de
 * sécurité est le middleware serveur sur /api/admin/** (ticket E1).
 */
export default defineNuxtRouteMiddleware(() => {
    const { isAuthenticated } = useAdminReference()

    if (!isAuthenticated.value) {
        return navigateTo('/admin')
    }
})
