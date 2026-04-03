# ABCD2 Calculator

## Objetivo

Estratificar risco precoce de AVC apos AIT com o score ABCD2.

## Pontuação

- idade >= 60 anos = 1
- PAS >= 140 ou PAD >= 90 = 1
- fraqueza unilateral = 2
- alteracao de fala sem fraqueza = 1
- duracao >= 60 min = 2
- duracao 10-59 min = 1
- diabetes = 1

## Referencias

- Validation and refinement of scores to predict very early stroke risk after TIA
- AHA scientific statement on TIA diagnosis and workup

## Rodar localmente

```bash
npm install
npm run dev
```

## Testes

```bash
npm run test
```

## Build

```bash
npm run build
```

## Deploy

```bash
vercel deploy
```

## Aviso legal

Ferramenta de apoio a decisao. Nao substitui julgamento clinico. Nao use o ABCD2 para atrasar investigacao etiologica urgente.
