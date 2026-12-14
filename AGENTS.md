# Aplicatia bisericii

## Rezumat

Aplicatia este un site web pentru o biserica neoprotestanta. Este conceputa pentru a permite vizitatorilor, membrilor si persoanelor din conducerea bisericii sa acceseze informatii despre comunitate, activitati, administrație si viata bisericii.

Aplicatia poate fi configurata pentru o biserica oarecare si nu este construita pentru o singura confesiune concreta. Informatiile despre confesiune trebuie sa poata fi inlocuite sau adaptate fara sa se schimbe structura generala a aplicatiei.

## Public

- Vizitatori: persoane interesate de biserica, evenimentele si serviciile oferite.
- Membri: persoane care participa la activitatile comunitatii si au nevoie de informatii actualizate.
- Conducerea bisericii: persoane responsabile de membrii, programe si aspecte administrative.

## Continut si functionalitati

- Informatii generale despre biserica, istoric, viziune, valori si coordonate de contact.
- Informatii despre confesiune, prezentate ca continut configurabil pentru biserici diferite.
- Programe si activitati: conferinte, orarul slujbelor, intalnirile saptamanale si alte evenimente.
- Predici si alte materiale informative sau spirituale.
- Pagini dedicate membrilor conducerii bisericii, cu informatii despre membrii echipei administrative.
- Informatii administrative destinate persoanelor autorizate din conducerea bisericii.

## Non-standard

- Aplicatia foloseste Vue 3 si Vite.
- Nu este necesara o etapa suplimentara de configurare pentru editarea continutului static de baza.
- Dependentele sunt gestionate prin Yarn.

## Structura

- Repository root: fisierele de configurare si punctele de intrare ale aplicatiei.
- `src/`: componentele, stilurile si codul principal Vue.
- `public/`: resursele statice expuse direct de aplicatie.
- `docs/`: documentatie, specificatii si resursele de proiect.
- `docs/mockups/`: machetele si schitele interfetei aplicatiei.

## Where to look

- `docs/state.md`: first, in every session
- `docs/hard-rules.md`: before you change any file
- `docs/dev-environment.md`: how to start the project
- `docs/testing.md`: before you say something works
- `docs/conventions.md`: before you write code or commit
- `docs/workflow.md`: before you open a pull request or release
- `docs/decisions.md`: before you reopen a decision
- `docs/specs/`: the spec, before you build anything
- `docs/ai-log.md`: the human's own AI log; read it, never edit it
- `.agents/skills/`: procedures, one folder each; read the description at the top of each `SKILL.md` and follow the one that matches the task
- `bin/`: repository configuration check

## Pornirea proiectului

Instalează dependentele și pornește serverul de dezvoltare:

```sh
yarn
yarn dev
```

Pentru verificarea unei versiuni de productie:

```sh
yarn build
```
