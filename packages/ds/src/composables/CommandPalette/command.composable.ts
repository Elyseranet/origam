import { computed, ref } from 'vue'

import type { ICommand, ICommandRegistry, IUseCommandReturn } from '../../interfaces/CommandPalette/command.interface'

import { tryOnScopeDispose } from '../../utils/Commons/commons.util'

export type { IUseCommandReturn } from '../../interfaces/CommandPalette/command.interface'

/*********************************************************
 * Singleton registry
 *
 * @description
 * `useCommand` exposes a process-wide command registry. We deliberately
 * use module-scope state (not provide/inject) because the palette
 * needs to spawn commands from anywhere — feature code, plugins,
 * background services — without coupling to a Vue tree.
 *
 * Reactivity is preserved through plain `ref()` references. Two
 * callers on the same module instance see the exact same list.
 ********************************************************/

const REGISTRY: ICommandRegistry = {
    items: ref<Array<ICommand>>([]),
    isOpen: ref<boolean>(false)
}

const upsert = (cmd: ICommand): void => {
    const idx = REGISTRY.items.value.findIndex(item => item.id === cmd.id)

    if (idx === -1) {
        REGISTRY.items.value.push(cmd)
    } else {
        /*********************************************************
         * In place
         *
         * @description
         * The array reference stays the same, so watchers see a single
         * mutation.
         ********************************************************/
        REGISTRY.items.value.splice(idx, 1, cmd)
    }
}

const removeById = (id: string): void => {
    const idx = REGISTRY.items.value.findIndex(item => item.id === id)

    if (idx !== -1) REGISTRY.items.value.splice(idx, 1)
}

/*********************************************************
 * useCommand
 ********************************************************/


/*********************************************************
 * useCommand
 *
 * @description
 * Process-wide registry of the commands of `<origam-command-palette>`: `register` adds or
 * replaces a command by `id` and returns its removal function, which also runs when the
 * registering scope is disposed.
 *
 * Registre des commandes de `<origam-command-palette>`. `register` ajoute ou
 * remplace une commande par son `id` et retourne sa fonction de retrait.
 *
 * @description
 * Le retrait est aussi branche sur `tryOnScopeDispose` : une commande
 * enregistree depuis un `setup()` disparait avec le composant, sans que
 * l'appelant ait a garder la fonction retournee. Hors d'un scope Vue, cet
 * accrochage ne fait rien et c'est au consommateur d'appeler le retrait.
 *
 * @example
 * ```ts
 * import { onBeforeUnmount } from 'vue'
 * import { useCommand } from 'origam/composables'
 *
 * // The registry is shared by the whole app: <origam-command-palette> lists it.
 * const { register, open } = useCommand()
 *
 * const unregister = register({
 *     id: 'go-home',
 *     label: 'Go home',
 *     perform: () => console.log('navigate to /')
 * })
 * onBeforeUnmount(unregister) // register() returns its own unregister function
 *
 * const onShortcut = () => open()
 * ```
 ********************************************************/
export function useCommand (): IUseCommandReturn {
    const register = (cmd: ICommand): () => void => {
        upsert(cmd)

        const dispose = () => removeById(cmd.id)

        /*********************************************************
         * Automatic cleanup
         *
         * @description
         * Inside an effect scope, the command is removed with it. Outside one,
         * nothing is registered.
         ********************************************************/
        tryOnScopeDispose(dispose)

        return dispose
    }

    const unregister = (id: string): void => removeById(id)

    const commands = computed<ReadonlyArray<ICommand>>(() => REGISTRY.items.value)

    const open = (): void => {
        REGISTRY.isOpen.value = true
    }

    const close = (): void => {
        REGISTRY.isOpen.value = false
    }

    return {
        register,
        unregister,
        commands,
        open,
        close,
        isOpen: REGISTRY.isOpen
    }
}

/*********************************************************
 * Test helper
 *
 * @description
 * Vitest needs to wipe the singleton between specs so the registry
 * does not leak between cases. Not part of the public surface — do
 * not import in product code.
 ********************************************************/

export function resetCommandRegistryForTesting (): void {
    REGISTRY.items.value = []
    REGISTRY.isOpen.value = false
}
