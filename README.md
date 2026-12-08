<h1 align="center">Rafael Tunes Mathiensen · Portfólio</h1>

<p align="center">
  <a href="https://rafael-tunes-mathiensen.github.io/Portfolio/">Português</a> ·
  <a href="https://rafael-tunes-mathiensen.github.io/Portfolio/?lang=en">English</a> ·
  <a href="https://rafael-tunes-mathiensen.github.io/Portfolio/curriculo/">Currículo</a>
</p>

Portfólio pessoal de um desenvolvedor júnior, em português e inglês. Reúne a experiência profissional, o estudo de
caso do BidXchange (TCC em Python e Django), outros projetos, tecnologias, formação, certificados e contatos.

## Destaques

- Página estática em HTML5, CSS3 e JavaScript com ES Modules, sem etapa de compilação.
- Bancada 3D interativa no início, feita com Three.js r170 (`js/vendor/three/`).
- Troca completa de idioma (PT/EN) com transição suave e títulos que se decodificam. O idioma fica salvo e pode ser compartilhado com `?lang=en`.
- Currículo em HTML e PDF nas duas línguas, em `curriculo/`.
- Tema claro e escuro, navegação por teclado, busca rápida com Ctrl+K e respeito a `prefers-reduced-motion`.

## Como executar

O site usa módulos JavaScript, então precisa ser servido por HTTP:

```sh
python -m http.server 8000
```

Depois, abra `http://localhost:8000`. Para testar o caminho publicado, sirva a pasta pai e abra
`http://localhost:8000/Portfolio/` (o nome da pasta precisa ser `Portfolio`).

## Estrutura

| Caminho | Conteúdo |
| --- | --- |
| `index.html` | Estrutura da página e textos de fallback, marcados com `data-i18n`. |
| `js/data.js` | Todo o conteúdo editável. Cada texto traduzível usa `L('português', 'inglês')`. |
| `js/main.js` | Inicialização, cabeçalho, contato, busca rápida e troca de idioma. |
| `js/sections.js` | Renderização das seções dinâmicas. |
| `js/i18n.js` | Idioma inicial, textos fixos e transição entre idiomas. |
| `js/CaseFlow.js`, `js/Gallery.js` | Fluxo do BidXchange e álbum de fotos. |
| `js/AboutTerminal.js`, `js/HeroScene.js`, `js/hero.js` | Terminal do Sobre e bancada 3D do início. |
| `css/style.css`, `css/sections.css` | Estilos globais e das seções. |
| `curriculo/` | Currículo em HTML (`index.html`, `en.html`) e os PDFs gerados a partir deles. |
| `tests/hero.cjs` | Teste da bancada 3D com Playwright. |

## Como editar o conteúdo

Edite `js/data.js`. Um texto novo segue o formato `L('Texto em português', 'Text in English')`. Nomes próprios,
URLs e nomes de tecnologias podem ficar como texto simples. Se a mudança afetar o fallback do `index.html`, mantenha
os dois em sincronia.

## Como atualizar o currículo

Edite `curriculo/index.html` e `curriculo/en.html`. Com o site servido na porta 8000, gere os PDFs pelo Chrome:

```sh
chrome --headless=new --no-pdf-header-footer --print-to-pdf=curriculo/Rafael-Tunes-Mathiensen-Curriculo.pdf http://localhost:8000/curriculo/
chrome --headless=new --no-pdf-header-footer --print-to-pdf=curriculo/Rafael-Tunes-Mathiensen-Resume.pdf http://localhost:8000/curriculo/en.html
```

Confira se cada PDF continua com uma página.

## Testes

Rode `node --check` nos módulos alterados. Para a bancada 3D, com o Playwright disponível para o Node:

```sh
node tests/hero.cjs http://localhost:8000
```

## Créditos

Ícones de tecnologias do [Devicon](https://devicon.dev/) (MIT), detalhados em `assets/tecnologias/CREDITOS.md`.
Ícones de hobbies sob a licença em `assets/hobbies/LICENSE`. Three.js sob a licença em `js/vendor/three/LICENSE`.
