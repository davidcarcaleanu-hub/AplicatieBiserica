# Testing

## Verificare generala

Inainte de a declara o modificare functionala, ruleaza:

```sh
yarn build
```

Verifica manual pagina in browser daca modificarea afecteaza UI-ul.

## Unit tests

- Testele unitare vor locui in `tests/unit/`, cu nume `<fisier>.unit.js`.
- Foloseste `node:test` si `node:assert/strict`.
- Ruleaza:

```sh
node --test "tests/unit/*.unit.js"
```

Nu folosi nume `*.test.js` sau `*.spec.js` pentru testele unitare.

## Browser tests

- Testele de browser se scriu in `tests/browser/` si folosesc Playwright.
- Câte o verificare trebuie sa corespunda unei linii `Behavior` din specificatie.
- Nu declara o schimbare functională validata daca testul pentru comportamentul cerut nu a fost rulat.
