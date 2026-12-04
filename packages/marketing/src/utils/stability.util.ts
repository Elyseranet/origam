import { STABILITY_BREAKING_PATTERN } from '~/consts/stability.const'
import type { IChangelogVersion } from '~/interfaces/changelog.interface'
import type { IStabilityMinor, IStabilityParagraph, IStabilitySection, IStabilityVersionParts } from '~/interfaces/stability.interface'

/**
 * Version courante : la plus récente du changelog qui n'est pas « unreleased ».
 * Le changelog est trié du plus récent au plus ancien.
 */
export function currentChangelogVersion (versions: readonly IChangelogVersion[]): IChangelogVersion | undefined {
    return versions.find(entry => entry.type !== 'unreleased')
}

/** `2.48.12` devient ses trois parties ; une version qui n'a pas trois nombres rend `null`. */
export function splitVersion (version: string): IStabilityVersionParts | null {
    const match = /^(\d+)\.(\d+)\.(\d+)$/.exec(version)

    return match ? { major: match[1]!, minor: match[2]!, patch: match[3]! } : null
}

/**
 * Les `count` dernières mineures (`x.y.0`), de la plus récente à la plus ancienne : leur date, le nombre de
 * correctifs publiés sur la même ligne `x.y`, si une de leurs notes annonce une rupture, et la première note.
 */
export function stabilityTimeline (versions: readonly IChangelogVersion[], count: number): IStabilityMinor[] {
    return versions
        .filter(entry => entry.type === 'minor' || entry.type === 'major')
        .slice(0, count)
        .map((entry) => {
            const line = entry.version.split('.').slice(0, 2).join('.')

            return {
                line,
                date: entry.date,
                patchCount: versions.filter(other => other.type === 'patch' && other.version.startsWith(`${ line }.`)).length,
                breaking: entry.highlights.some(highlight => STABILITY_BREAKING_PATTERN.test(highlight.textFallback)),
                highlight: entry.highlights[0] ?? null
            }
        })
}

/** Les paragraphes des sections, indexés par clé de traduction : l'anatomie du numéro reprend certains d'entre eux. */
export function stabilityParagraphIndex (sections: readonly IStabilitySection[]): Record<string, string> {
    return Object.fromEntries(sections.flatMap(section => section.paragraphs).map((paragraph: IStabilityParagraph) => [paragraph.textKey, paragraph.textFallback]))
}
