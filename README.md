# Site pessoal — como editar

Site estático (HTML, CSS e JavaScript puros, sem build). Funciona no GitHub Pages.

## Arquivos

| Arquivo | O que tem |
|---|---|
| `script.js` | **Quase todo o conteúdo**: prêmios, bolsas, temas de pesquisa, working papers, publicações, congressos, etapas do pipeline, ensino, palestras, pareceres. Também desenha a figura do topo. |
| `index.html` | Textos fixos: nome, cargo, afiliações, parágrafo de apresentação, tese, grupos de pesquisa, texto do projeto CNPJ, links de contato. |
| `style.css` | Cores (no topo do arquivo), fontes e layout. |
| `photo.jpg` | Sua foto (800×1000, proporção 4:5). |
| `cv.pdf` | O CV para download (coloque o arquivo com este nome). |
| `favicon.svg` | Ícone da aba (iniciais JRT). |

## Editar listas (script.js)

Cada seção é uma lista no começo do `script.js`. Para acrescentar um item, copie uma linha parecida e altere.

Textos bilíngues usam `{en:"...", pt:"..."}`. Um texto simples entre aspas aparece igual nos dois idiomas.

Exemplo, novo working paper:

```js
{t:"Título do artigo", s:{en:"In progress", pt:"Em andamento"}, n:{en:"With X and Y.", pt:"Com X e Y."}},
```

Exemplo, novo prêmio (`top:true` coloca em destaque, com cartão grande):

```js
{y:"2027", t:{en:"Best Paper Award", pt:"Prêmio de melhor artigo"}, d:{en:"Conference name", pt:"Nome do congresso"}},
```

Exemplo, nova publicação (o `<span class=me>` deixa seu nome em negrito):

```js
{y:"2027", a:"<span class=me>Trindade, J. R.</span>, & Brei, V. A.", t:"Título.", v:"<i>Journal Name</i>, 1(2), 3–4.", doi:"10.xxxx/xxxxx"},
```

Atenção à sintaxe: aspas fechadas, vírgula no fim de cada item, e não apague os `[` `]` das listas.

## Editar textos fixos (index.html)

Cada texto aparece duas vezes, uma por idioma:

```html
<span lang="en">Texto em inglês</span><span lang="pt">Texto em português</span>
```

Edite os dois.

## Trocar cores (style.css)

No topo do arquivo: `--ink` (texto, azul-marinho), `--acc` (destaque, azul aço), `--alt` (faixas claras), `--navy` (faixas escuras). Cada uma tem o valor claro e o escuro: `light-dark(claro, escuro)`.

## Ver as alterações no computador

No Terminal, dentro desta pasta:

```sh
python3 -m http.server 8000
```

Abra http://127.0.0.1:8000 e recarregue (Cmd+R) após salvar. Se algo sumir da página, provavelmente há um erro de sintaxe no `script.js`: confira com `node --check script.js`.

## Publicar (depois de configurado no GitHub Pages)

```sh
git add -A
git commit -m "Atualiza conteúdo"
git push
```

O site atualiza em 1 a 2 minutos.
