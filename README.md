# WR Elétrica e Reformas - Landing Page

Landing page premium e responsiva para a marca **WR Elétrica e Reformas**, focada em captação de orçamentos para serviços de reformas residenciais, elétrica, hidráulica, pintura e construção civil.

O projeto foi desenvolvido com **HTML5**, **CSS3** e **JavaScript Vanilla**, priorizando performance, SEO, responsividade, clareza comercial e uma experiência visual alinhada à identidade da marca: preto, branco e vermelho aplicado apenas em pontos de conversão.

## Preview

### Hero desktop

![Hero desktop](assets/screenshots/landing-hero-desktop.png)

### Seção de obras

![Seção de obras](assets/screenshots/landing-obras-desktop.png)

### Mobile

![Mobile](assets/screenshots/landing-mobile.png)

## Recursos implementados

- Layout premium, moderno e 100% responsivo.
- Menu desktop e menu mobile com comportamento otimizado.
- Hero com CTA principal para orçamento.
- Seção de serviços com grid fluido.
- Galeria de obras com carregamento progressivo:
  - 3 imagens visíveis inicialmente.
  - Botão **Ver mais obras** libera mais 3 imagens por clique.
  - O botão desaparece automaticamente ao fim da galeria.
- Vídeos com carregamento sob demanda e botão de play customizado.
- Formulário integrado ao **Formspree**.
- Link de continuidade pelo WhatsApp após envio do formulário.
- Contadores animados.
- Animações suaves no scroll.
- SEO básico e social sharing configurados.
- JSON-LD para negócio local/serviços de construção.
- Imagens otimizadas para carregamento rápido.

## Tecnologias

- HTML5 semântico.
- CSS3 com Flexbox, CSS Grid, variáveis CSS e media queries.
- JavaScript Vanilla.
- Formspree para recebimento dos leads.
- WhatsApp deep link para atendimento rápido.

## Estrutura do projeto

```text
wrreformas-landing/
├── index.html
├── README.md
└── assets/
    ├── images/
    ├── js/
    │   └── app.js
    ├── screenshots/
    │   ├── landing-hero-desktop.png
    │   ├── landing-obras-desktop.png
    │   └── landing-mobile.png
    ├── styles/
    │   ├── global.css
    │   ├── index.css
    │   └── media_querys.css
    └── videos/
```

## Como rodar localmente

Como a landing é estática, basta servir a pasta com qualquer servidor local.

Exemplo com Python:

```bash
python -m http.server 4173
```

Depois acesse:

```text
http://127.0.0.1:4173/index.html
```

Também é possível abrir o `index.html` diretamente no navegador, mas usar servidor local evita limitações de carregamento em alguns navegadores.

## Configuração de contato

O número do WhatsApp fica no atributo `data-whatsapp-phone` do `body`:

```html
<body data-whatsapp-phone="5521993354492">
```

Número configurado:

```text
+55 21 99335-4492
```

## Configuração do Formspree

O formulário envia os dados para:

```text
https://formspree.io/f/xdarpdoo
```

Trecho principal:

```html
<form class="quote-form reveal" action="https://formspree.io/f/xdarpdoo" method="POST" data-quote-form>
```

Após o envio bem-sucedido, a página exibe um link para continuar a conversa pelo WhatsApp com a mensagem já preenchida.

## SEO

O projeto inclui:

- `title` otimizado.
- `meta description`.
- `keywords`.
- `robots`.
- `canonical`.
- Open Graph.
- Twitter Card.
- JSON-LD com `HomeAndConstructionBusiness`.
- Textos alternativos nas imagens principais.

Antes de publicar em produção, ajuste o `canonical` e o campo `url` do JSON-LD para o domínio final.

## Performance

Boas práticas aplicadas:

- CSS separado por responsabilidade.
- JavaScript sem dependências externas.
- Imagens comprimidas em JPG quando apropriado.
- Vídeos com `preload="none"` e carregamento via JavaScript.
- Imagens abaixo da primeira dobra com `loading="lazy"`.
- Galeria progressiva para reduzir excesso visual e melhorar a primeira leitura.

## Principais arquivos

- `index.html`: estrutura semântica da landing page.
- `assets/styles/global.css`: reset, tokens globais, tipografia e componentes base.
- `assets/styles/index.css`: layout principal e estilos das seções.
- `assets/styles/media_querys.css`: responsividade.
- `assets/js/app.js`: menu, animações, galeria progressiva, vídeos, WhatsApp e Formspree.

## Observações para produção

- Confirmar o domínio final e atualizar:
  - `canonical`
  - `og:image`, se necessário
  - `url` no JSON-LD
- Validar o recebimento real dos leads no painel do Formspree.
- Testar o link do WhatsApp em dispositivo móvel.
- Otimizar vídeos para web caso o tráfego pago aumente.

