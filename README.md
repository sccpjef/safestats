# SafeStats — NBA Analytics

PWA mobile-first com estatísticas da NBA, tendências de jogadores, notícias/lesões e acompanhamento de bilhetes.

O front-end é 100% estático (`index.html`, `styles.css`, `app.js`) e os dados são gerados por scripts Python e publicados por GitHub Actions.

## Estrutura

| Arquivo | Função |
| --- | --- |
| `index.html` | Shell da aplicação, splash, meta tags/PWA e registro do service worker |
| `styles.css` | Tema dark, tokens de design, componentes e layout mobile/desktop (fonte) |
| `styles.min.css` | Versão minificada publicada (gerada por `tools/minify.ps1`) |
| `app.js` | Lógica da aplicação (dados, UI, notícias, bilhetes, modais) — fonte |
| `app.min.js` | Versão minificada publicada (gerada por `tools/minify.ps1`) |
| `sw.js` | Service worker (offline + cache) |
| `manifest.json` | Manifesto PWA (ícones, cores, idioma) |
| `fonts/inter-latin-var.woff2` | Fonte Inter variável local (licença OFL em `fonts/OFL.txt`), pré-carregada e cacheada pelo service worker |
| `_headers` | Headers de segurança/cache para Cloudflare |
| `wrangler.jsonc` | Configuração de deploy de assets na Cloudflare |
| `.assetsignore` | Arquivos que não devem ser publicados como assets |
| `atualizar_dados.py` | Gera `schedule.json`, `trends.json` e `news.json` |
| `atualizar_tracking.py` | Gera `tracking.json` (tracking óptico oficial da NBA) |
| `validar_dados.py` | Watchdog: valida os JSONs e faz rollback cirúrgico |
| `.github/workflows/update-daily-data.yml` | Workflow diário (dados + tracking) |
| `.github/workflows/update-news.yml` | Workflow de notícias a cada 30 min na janela da NBA |
| `.github/workflows/ci.yml` | CI: confere minificados, versão e JSONs a cada push |
| `tools/bump_version.py` | Atualiza a versão em `index.html` e `sw.js` |
| `tools/minify.ps1` | Gera `app.min.js` e `styles.min.css` (esbuild) |

> `schedule.json`, `trends.json`, `news.json` e `tracking.json` são gerados pelo pipeline e versionados no repositório.

**Design (v94):** os tokens semânticos ficam no `:root` de `styles.css` (`--ss-bg`, `--ss-surface*`, `--ss-text*`, `--ss-green`, raios e espaçamentos). Em telas com pelo menos 1180px a barra inferior de abas vira um trilho lateral fixo e o conteúdo permanece centralizado com largura máxima de 960px. A fonte Inter é servida localmente (sem CDN) e incluída no cache offline do `sw.js`.

## Rodar localmente

```bash
python -m http.server 8080
```

Abra `http://localhost:8080`. Servir por HTTP é necessário para o service worker e para os `fetch` locais funcionarem como em produção (abrir via `file://` bloqueia várias requisições).

## Publicar na Cloudflare

O projeto usa **Workers Static Assets**:

```bash
npx wrangler deploy
```

O `.assetsignore` mantém scripts, workflows e configurações fora do upload. Os headers de `_headers` são aplicados automaticamente pela Cloudflare.

## Atualizar a versão

Sempre que mudar `app.js`, `styles.css` ou o HTML:

```powershell
powershell -ExecutionPolicy Bypass -File tools/minify.ps1   # regenera os .min
python tools/bump_version.py                                # incrementa +1
python tools/bump_version.py 120                            # define versão específica
```

O `index.html` carrega `app.min.js`/`styles.min.css`; **edite sempre os arquivos sem `.min`** e rode o minificador. Sem isso o site continua servindo o código antigo.

O `bump_version.py` atualiza o `<meta name="safestats-version">`, os `?v=` de cache busting e o `SW_VERSION` do service worker. Quando detecta uma versão nova no `index.html` remoto, o app mostra a barra **"Nova versão disponível — Atualizar"** (não recarrega sozinho).

## Pipeline de dados

- `Atualizar Dados Diários` roda às 11h e 18h (BRT), atualiza tracking e JSONs e executa o watchdog.
- `Atualizar Notícias` roda a cada 30 min entre 18h e 01h (BRT).
- O watchdog restaura o arquivo anterior se o novo JSON vier vazio, inválido ou com queda brusca de tamanho.
- O push tem retry com `git pull --rebase --autostash` para reduzir falhas por concorrência entre workflows.
- O workflow de CI falha se `app.min.js`/`styles.min.css` ficarem desatualizados, se a versão do `index.html` divergir do `sw.js` ou se algum JSON estiver inválido.

## Manutenção rápida

- **Novo time/alias**: edite `NBA_TEAMS` no topo de `app.js`.
- **Novo texto/rota**: o app usa abas via `data-tab`; não há rotas de URL.
- **Ícone**: troque `icon-192.png`/`icon-512.png` e rode `powershell -ExecutionPolicy Bypass -File tools/make_maskable.ps1` para regerar os maskable.
- **Cache**: se um deploy não aparecer, confirme o bump de versão e o `sw.js` com `Cache-Control: no-cache`.
- **API da ESPN**: o app usa `site.web.api.espn.com` (CORS liberado) como caminho principal e o proxy `/api/espn/*` só como reserva. O app funciona mesmo sem o proxy.
