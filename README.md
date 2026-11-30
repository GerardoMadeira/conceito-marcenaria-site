# Conceito Marcenaria

Site institucional estático em HTML, CSS compilado com Tailwind CLI e JavaScript puro.

## Desenvolvimento

Requer Node.js 18 ou superior.

```sh
npm install
npm run dev
```

Abra `index.html` em um servidor local estático. Para gerar o CSS otimizado de publicação:

```sh
npm run build
```

O resultado é servido a partir da raiz do projeto. O comando de build grava o CSS compilado em `assets/css/styles.css`.

## Publicação no GitHub Pages

O workflow em `.github/workflows/pages.yml` publica o site automaticamente quando há push para `main`. No GitHub, configure o repositório em **Settings → Pages → Build and deployment → Source: GitHub Actions**. A URL pública aparece no ambiente `github-pages` após a primeira execução bem-sucedida.

## Antes de publicar

- Em `assets/js/main.js`, preencha `SITE_CONFIG.whatsappNumber` com o telefone da empresa, incluindo código do país e DDD, apenas dígitos.
- Substitua as fotografias ilustrativas por imagens reais autorizadas e revise os textos alternativos e metadados.
- Ajuste o conteúdo institucional à apresentação aprovada pela empresa. Não há endereço, telefone ou histórico comercial preenchido porque esses dados não foram fornecidos.

As imagens remotas atuais são referências visuais provisórias e dependem de conexão com a internet. As fontes tipográficas também são carregadas do Google Fonts.
