# Varanda — Restaurante Contemporâneo

Site fictício desenvolvido como projeto de portfólio para freelance web.

## Sobre o projeto

Restaurante brasileiro contemporâneo situado em Campinas — SP. O site foi desenvolvido com foco em identidade visual forte e código limpo e bem organizado.

## Tecnologias

- HTML5 semântico
- CSS3 com variáveis customizadas (sem frameworks)
- JavaScript puro (ES2020+, sem dependências)
- Hospedagem: Vercel (deploy via GitHub)

## Funcionalidades

- Layout responsivo (mobile-first)
- Menu mobile com overlay e fechamento por ESC
- Scroll reveal com IntersectionObserver
- Formulário de reserva via Formspree
- Botão flutuante do WhatsApp
- Nav com efeito de scroll

## Estrutura

```
varanda/
├── index.html
├── assets/
│   ├── css/
│   │   ├── style.css       ← estilos globais
│   │   └── responsive.css  ← breakpoints
│   └── js/
│       └── main.js         ← interações
└── README.md
```

## Como rodar

Clone o repositório e abra `index.html` com Live Server (VS Code) ou qualquer servidor local.

```bash
# Ou com o http-server do Node
npx http-server .
```

## Deploy

Projeto hospedado na [Vercel](https://vercel.com) com deploy automático via push no GitHub.

---

Desenvolvido por [Eduardo Frois](https://www.linkedin.com/in/eduardo-frois)
