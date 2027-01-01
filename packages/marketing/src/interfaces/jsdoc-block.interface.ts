/** One `@example` of a JSDoc block: an optional title line and the code, fence stripped. */
export interface IJsDocExample {
    title: string
    code: string
    lang: string
}

/** What the repo's block JSDoc banners carry: the prose and the examples. */
export interface IJsDocBlock {
    description: string
    examples: IJsDocExample[]
    /** `@param name text`, by parameter name. */
    params: Record<string, string>
    returns: string
}
