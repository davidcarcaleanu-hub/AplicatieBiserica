# Dashboard membru

## Context

Membrii autentificati au nevoie de un panou cu informatii despre profilul lor, activitatile comunitatii si urmatoarele evenimente. In prezent, formularul de autentificare nu are un flux demonstrativ care sa deschida o pagina dedicata membrilor.

## Scope

Se adauga pagina `MembruView.vue`, accesibila dupa autentificarea demonstrativa din `LogareMembru.vue`. Autentificarea demonstrativa accepta doar datele din exemplul initial: `admin@emanuel.ro` si `1234`; datele nu sunt trimise catre un server si nu reprezinta autentificare reala.

Pagina urmeaza macheta furnizata si foloseste valorile prezentate in ea: NewlifeChurch, Andrei Popescu, informatiile de profil, meniurile, cardurile cu informatii si evenimentul viitor. Textul vizibil foloseste Times New Roman bold, iar stilurile sunt realizate cu Tailwind CSS.

## Behavior

- [ ] Trimiterea formularului cu e-mailul `admin@emanuel.ro` si parola `1234` deschide pagina membrului.
- [ ] Trimiterea formularului cu alte date valide afiseaza un mesaj de eroare si pastreaza utilizatorul pe pagina de autentificare.
- [ ] Formularul membrului pastreaza optiunea de afisare/ascundere a parolei si actiunea „Am uitat parola”; resetarea parolei afiseaza un mesaj ca functionalitatea nu este configurata.
- [ ] Pagina membrului afiseaza antetul cu NewlifeChurch, meniurile Acasa, Despre noi, Program, Evenimente, Predici si Contact, campul de cautare si butonul „Inapoi la log-in”.
- [x] La o latime desktop de 1024 px, toate cele sase butoane de navigare din antet sunt afisate pe acelasi rand.
- [ ] Pagina afiseaza profilul Andrei Popescu, rolul „Membru al bisericii”, meniurile laterale din macheta si citatul biblic cu referinta Matei 18:20.
- [ ] Zona principala afiseaza mesajul de bun venit, cele patru carduri cu informatii si sectiunea „Evenimente viitoare” cu conferinta din macheta.
- [ ] Textul vizibil al paginii membrului este redat cu Times New Roman bold.
- [ ] Apasarea butonului „Inapoi la log-in” duce la ecranul initial cu alegerea rolurilor.
- [ ] Meniurile, cautarea, cardurile si actiunile laterale, inclusiv „Deconectare”, nu navigheaza si nu executa actiuni; ofera doar aspectul vizual din macheta.
- [ ] La dimensiuni de ecran inguste, pagina ramane utilizabila, iar continutul nu este decupat pe orizontala.
- [x] Butoanele dashboardului sunt ne-selectate initial; clickul aplica un chenar maro si un fundal bej-maro, iar selectia se muta la ultimul buton apasat.
- [x] „Vezi toate evenimentele” selecteaza doar vizual butonul si nu navigheaza sau executa alta actiune.

## Out of scope

- Autentificare reala, sesiuni, stocarea credentialelor sau transmiterea lor catre un server.
- Resetarea parolei, autentificare Google si alte fluxuri de recuperare a contului.
- Navigarea catre paginile din meniuri sau implementarea cautarii.
- Editarea datelor profilului, gestionarea evenimentelor, grupurilor, resurselor ori setarilor.
- Inlocuirea valorilor din macheta cu date dinamice, CMS sau continut specific unei biserici reale.
