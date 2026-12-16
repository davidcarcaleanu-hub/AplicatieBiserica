# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: pastor-dashboard.spec.js >> profilul arată Pop Daniel și nu Pastor Daniel
- Location: tests/browser/pastor-dashboard.spec.js:74:1

# Error details

```
Error: expect(locator).toBeVisible() failed

Locator: getByRole('heading', { name: 'Pop Daniel' })
Expected: visible
Error: strict mode violation: getByRole('heading', { name: 'Pop Daniel' }) resolved to 2 elements:
    1) <h2 class="m-0 text-[15px]">Pop Daniel</h2> aka getByRole('heading', { name: 'Pop Daniel', exact: true })
    2) <h1 class="relative m-0 max-w-3xl text-[clamp(27px,4vw,39px)] leading-[1.05]">Bine ați venit, Pop Daniel!</h1> aka getByRole('heading', { name: 'Bine ați venit, Pop Daniel!' })

Call log:
  - Expect "toBeVisible" getByRole('heading', { name: 'Pop Daniel' }) with timeout 5000ms
  - waiting for getByRole('heading', { name: 'Pop Daniel' })

```

# Page snapshot

```yaml
- generic [active] [ref=e1]:
  - main [ref=e3]:
    - main [ref=e4]:
      - generic [ref=e5]:
        - generic [ref=e6]:
          - generic "NewlifeChurch" [ref=e7]:
            - generic [aria-hidden] [ref=e8]: ✝
          - navigation "Navigare principală" [ref=e10]:
            - button "Acasă" [ref=e11] [cursor=pointer]
            - button "Despre noi" [ref=e12] [cursor=pointer]
            - button "Program" [ref=e13] [cursor=pointer]
            - button "Evenimente" [ref=e14] [cursor=pointer]
            - button "Predici" [ref=e15] [cursor=pointer]
            - button "Contact" [ref=e16] [cursor=pointer]
          - generic [ref=e17]:
            - generic [ref=e18]:
              - generic [ref=e19]: Caută
              - generic [aria-hidden] [ref=e20]: 
              - searchbox "Caută" [ref=e21]
            - button "Inapoi la log-in" [ref=e22] [cursor=pointer]:
              - generic [aria-hidden] [ref=e23]: 
              - text: Inapoi la log-in
        - generic [ref=e24]:
          - complementary "Meniu pastor" [ref=e25]:
            - generic [ref=e26]:
              - generic [ref=e28]: 
              - heading "Pop Daniel" [level=2] [ref=e29]
              - paragraph [ref=e30]: Pastor
            - navigation "Navigare pastor" [ref=e31]:
              - button "Panou principal" [ref=e32] [cursor=pointer]:
                - generic [aria-hidden] [ref=e33]: 
              - button "Membri" [ref=e35] [cursor=pointer]:
                - generic [aria-hidden] [ref=e36]: 
              - button "Cereri de înscriere" [ref=e38] [cursor=pointer]:
                - generic [aria-hidden] [ref=e39]: 
              - button "Program și programări" [ref=e41] [cursor=pointer]:
                - generic [aria-hidden] [ref=e42]: 
              - button "Evenimente" [ref=e44] [cursor=pointer]:
                - generic [aria-hidden] [ref=e45]: 
              - button "Departamente" [ref=e47] [cursor=pointer]:
                - generic [aria-hidden] [ref=e48]: 
              - button "Anunțuri" [ref=e50] [cursor=pointer]:
                - generic [aria-hidden] [ref=e51]: 
              - button "Rapoarte" [ref=e53] [cursor=pointer]:
                - generic [aria-hidden] [ref=e54]: 
              - button "Predici și resurse" [ref=e56] [cursor=pointer]:
                - generic [aria-hidden] [ref=e57]: 
              - button "Setări" [ref=e59] [cursor=pointer]:
                - generic [aria-hidden] [ref=e60]: 
              - button "Mesaje private" [ref=e62] [cursor=pointer]:
                - generic [aria-hidden] [ref=e63]: 
              - button "Deconectare" [ref=e65] [cursor=pointer]:
                - generic [aria-hidden] [ref=e66]: 
          - region "Panou pastor" [ref=e68]:
            - generic [ref=e69]:
              - heading "Bine ați venit, Pop Daniel!" [level=1] [ref=e70]
              - paragraph [ref=e71]: Domnul să vă binecuvânteze în lucrarea Sa!
            - region "Statistici pastorale" [ref=e73]:
              - article [ref=e74]:
                - generic [ref=e75]:
                  - generic [aria-hidden] [ref=e76]: 
                  - strong [ref=e77]: "124"
                - paragraph [ref=e78]: Membri activi
              - article [ref=e79]:
                - generic [ref=e80]:
                  - generic [aria-hidden] [ref=e81]: 
                  - strong [ref=e82]: "3"
                - paragraph [ref=e83]: Evenimente viitoare
              - article [ref=e84]:
                - generic [ref=e85]:
                  - generic [aria-hidden] [ref=e86]: 
                  - strong [ref=e87]: "2"
                - paragraph [ref=e88]: Cereri noi de înscriere
              - article [ref=e89]:
                - generic [ref=e90]:
                  - generic [aria-hidden] [ref=e91]: 
                  - strong [ref=e92]: "12"
                - paragraph [ref=e93]: Predici disponibile
            - generic [ref=e94]:
              - region "Următoarele evenimente" [ref=e95]:
                - heading "Următoarele evenimente" [level=2] [ref=e96]
                - generic [ref=e97]:
                  - article [ref=e98]:
                    - generic [ref=e99]:
                      - generic [ref=e100]: "25"
                      - generic [ref=e101]: MAI
                    - generic [ref=e102]:
                      - heading "Conferința de tineret" [level=3] [ref=e103]
                      - generic [ref=e104]:
                        - generic [ref=e105]:
                          - generic [aria-hidden] [ref=e106]: 
                          - text: 18:00 – 20:00
                        - generic [ref=e107]:
                          - generic [aria-hidden] [ref=e108]: 
                          - text: NewlifeChurch
                  - article [ref=e109]:
                    - generic [ref=e110]:
                      - generic [ref=e111]: "01"
                      - generic [ref=e112]: IUN
                    - generic [ref=e113]:
                      - heading "Serviciu special de Rusalii" [level=3] [ref=e114]
                      - generic [ref=e115]:
                        - generic [ref=e116]:
                          - generic [aria-hidden] [ref=e117]: 
                          - text: 10:00 – 12:00
                        - generic [ref=e118]:
                          - generic [aria-hidden] [ref=e119]: 
                          - text: NewlifeChurch
                  - article [ref=e120]:
                    - generic [ref=e121]:
                      - generic [ref=e122]: "08"
                      - generic [ref=e123]: IUN
                    - generic [ref=e124]:
                      - heading "Întâlnire cu liderii" [level=3] [ref=e125]
                      - generic [ref=e126]:
                        - generic [ref=e127]:
                          - generic [aria-hidden] [ref=e128]: 
                          - text: 19:00 – 21:00
                        - generic [ref=e129]:
                          - generic [aria-hidden] [ref=e130]: 
                          - text: Sala de conferințe
              - region "Activitate recentă" [ref=e131]:
                - generic [ref=e132]:
                  - heading "Activitate recentă" [level=2] [ref=e133]
                  - button "Vezi toate →" [ref=e134] [cursor=pointer]
                - list [ref=e135]:
                  - listitem [ref=e136]:
                    - generic [ref=e137]:
                      - generic [aria-hidden] [ref=e138]: 
                      - generic [ref=e139]: 3 noi membri au fost adăugați
                    - generic [ref=e140]: acum 2 ore
                  - listitem [ref=e141]:
                    - generic [ref=e142]:
                      - generic [aria-hidden] [ref=e143]: 
                      - generic [ref=e144]: Un eveniment a fost actualizat
                    - generic [ref=e145]: acum 3 ore
                  - listitem [ref=e146]:
                    - generic [ref=e147]:
                      - generic [aria-hidden] [ref=e148]: 
                      - generic [ref=e149]: O cerere de înscriere nouă
                    - generic [ref=e150]: ieri, 19:45
                - generic [ref=e151]:
                  - button "Gestionare membri" [ref=e152] [cursor=pointer]:
                    - generic [aria-hidden] [ref=e153]: 
                    - text: Gestionare membri
                  - button "Creare eveniment" [ref=e154] [cursor=pointer]:
                    - generic [aria-hidden] [ref=e155]: 
                    - text: Creare eveniment
                  - button "Publicare anunț" [ref=e156] [cursor=pointer]:
                    - generic [aria-hidden] [ref=e157]: 
                    - text: Publicare anunț
                  - button "Vezi rapoarte" [ref=e158] [cursor=pointer]:
                    - generic [aria-hidden] [ref=e159]: 
                    - text: Vezi rapoarte
  - generic [ref=e160]:
    - generic "Toggle devtools panel" [ref=e161] [cursor=pointer]
    - generic "Toggle Component Inspector" [ref=e167] [cursor=pointer]
```

# Test source

```ts
  1   | import { expect, test } from "@playwright/test"
  2   | 
  3   | async function openPastorDashboard(page) {
  4   |     await page.goto("/#/")
  5   |     await page.getByRole("button", { name: "Echipa de conducere" }).click()
  6   |     await page.getByLabel("E-mail").fill("admin@emanuel.ro")
  7   |     await page.getByLabel("Parolă").fill("1234")
  8   |     await page.getByRole("button", { name: "Autentificare" }).click()
  9   |     await expect(page.getByRole("heading", { name: "Bine ați venit, Pop Daniel!" })).toBeVisible()
  10  | }
  11  | 
  12  | test("selectarea echipei de conducere deschide logarea pastorului", async ({ page }) => {
  13  |     await page.goto("/#/")
  14  |     await page.getByRole("button", { name: "Echipa de conducere" }).click()
  15  | 
  16  |     await expect(page).toHaveURL(/#\/pastor-login$/)
  17  |     await expect(page.getByRole("heading", { name: "Autentificare conducere" })).toBeVisible()
  18  | })
  19  | 
  20  | test("datele demonstrative corecte deschid pagina pastorului", async ({ page }) => {
  21  |     await page.goto("/#/pastor-login")
  22  |     await page.getByLabel("E-mail").fill("admin@emanuel.ro")
  23  |     await page.getByLabel("Parolă").fill("1234")
  24  |     await page.getByRole("button", { name: "Autentificare" }).click()
  25  | 
  26  |     await expect(page).toHaveURL(/#\/pastor$/)
  27  |     await expect(page.getByRole("heading", { name: "Bine ați venit, Pop Daniel!" })).toBeVisible()
  28  | })
  29  | 
  30  | test("datele incorecte afișează eroare și păstrează formularul", async ({ page }) => {
  31  |     await page.goto("/#/pastor-login")
  32  |     await page.getByLabel("E-mail").fill("alt-pastor@example.com")
  33  |     await page.getByLabel("Parolă").fill("gresit")
  34  |     await page.getByRole("button", { name: "Autentificare" }).click()
  35  | 
  36  |     await expect(page).toHaveURL(/#\/pastor-login$/)
  37  |     await expect(page.getByRole("alert")).toHaveText("E-mail sau parolă incorecte.")
  38  | })
  39  | 
  40  | test("formularul afișează parola și oferă doar mesajul pentru resetare", async ({ page }) => {
  41  |     await page.goto("/#/pastor-login")
  42  |     const password = page.getByLabel("Parolă")
  43  | 
  44  |     await expect(password).toHaveAttribute("type", "password")
  45  |     await page.getByRole("button", { name: "Afișează parola" }).click()
  46  |     await expect(password).toHaveAttribute("type", "text")
  47  |     await page.getByRole("button", { name: "Ascunde parola" }).click()
  48  |     await expect(password).toHaveAttribute("type", "password")
  49  |     await page.getByRole("button", { name: "Am uitat parola" }).click()
  50  |     await expect(page.getByRole("status")).toHaveText("Resetarea parolei nu este configurată încă.")
  51  |     await expect(page.getByRole("button", { name: "Continuă cu Google" })).toBeDisabled()
  52  | })
  53  | 
  54  | test("antetul afișează navigarea, căutarea și întoarcerea la log-in", async ({ page }) => {
  55  |     await openPastorDashboard(page)
  56  | 
  57  |     const navigation = page.getByRole("navigation", { name: "Navigare principală" })
  58  |     for (const label of ["Acasă", "Despre noi", "Program", "Evenimente", "Predici", "Contact"]) {
  59  |         await expect(navigation.getByRole("button", { name: label, exact: true })).toBeVisible()
  60  |     }
  61  |     await expect(page.getByRole("searchbox", { name: "Caută" })).toBeVisible()
  62  |     await expect(page.getByRole("button", { name: "Inapoi la log-in" })).toBeVisible()
  63  | })
  64  | 
  65  | test("butonul Inapoi la log-in revine la alegerea rolurilor", async ({ page }) => {
  66  |     await openPastorDashboard(page)
  67  |     await page.getByRole("button", { name: "Inapoi la log-in" }).click()
  68  | 
  69  |     await expect(page).toHaveURL(/#\/$/)
  70  |     await expect(page.getByRole("heading", { name: "Bine ai venit!" })).toBeVisible()
  71  |     await expect(page.getByRole("button", { name: "Echipa de conducere" })).toBeVisible()
  72  | })
  73  | 
  74  | test("profilul arată Pop Daniel și nu Pastor Daniel", async ({ page }) => {
  75  |     await openPastorDashboard(page)
  76  | 
> 77  |     await expect(page.getByRole("heading", { name: "Pop Daniel" })).toBeVisible()
      |                                                                     ^ Error: expect(locator).toBeVisible() failed
  78  |     await expect(page.getByText("Pastor", { exact: true })).toBeVisible()
  79  |     await expect(page.getByText("Pastor Daniel", { exact: true })).toHaveCount(0)
  80  | })
  81  | 
  82  | test("zona principală afișează mesajul și urarea pastorului", async ({ page }) => {
  83  |     await openPastorDashboard(page)
  84  | 
  85  |     await expect(page.getByRole("heading", { name: "Bine ați venit, Pop Daniel!" })).toBeVisible()
  86  |     await expect(page.getByText("Domnul să vă binecuvânteze în lucrarea Sa!")).toBeVisible()
  87  | })
  88  | 
  89  | test("cardurile afișează toate cele patru statistici pastorale", async ({ page }) => {
  90  |     await openPastorDashboard(page)
  91  | 
  92  |     for (const label of [
  93  |         "124",
  94  |         "Membri activi",
  95  |         "3",
  96  |         "Evenimente viitoare",
  97  |         "2",
  98  |         "Cereri noi de înscriere",
  99  |         "12",
  100 |         "Predici disponibile",
  101 |     ]) {
  102 |         await expect(page.getByText(label, { exact: true }).first()).toBeVisible()
  103 |     }
  104 | })
  105 | 
  106 | test("lista de evenimente afișează titlurile, datele, orele și locațiile", async ({ page }) => {
  107 |     await openPastorDashboard(page)
  108 | 
  109 |     for (const label of [
  110 |         "Conferința de tineret",
  111 |         "25",
  112 |         "MAI",
  113 |         "18:00 – 20:00",
  114 |         "Serviciu special de Rusalii",
  115 |         "01",
  116 |         "IUN",
  117 |         "10:00 – 12:00",
  118 |         "Întâlnire cu liderii",
  119 |         "08",
  120 |         "19:00 – 21:00",
  121 |         "Sala de conferințe",
  122 |     ]) {
  123 |         await expect(page.getByText(label, { exact: false }).first()).toBeVisible()
  124 |     }
  125 |     await expect(page.getByText("NewlifeChurch", { exact: true }).first()).toBeVisible()
  126 | })
  127 | 
  128 | test("activitatea recentă afișează toate actualizările și momentele", async ({ page }) => {
  129 |     await openPastorDashboard(page)
  130 | 
  131 |     for (const label of [
  132 |         "3 noi membri au fost adăugați",
  133 |         "acum 2 ore",
  134 |         "Un eveniment a fost actualizat",
  135 |         "acum 3 ore",
  136 |         "O cerere de înscriere nouă",
  137 |         "ieri, 19:45",
  138 |     ]) {
  139 |         await expect(page.getByText(label, { exact: false }).first()).toBeVisible()
  140 |     }
  141 | })
  142 | 
  143 | test("meniul lateral și comenzile rapide afișează toate opțiunile din captură", async ({ page }) => {
  144 |     await openPastorDashboard(page)
  145 | 
  146 |     const navigation = page.getByRole("navigation", { name: "Navigare pastor" })
  147 |     for (const label of [
  148 |         "Panou principal",
  149 |         "Membri",
  150 |         "Cereri de înscriere",
  151 |         "Program și programări",
  152 |         "Evenimente",
  153 |         "Departamente",
  154 |         "Anunțuri",
  155 |         "Rapoarte",
  156 |         "Predici și resurse",
  157 |         "Setări",
  158 |         "Mesaje private",
  159 |         "Deconectare",
  160 |     ]) {
  161 |         await expect(navigation.getByRole("button", { name: label, exact: true })).toBeVisible()
  162 |     }
  163 |     for (const label of [
  164 |         "Gestionare membri",
  165 |         "Creare eveniment",
  166 |         "Publicare anunț",
  167 |         "Vezi rapoarte",
  168 |     ]) {
  169 |         await expect(page.getByRole("button", { name: label })).toBeVisible()
  170 |     }
  171 | })
  172 | 
  173 | test("butoanele dashboardului se selectează vizual fără navigare", async ({ page }) => {
  174 |     await openPastorDashboard(page)
  175 |     const dashboardUrl = page.url()
  176 |     const mainPanel = page.getByRole("button", { name: "Panou principal" })
  177 |     const members = page.getByRole("button", { name: "Membri", exact: true })
```