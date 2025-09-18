# Deploy no Netlify — Projeto Vite/React

Este pacote inclui:
- `netlify.toml` com as configurações de build
- `vite.config.min.js` (config mínima caso a padrão quebre)
- Passo a passo para publicar **sem precisar gerar `dist/` na sua máquina**

## Opção A — Conectar via Git (recomendado)
1. Suba esta pasta para um repositório (GitHub/GitLab/Bitbucket).
2. No Netlify: **Add new site** → **Import from Git**.
3. Build command: `npm ci && npm run build`
4. Publish directory: `dist`
5. Env vars automáticas no `netlify.toml`: `NODE_VERSION=20.19.1` e `NODE_OPTIONS=--max-old-space-size=4096`.

> Se o build falhar por alguma razão de plugins, altere o comando de build para:
> `npm ci && npx vite build --config vite.config.min.js`

## Opção B — Drag & Drop (exige `dist/` pronto)
Se você quiser usar **Drag & Drop**, precisa primeiro gerar a `dist/` localmente:
```bash
nvm use 20.19.1
npm ci
npx vite build --config vite.config.min.js
```
Depois arraste a **pasta `dist/`** no Netlify (Deploys → Upload folder).

---

Criado automaticamente em 2025-09-18T22:22:15.739286.