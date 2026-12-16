# SafeStats — NBA Analytics

PWA mobile-first com estatísticas da NBA, tendências de jogadores, notícias/lesões e acompanhamento de bilhetes.

O front-end é 100% estático (`index.html`, `styles.css`, `app.js`) e os dados são gerados por scripts Python e publicados por GitHub Actions.

## Estrutura

| Arquivo | Função |
| --- | --- |
| `index.html` | Shell da aplicação, splash, meta tags/PWA, footer legal e registro do service worker |
| `styles.css` | Tema dark, tokens de design, componentes e layout mobile/desktop (fonte) |
| `styles.min.css` | Versão minificada publicada (gerada por `tools/minify.ps1`) |
| `app.js` | Lógica da aplicação (dados, UI, notícias, bilhetes, modais) — fonte |
| `app.min.js` | Versão minificada publicada (gerada por `tools/minify.ps1`) |
| `sw.js` | Service worker (offline + cache) |
| `manifest.json` | Manifesto PWA (ícones, cores, atalhos, idioma) |
| `robots.txt` | Permite indexação por mecanismos de busca |
| `fonts/inter-latin-var.woff2` | Fonte Inter variável local (licença OFL em `fonts/OFL.txt`), pré-carregada e cacheada pelo service worker |
| `_headers` | Headers de segurança/cache para Cloudflare (inclui CSP em modo Report-Only) |
| `wrangler.jsonc` | Configuração de deploy de assets na Cloudflare |
| `.assetsignore` | Arquivos que não devem ser publicados como assets |
| `atualizar_dados.py` | Gera `schedule.json`, `trends.json` e `news.json` |
| `atualizar_tracking.py` | Gera `tracking.json` (tracking óptico oficial da NBA) |
| `validar_dados.py` | Watchdog: valida tamanho, JSON, schema por registro, atualidade e faz rollback cirúrgico |
| `tests/test_pipeline.py` | Testes unitários (offline) do watchdog e dos helpers do pipeline |
| `.github/workflows/update-daily-data.yml` | Workflow diário (dados + tracking) |
| `.github/workflows/update-news.yml` | Workflow de notícias a cada 30 min na janela da NBA |
| `.github/workflows/ci.yml` | CI: testes Python, minificados, versão e JSONs a cada push |
| `tools/bump_version.py` | Atualiza a versão em `index.html` e `sw.js` |
| `tools/minify.ps1` | Gera `app.min.js` e `styles.min.css` (esbuild) |

> `schedule.json`, `trends.json`, `news.json` e `tracking.json` são gerados pelo pipeline e versionados no repositório.

**Design (v95):** os tokens semânticos ficam no `:root` de `styles.css` (`--ss-bg`, `--ss-surface*`, `--ss-text*`, `--ss-green`, raios e espaçamentos). Em telas com pelo menos 1180px a barra inferior de abas vira um trilho lateral fixo e o conteúdo permanece centralizado com largura máxima de 960px. A fonte Inter é servida localmente (sem CDN) e incluída no cache offline do `sw.js`. O rodapé traz o aviso de projeto independente, maioridade e jogo responsável.

## Rodar localmente

```bash
python -m http.server 8080
```

Abra `http://localhost:8080`. Servir por HTTP é necessário para o service worker e para os `fetch` locais funcionarem como em produção (abrir via `file://` bloqueia várias requisições).

## Testes

```bash
python -m unittest discover -s tests -v
```

Os testes não acessam a rede e cobrem o watchdog (`validate_payload`: schema por registro, `updated_at` e frescor) e helpers de `atualizar_dados.py` (`parse_gamelog`, `norm_name`, `strip_html`, `is_available_athlete`). O CI executa a mesma suíte a cada push/PR.

## Publicar na Cloudflare

O projeto usa **Workers Static Assets**:

```bash
npx wrangler deploy
```

O `.assetsignore` mantém scripts, testes, workflows e configurações fora do upload. Os headers de `_headers` são aplicados automaticamente pela Cloudflare, incluindo uma `Content-Security-Policy-Report-Only` para monitorar violações sem bloquear o app (hoje há scripts/handlers inline, por isso `'unsafe-inline'` está liberado; ao remover os handlers inline, a CSP pode passar para modo bloqueante).

## Atualizar a versão

Sempre que mudar `app.js`, `styles.css` ou o HTML:

```powershell
powershell -ExecutionPolicy Bypass -File tools/minify.ps1   # regenera os .min
python tools/bump_version.py                                # incrementa +1
python tools/bump_version.py 120                            # define versão específica
```

O `index.html` carrega `app.min.js`/`styles.min.css`; **edite sempre os arquivos sem `.min`** e rode o minificador. Sem isso o site continua servindo o código antigo.

O `bump_version.py` atualiza o `<meta name="safestats-version">`, o fallback `CUR_VER`, os `?v=` de cache busting e o `SW_VERSION`/`CORE_ASSETS` do service worker. Quando detecta uma versão nova no `index.html` remoto, o app mostra a barra **"Nova versão disponível — Atualizar"** (não recarrega sozinho).

## Pipeline de dados

- `Atualizar Dados Diários` roda às 11h e 18h (BRT), atualiza tracking e JSONs e executa o watchdog.
- `Atualizar Notícias` roda a cada 30 min entre 18h e 01h (BRT).
- Os dois workflows de escrita compartilham o grupo de concorrência `safestats-data-write`, evitando commits simultâneos em `main`.
- O watchdog valida tamanho mínimo, JSON, schema por registro (tipos e campos obrigatórios), `updated_at` e frescor (48h para tracking/schedule/trends; 24h para news). Se algo falhar, restaura apenas o arquivo problemático via `git checkout --`.
- O push tem retry com `git pull --rebase --autostash` para reduzir falhas por concorrência entre workflows.
- O workflow de CI falha se os testes Python falharem, se `app.min.js`/`styles.min.css` ficarem desatualizados, se a versão do `index.html` divergir do `sw.js` ou se algum JSON estiver inválido.

## Segurança e privacidade

- O app fala **direto** com a API pública da ESPN no host com CORS liberado (`site.web.api.espn.com`), sem depender de proxy `/api/*` (as rotas antigas de proxy foram removidas do front-end).
- Textos vindos de fontes externas (ESPN, RSS, Bluesky/X) são escapados com `__escHtml` antes de entrar em `innerHTML`; o resumo de notícias do leitor também.
- A chave da Gemini API é opcional e fica somente no `localStorage` do aparelho (`ss_gemini_key`), enviada diretamente ao Google. Para produção com chave compartilhada, o caminho recomendado é criar um Worker proxy com a chave em secret e remover o armazenamento local.
- O app não usa rastreadores de terceiros nem cookies de publicidade.

## Performance

- No boot o app carrega `schedule.json` + jogos do dia; `trends.json` (~1,6 MB) só é baixado ao abrir a aba **Tendências** (ou em segundo plano após entrar na aba **Jogador**).
- A API da ESPN no host CORS rejeita intervalos de datas (`dates=inicio-fim` retorna HTTP 400), então o app busca dia a dia com concorrência limitada.
- Os modais têm foco inicial gerenciado, `Tab` preso dentro do modal aberto, fechamento por `Esc` e restauração de foco ao fechar.

## Manutenção rápida

- **Novo time/alias**: edite `NBA_TEAMS` no topo de `app.js`.
- **Novo texto/rota**: o app usa abas via `data-tab`; atalhos do manifest usam `?tab=games|player|teams|trends|tickets`.
- **Ícone**: troque `icon-192.png`/`icon-512.png` e rode `powershell -ExecutionPolicy Bypass -File tools/make_maskable.ps1` para regerar os maskable.
- **Cache**: se um deploy não aparecer, confirme o bump de versão e o `sw.js` com `Cache-Control: no-cache`.
- **API da ESPN**: o app usa `site.web.api.espn.com` (CORS liberado) diretamente; não há mais fallback por proxy `/api/espn/*`.
