# @origam/marketing

## Base de données de dev : une par worktree

Lancé depuis un worktree git, sans `NUXT_DB_NAME` ni `DATABASE_URL`, le serveur de dev utilise la base
`origam_<nom-du-worktree>` (minuscules, `[a-z0-9_]`), la crée au premier boot puis la seed. Le checkout
principal garde sa base, un nom explicite l'emporte toujours, la production n'est pas concernée.

- Passer `NUXT_DB_HOST`, `NUXT_DB_PORT`, `NUXT_DB_USER`, `NUXT_DB_PASSWORD` en ligne de commande (jamais de `.env` copié).
  Si ce rôle ne peut pas créer de base, ajouter `NUXT_DB_ADMIN_URL`.
- Nettoyage : `npm run db:prune-worktrees -w @origam/marketing` liste les bases `origam_*` dont le worktree n'existe
  plus ; `-- --yes` les supprime. Même variables de connexion.
