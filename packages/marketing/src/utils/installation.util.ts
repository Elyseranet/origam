import { INSTALLATION_PEER_DEPS, INSTALLATION_STEPS } from '~/consts/installation.const'
import type { IInstallationPeerDepView, IInstallationStepView } from '~/interfaces/installation.interface'
import { ensoArtVars } from '~/utils/enso.util'

/**
 * Les bandes de la page avec tout ce que le template lit : la bande qui précède (`after` d'`EnsoSection`),
 * les variables d'illustration, le sens (illustration à droite pour les bandes impaires de la maquette) et le numéro du sceau.
 */
export function installationStepViews (): IInstallationStepView[] {
    return INSTALLATION_STEPS.map((step, index) => ({
        ...step,
        after: index === 0 ? 'header' : INSTALLATION_STEPS[index - 1]!.surface,
        artVars: ensoArtVars(step.art, step.artWidth),
        flipped: index % 2 === 0,
        number: index + 1,
        hasTabs: step.snippets.length > 1
    }))
}

/** Les dépendances pairs avec la clé de leur pastille (obligatoire ou optionnel). */
export function installationPeerDepViews (): IInstallationPeerDepView[] {
    return INSTALLATION_PEER_DEPS.map(dep => ({
        ...dep,
        tagKey: dep.mandatory ? 'installation.peer_deps.tag_required' : 'installation.peer_deps.tag_optional',
        tagFallback: dep.mandatory ? 'Required' : 'Optional'
    }))
}
