import type { ISample } from '../../interfaces/Commons/commons.interface'

/**
 * Calculate impulse velocity.
 *
 * @param samples …
 */
export function calculateImpulseVelocity (samples: Array<ISample>) {
    /*********************************************************
     * Order of the samples
     *
     * @description
     * ⛔ The most recent comes first.
     ********************************************************/
    if (samples.length < 2) {
        return 0
    }
    if (samples.length === 2) {
        if (samples[1].t === samples[0].t) {
            return 0
        }
        return (samples[1].d - samples[0].d) / (samples[1].t - samples[0].t)
    }
    let work = 0
    for (let i = samples.length - 1; i > 0; i--) {
        if (samples[i].t === samples[i - 1].t) {
            continue
        }
        const vprev = kineticEnergyToVelocity(work)
        const vcurr = (samples[i].d - samples[i - 1].d) / (samples[i].t - samples[i - 1].t)
        work += (vcurr - vprev) * Math.abs(vcurr)
        if (i === samples.length - 1) {
            work *= 0.5
        }
    }
    return kineticEnergyToVelocity(work) * 1000
}

/**
 * Kinetic energy to velocity.
 *
 * @param work …
 */
export function kineticEnergyToVelocity (work: number) {
    const sqrt2 = 1.41421356237
    return (work < 0 ? -1.0 : 1.0) * Math.sqrt(Math.abs(work)) * sqrt2
}
