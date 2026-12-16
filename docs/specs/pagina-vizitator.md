# Pagina Vizitator

## Context

Vizitatorii au nevoie de o pagină de prezentare accesibilă după alegerea rolului „Vizitator” în LoginView. Pagina urmează macheta furnizată și prezintă informațiile introductive ale bisericii.

## Scope

Se adaugă pagina Vizitator cu antet, mesaj de bun venit, acces la program și patru elemente de prezentare: Evenimente, Resurse, Comunitate și Locație. Textele vizibile folosesc Times New Roman bold. Numele bisericii și textele statice sunt păstrate separat de structura componentei Vue, cu valorile din machetă ca valori inițiale.

Meniurile Despre noi, Program, Evenimente și Resurse deschid dropdownuri cu opțiunile definite mai jos. Aceste opțiuni sunt butoane fără navigare. Acasă și Contact se colorează maro la selectare, fără să deschidă dropdownuri. Butonul „Vezi programul” oferă feedback vizual la hover și apăsare, fără redirecționare. Butonul din dreapta sus „Întoarcere la Log-in” duce înapoi la ecranul de bun venit cu cele trei variante.

## Behavior

- [x] Când utilizatorul apasă „Vizitator” în LoginView, aplicația îl redirecționează la pagina Vizitator.
- [x] Pagina Vizitator afișează antetul cu „NewlifeChurch”, linkurile Acasă, Despre noi, Program, Evenimente, Resurse și Contact, câmpul „Caută...” și butonul „Întoarcere la Log-in”.
- [x] Pagina afișează mesajul „Bine ai venit la NewlifeChurch!”, subtitlul „Credem. Creștem. Împreună.” și butonul „Vezi programul →”.
- [x] Pagina afișează elementele Evenimente / Fii la curent, Resurse / Ascultă mesajul, Comunitate / Creștem împreună și Locație / Ne găsești aici.
- [x] Textul vizibil din pagina Vizitator este redat cu font Times New Roman, bold.
- [x] Apăsarea Despre noi afișează un dropdown cu butoanele „Cine suntem?”, „Ce credem?” și „Echipa”.
- [x] Apăsarea Program afișează un dropdown cu butoanele „Programul săptămânii”, „Calendar activități” și „Conferințe”.
- [x] Apăsarea Evenimente afișează un dropdown cu butonul „Conferințe”.
- [x] Apăsarea Resurse afișează un dropdown cu butoanele „Resurse video”, „Resurse audio”, „Mesaje” și „Plan de citire biblică”.
- [x] Dacă un dropdown este deschis, apăsarea altui meniu îl închide pe primul și deschide meniul selectat; apăsarea din nou a meniului deschis îl închide.
- [x] Apăsarea butoanelor din dropdownuri nu navighează la altă pagină.
- [x] Apăsarea butonului „Vezi programul →” nu navighează la altă pagină.
- [x] Butonul „Vezi programul →” își schimbă vizual aspectul la hover și în timpul apăsării, fără să navigheze.
- [x] Apăsarea butonului „Întoarcere la Log-in” duce la ecranul de bun venit cu opțiunile Vizitator, Membru și Echipa de conducere.
- [x] Apăsarea Acasă sau Contact colorează textul butonului în maro, închide orice dropdown deschis și nu afișează alt chenar.
- [x] Culoarea maro pentru Acasă sau Contact rămâne până la selectarea altui buton din meniul superior.
- [x] Câmpul de căutare și cardurile nu declanșează navigare sau alte acțiuni.
- [x] Numele bisericii și textele statice pot fi schimbate în fișierul de conținut fără modificarea structurii componentei Vue.

## Out of scope

- Implementarea destinațiilor pentru subopțiunile din dropdownuri, butonul „Vezi programul”, căutare, Evenimente, Resurse, Comunitate sau Locație.
- Administrarea dinamică a conținutului prin interfață, server sau sistem CMS.
- Alte destinații pentru Acasă și Contact decât cele cerute explicit.
