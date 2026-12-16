# Dashboard pastor

## Context

Persoanele din conducerea bisericii au nevoie de un panou cu informații administrative, evenimente viitoare, activitate recentă și acces vizual la secțiunile relevante. Aplicația are deja alegerea rolurilor și un flux demonstrativ pentru membri, dar nu are un flux dedicat pastorului.

## Scope

Se adaugă paginile `LogarePastor.vue` și `PastorView.vue`, accesibile din opțiunea „Echipa de conducere” de pe ecranul inițial. Autentificarea demonstrativă folosește `admin@emanuel.ro` și `1234`, fără transmiterea datelor către un server sau autentificare reală.

Pagina de autentificare urmează elementele din captură și păstrează opțiunile existente pentru afișarea parolei și „Am uitat parola”; resetarea parolei afișează un mesaj informativ, iar autentificarea Google rămâne dezactivată.

Dashboardul urmează a doua captură și folosește valorile vizibile acolo, înlocuind numele „Pastor Daniel” cu „Pop Daniel”. Textul vizibil folosește Times New Roman bold, iar stilurile sunt realizate cu Tailwind CSS.

## Behavior

- [ ] Selectarea rolului „Echipa de conducere” deschide pagina de autentificare pastor.
- [ ] Trimiterea formularului cu `admin@emanuel.ro` și `1234` deschide pagina pastorului.
- [ ] Trimiterea formularului cu alte date valide afișează o eroare și păstrează utilizatorul pe pagina de autentificare.
- [ ] Formularul permite afișarea și ascunderea parolei; apăsarea „Am uitat parola” afișează că resetarea nu este configurată, iar autentificarea Google este dezactivată.
- [ ] Antetul dashboardului afișează NewlifeChurch, meniurile Acasă, Despre noi, Program, Evenimente, Predici și Contact, căutarea și butonul „Inapoi la log-in”.
- [ ] Butonul „Inapoi la log-in” revine la ecranul inițial cu alegerea rolurilor.
- [ ] Profilul afișează numele „Pop Daniel” și rolul „Pastor”; numele „Pastor Daniel” nu apare pe pagină.
- [ ] Zona principală afișează „Bine ați venit, Pop Daniel!” și „Domnul să vă binecuvânteze în lucrarea Sa!”.
- [x] Cele patru carduri statice de statistici nu sunt afișate momentan; nu există conținut înlocuitor până când valorile dinamice vor fi disponibile.
- [ ] Secțiunea de evenimente afișează „Conferința de tineret” (25 MAI, 18:00–20:00, NewlifeChurch), „Serviciu special de Rusalii” (01 IUN, 10:00–12:00, NewlifeChurch) și „Întâlnire cu liderii” (08 IUN, 19:00–21:00, Sala de conferințe).
- [ ] Secțiunea de activitate recentă afișează „3 noi membri au fost adăugați” (acum 2 ore), „Un eveniment a fost actualizat” (acum 3 ore) și „O cerere de înscriere nouă” (ieri, 19:45).
- [x] Dashboardul afișează liste demonstrative pentru evenimentele viitoare, activitatea recentă și membri; membrii sunt reprezentați doar prin nume fictive.
- [x] Pastorul poate adăuga, edita și șterge evenimente (titlu, zi, lună, oră și locație), activități (text și timp) și membri (nume).
- [x] Modificările celor trei liste rămân salvate în același browser după părăsirea paginii pastorului și autentificarea demonstrativă din nou.
- [x] Selectarea unui element din liste oferă feedback vizual, fără navigare sau acțiuni suplimentare.
- [x] Dacă datele persistate nu pot fi citite, dashboardul afișează o eroare și nu le suprascrie în tăcere.
- [x] Dashboardul afișează departamente demonstrative configurabile.
- [x] Pastorul poate adăuga, edita și șterge departamente; modificările sunt salvate în același browser.
- [x] Pastorul poate alege orice dată; implicit este selectată data locală curentă și se afișează versetul asociat acelei date, dacă există.
- [x] Pentru fiecare dată există cel mult un verset; pastorul îl poate adăuga, edita sau șterge.
- [x] Versetele pe zile se salvează în același browser și rămân disponibile după relogare; începem fără versete demonstrative.
- [x] Pentru o dată fără verset, componenta afișează un mesaj informativ și permite adăugarea unui verset cu text și referință.
- [x] Datele vechi salvate înainte de introducerea listei departamentelor sunt încărcate, iar departamentele demonstrative sunt adăugate implicit.
- [ ] Dashboardul afișează meniurile laterale Panou principal, Membri, Cereri de înscriere, Program și programări, Evenimente, Departamente, Anunțuri, Rapoarte, Predici și resurse, Setări, Mesaje private și Deconectare, plus comenzile rapide Gestionare membri, Creare eveniment, Publicare anunț și Vezi rapoarte.
- [ ] Cu excepția butonului „Inapoi la log-in”, butoanele dashboardului pornesc ne-selectate; apăsarea unui buton îi aplică un chenar maro și mută selecția vizuală la acesta, fără navigare sau acțiuni suplimentare.
- [ ] Textul vizibil al paginilor pastorului este redat cu Times New Roman bold.
- [ ] La dimensiuni înguste, paginile rămân utilizabile fără decupare orizontală.

## Out of scope

- Autentificare reală, sesiuni, stocarea credențialelor sau transmiterea lor către un server.
- Resetarea parolei și autentificarea Google.
- Destinații pentru meniuri, statistici și comenzi rapide; căutarea rămâne nefuncțională.
- Backend, sincronizare între dispozitive, autentificare reală sau protejarea datelor din browser.
- Generarea automată a textului versetului sau preluarea acestuia dintr-o sursă online.
- Conținut dinamic, CMS sau legarea datelor de o biserică reală.
