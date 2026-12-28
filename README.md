# Entre Mares

Uma experiência musical interativa dedicada a Rebeca Teles: um álbum de 43 canções tocado numa
vitrola antiga, sobre uma escrivaninha à luz de lâmpadas de filamento. Quando a agulha desce, o disco
vira um pequeno oceano. Cada canção tem a sua própria animação, a letra sincronizada e passagens
bíblicas na televisão ao lado.

Publicado em **https://kelvin-marques-cyber.github.io/Song-Rebeca/** e instalável como aplicativo (PWA),
que também funciona sem internet depois que as músicas são guardadas (Ajustes → ouvir sem internet).

## Como rodar

```sh
bun install
bunx vite            # http://localhost:5173/Song-Rebeca/
bun run build        # gera dist/ (base /Song-Rebeca/; outra base: BASE=/ bun run build)
```

Three.js (WebGL2, com alternativa em Canvas 2D sem WebGL), TypeScript, Vite e vite-plugin-pwa.
Os dados de `public/data` (letras com tempo, passagens e a composição de cada faixa) são gerados por
um pipeline separado, fora deste repositório.

## Créditos e direitos

- Músicas e letras: de seus autores, todos os direitos reservados. Não fazem parte da licença do código.
- Texto bíblico: Almeida 1911 (domínio público), com a ortografia atualizada.
- Fontes: Cormorant Garamond e VT323 (SIL Open Font License).
- Código: Apache License 2.0 (veja `LICENSE`).
