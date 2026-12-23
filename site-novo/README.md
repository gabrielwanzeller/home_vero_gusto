# Vero Gusto: site novo

Versão reformulada do site, em uma pasta independente. O site atual continua na
raiz do repositório e não depende de nada que está aqui.

## Rodar no computador

```bash
cd site-novo
npm install
npm run dev
```

Depois, abra http://localhost:3000.

## Publicar na Vercel

Crie um projeto novo a partir deste repositório e defina **Root Directory**
como `site-novo`. O projeto do site atual não precisa ser alterado.

## O que mudou

- Topo com o botão de orçamento visível sem rolar e vídeo de 11 MB (antes, 36 MB)
- Páginas para anúncios: `/rodizio-de-pizza-em-casa`, `/pizza-para-aniversario`
  e `/pizza-para-eventos-corporativos`
- Política de privacidade em `/politica-de-privacidade`
- Vídeos e mapa carregados só quando o visitante clica
- Contraste, leitores de tela e dados estruturados para o Google
