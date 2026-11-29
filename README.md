# NEXA · Descubra sua carreira em tecnologia

Projeto da Global Solution FIAP 2025/2 · Engenharia de Software

Teste vocacional para quem quer entrar na área de tecnologia: a pessoa responde 10 perguntas, descobre qual de 6 perfis de carreira combina com ela e baixa uma trilha de estudos de 4 semanas em PDF.

**Acesse:** [nexa-tau-blue.vercel.app](https://nexa-tau-blue.vercel.app)

![Landing page do NEXA](docs/screenshots/landing.png)

## Como funciona

1. **Teste:** 10 perguntas de múltipla escolha sobre como a pessoa pensa, o que a motiva e como gosta de trabalhar. Escolher uma opção avança automaticamente, e dá para responder pelo teclado (teclas A–F).
2. **Resultado:** o perfil com mais afinidade, com resumo, dia a dia, habilidades, formação, mercado e recursos de estudo organizados em abas.
3. **Trilha:** um PDF com um plano de estudos para as primeiras 4 semanas, disponível já no topo do resultado.

| Questionário | Resultado |
| --- | --- |
| ![Questionário com uma opção selecionada](docs/screenshots/questionario.png) | ![Página de resultado do perfil Cientista de Dados](docs/screenshots/resultado.png) |

No celular:

![Landing, questionário e resultado em tela de celular](docs/screenshots/mobile.png)

## Como o perfil é calculado

O cálculo está em [`src/utils/calcularPerfil.js`](src/utils/calcularPerfil.js). Cada pergunta tem 6 opções, e cada letra corresponde a um perfil:

| Letra | Perfil | Área |
| --- | --- | --- |
| A | Arquiteto de Sistemas | Back-end |
| B | Artesão da Experiência | Front-end |
| C | Guardião Cibernético | Cibersegurança |
| D | Cientista de Dados | Dados |
| E | Estrategista de Produto | Gestão de produto |
| F | Inovador em Nuvem | Cloud / DevOps |

1. **Contagem:** soma quantas vezes cada letra foi escolhida nas 10 respostas. A letra com mais respostas define o perfil.
2. **Desempate:** se duas ou mais letras empatarem, valem as **perguntas 2, 5 e 10**, nessa ordem. A primeira delas cuja resposta for uma das letras empatadas decide o resultado.
3. **Último critério:** se nenhuma dessas três respostas estiver entre as empatadas, vence a primeira letra empatada na ordem A–F.

**Exemplo de desempate:**

| Pergunta | 1 | **2** | 3 | 4 | **5** | 6 | 7 | 8 | 9 | **10** |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Resposta | A | **B** | A | C | **C** | A | D | C | E | **F** |

A e C empatam com 3 respostas cada. A pergunta 2 foi B, que não está no empate, então não decide. A pergunta 5 foi C, então o resultado é **Guardião Cibernético**.

## Destaques

- **Acessibilidade:** navegação completa por teclado (A–F no teste, setas nas abas), abas no padrão WAI-ARIA, `<dialog>` nativo na prévia dos perfis, foco visível, contraste WCAG AA nos textos e animações desligadas para quem usa `prefers-reduced-motion`.
- **Design system próprio:** tokens de cor, tipografia (escala 14 / 16 / 20 / 28 / 40 / 56px), espaçamento, raio e sombra em variáveis CSS; estilos isolados com CSS Modules; logo redesenhado em SVG; ícones de linha do Lucide.
- **Responsivo:** layout mobile first, sem rolagem horizontal de 320 a 1920px.
- **Compartilhamento:** botões para LinkedIn, X e copiar link. Quem abre um link compartilhado vê "Resultado compartilhado" e um convite para fazer o próprio teste.
- **SEO e prévia de link:** título e descrição por página, Open Graph e card do X com imagem de prévia.

## Tecnologias

- [React 19](https://react.dev) e [React Router 6](https://reactrouter.com)
- [Vite 5](https://vite.dev)
- CSS Modules e variáveis CSS (sem framework de UI)
- [Lucide](https://lucide.dev) (ícones) e [Inter](https://rsms.me/inter/) via Fontsource
- ESLint 9 (com `eslint-plugin-react` e `eslint-plugin-react-hooks`)
- Deploy na [Vercel](https://vercel.com)

## Estrutura

```
src/
├── components/     # Backdrop, Container, NexaLogo, ProfilePreview, Tabs, TopBar
├── data/           # perguntas (questions.js) e conteúdo dos 6 perfis (profiles.js)
├── hooks/          # useDocumentTitle
├── pages/          # LandingPage, QuestionarioPage, PerfilPage (+ .module.css)
├── styles/         # globals.css: reset, tokens e estilos base
├── utils/          # calcularPerfil.js
└── assets/pdfs/    # trilhas de estudo de cada perfil
```

## Como rodar

Requer [Node.js](https://nodejs.org) 18 ou superior.

```bash
git clone https://github.com/Leticiapgaspari/NEXA.git
cd NEXA
npm install
npm run dev        # http://localhost:3000
```

Outros comandos:

```bash
npm run build      # gera a versão de produção em dist/
npm run preview    # serve a versão de produção localmente
npm run lint       # verifica o código com o ESLint
```

## Autora

Desenvolvido por **Letícia Gaspari**: [GitHub](https://github.com/Leticiapgaspari) · [LinkedIn](https://www.linkedin.com/in/let%C3%ADcia-gaspari-48a216353)
