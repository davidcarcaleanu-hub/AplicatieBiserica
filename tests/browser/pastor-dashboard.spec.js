import { expect, test } from "@playwright/test"

async function openPastorDashboard(page) {
    await page.goto("/#/")
    await page.getByRole("button", { name: "Echipa de conducere" }).click()
    await page.getByLabel("E-mail").fill("admin@emanuel.ro")
    await page.getByLabel("Parolă").fill("1234")
    await page.getByRole("button", { name: "Autentificare" }).click()
    await expect(page.getByRole("heading", { name: "Bine ați venit, Pop Daniel!" })).toBeVisible()
}

test("selectarea echipei de conducere deschide logarea pastorului", async ({ page }) => {
    await page.goto("/#/")
    await page.getByRole("button", { name: "Echipa de conducere" }).click()

    await expect(page).toHaveURL(/#\/pastor-login$/)
    await expect(page.getByRole("heading", { name: "Autentificare conducere" })).toBeVisible()
})

test("datele demonstrative corecte deschid pagina pastorului", async ({ page }) => {
    await page.goto("/#/pastor-login")
    await page.getByLabel("E-mail").fill("admin@emanuel.ro")
    await page.getByLabel("Parolă").fill("1234")
    await page.getByRole("button", { name: "Autentificare" }).click()

    await expect(page).toHaveURL(/#\/pastor$/)
    await expect(page.getByRole("heading", { name: "Bine ați venit, Pop Daniel!" })).toBeVisible()
})

test("datele incorecte afișează eroare și păstrează formularul", async ({ page }) => {
    await page.goto("/#/pastor-login")
    await page.getByLabel("E-mail").fill("alt-pastor@example.com")
    await page.getByLabel("Parolă").fill("gresit")
    await page.getByRole("button", { name: "Autentificare" }).click()

    await expect(page).toHaveURL(/#\/pastor-login$/)
    await expect(page.getByRole("alert")).toHaveText("E-mail sau parolă incorecte.")
})

test("formularul afișează parola și oferă doar mesajul pentru resetare", async ({ page }) => {
    await page.goto("/#/pastor-login")
    const password = page.getByLabel("Parolă")

    await expect(password).toHaveAttribute("type", "password")
    await page.getByRole("button", { name: "Afișează parola" }).click()
    await expect(password).toHaveAttribute("type", "text")
    await page.getByRole("button", { name: "Ascunde parola" }).click()
    await expect(password).toHaveAttribute("type", "password")
    await page.getByRole("button", { name: "Am uitat parola" }).click()
    await expect(page.getByRole("status")).toHaveText("Resetarea parolei nu este configurată încă.")
    await expect(page.getByRole("button", { name: "Continuă cu Google" })).toBeDisabled()
})

test("antetul afișează navigarea, căutarea și întoarcerea la log-in", async ({ page }) => {
    await openPastorDashboard(page)

    const navigation = page.getByRole("navigation", { name: "Navigare principală" })
    for (const label of ["Acasă", "Despre noi", "Program", "Evenimente", "Predici", "Contact"]) {
        await expect(navigation.getByRole("button", { name: label, exact: true })).toBeVisible()
    }
    await expect(page.getByRole("searchbox", { name: "Caută" })).toBeVisible()
    await expect(page.getByRole("button", { name: "Inapoi la log-in" })).toBeVisible()
})

test("butonul Inapoi la log-in revine la alegerea rolurilor", async ({ page }) => {
    await openPastorDashboard(page)
    await page.getByRole("button", { name: "Inapoi la log-in" }).click()

    await expect(page).toHaveURL(/#\/$/)
    await expect(page.getByRole("heading", { name: "Bine ai venit!" })).toBeVisible()
    await expect(page.getByRole("button", { name: "Echipa de conducere" })).toBeVisible()
})

test("profilul arată Pop Daniel și nu Pastor Daniel", async ({ page }) => {
    await openPastorDashboard(page)

    await expect(page.getByRole("heading", { name: "Pop Daniel", exact: true })).toBeVisible()
    await expect(page.getByText("Pastor", { exact: true })).toBeVisible()
    await expect(page.getByText("Pastor Daniel", { exact: true })).toHaveCount(0)
})

test("zona principală afișează mesajul și urarea pastorului", async ({ page }) => {
    await openPastorDashboard(page)

    await expect(page.getByRole("heading", { name: "Bine ați venit, Pop Daniel!" })).toBeVisible()
    await expect(page.getByText("Domnul să vă binecuvânteze în lucrarea Sa!")).toBeVisible()
})

test("dashboardul nu afișează cardurile statice de statistici", async ({ page }) => {
    await openPastorDashboard(page)

    await expect(page.getByRole("region", { name: "Statistici pastorale" })).toHaveCount(0)
})

test("lista de evenimente afișează titlurile, datele, orele și locațiile", async ({ page }) => {
    await openPastorDashboard(page)

    for (const label of [
        "Conferința de tineret",
        "25",
        "MAI",
        "18:00 – 20:00",
        "Serviciu special de Rusalii",
        "01",
        "IUN",
        "10:00 – 12:00",
        "Întâlnire cu liderii",
        "08",
        "19:00 – 21:00",
        "Sala de conferințe",
    ]) {
        await expect(page.getByText(label, { exact: false }).first()).toBeVisible()
    }
    await expect(page.getByText("NewlifeChurch", { exact: true }).first()).toBeVisible()
})

test("activitatea recentă afișează toate actualizările și momentele", async ({ page }) => {
    await openPastorDashboard(page)

    for (const label of [
        "3 noi membri au fost adăugați",
        "acum 2 ore",
        "Un eveniment a fost actualizat",
        "acum 3 ore",
        "O cerere de înscriere nouă",
        "ieri, 19:45",
    ]) {
        await expect(page.getByText(label, { exact: false }).first()).toBeVisible()
    }
})

test("listele pastorului permit modificări și le păstrează după relogare", async ({ page }) => {
    await openPastorDashboard(page)

    const events = page.getByRole("region", { name: "Următoarele evenimente" })
    const firstEvent = events.getByRole("button", { name: "Conferința de tineret", exact: true })
    await firstEvent.click()
    await expect(firstEvent).toHaveAttribute("aria-pressed", "true")
    await events.getByRole("button", { name: "Adaugă eveniment" }).click()
    await events.getByLabel("Titlu eveniment").fill("Eveniment demonstrativ")
    await events.getByLabel("Zi").fill("15")
    await events.getByLabel("Lună").fill("IUL")
    await events.getByLabel("Oră").fill("17:00 – 18:00")
    await events.getByLabel("Locație").fill("Sala principală")
    await events.getByRole("button", { name: "Salvează evenimentul" }).click()
    await events.getByRole("button", { name: "Editează Conferința de tineret" }).click()
    await events.getByLabel("Titlu eveniment").fill("Conferința actualizată")
    await events.getByRole("button", { name: "Salvează evenimentul" }).click()
    await events.getByRole("button", { name: "Șterge Întâlnire cu liderii" }).click()

    const activities = page.getByRole("region", { name: "Activitate recentă" })
    await activities.getByRole("button", { name: "Adaugă activitate" }).click()
    await activities.getByRole("textbox", { name: "Activitate" }).fill("Activitate demonstrativă")
    await activities.getByRole("textbox", { name: "Timp" }).fill("acum")
    await activities.getByRole("button", { name: "Salvează activitatea" }).click()
    await activities.getByRole("button", { name: "Editează", exact: true }).first().click()
    await activities.getByRole("textbox", { name: "Activitate" }).fill("Membri actualizați")
    await activities.getByRole("button", { name: "Salvează activitatea" }).click()
    await activities
        .getByRole("button", { name: "Șterge activitatea O cerere de înscriere nouă" })
        .click()

    const members = page.getByRole("region", { name: "Lista membrilor" })
    await members.getByRole("button", { name: "Adaugă membru" }).click()
    await members.getByLabel("Nume membru").fill("Ioana Demonstrativă")
    await members.getByRole("button", { name: "Salvează membrul" }).click()
    await members.getByRole("button", { name: "Editează Ana Ionescu" }).click()
    await members.getByLabel("Nume membru").fill("Ana Actualizată")
    await members.getByRole("button", { name: "Salvează membrul" }).click()
    await members.getByRole("button", { name: "Șterge Elena Dumitru" }).click()

    const departments = page.getByRole("region", { name: "Departamente" })
    await departments.getByRole("button", { name: "Adaugă departament" }).click()
    await departments.getByLabel("Nume departament").fill("Misiune")
    await departments.getByRole("button", { name: "Salvează departamentul" }).click()
    await departments.getByRole("button", { name: "Editează departamentul Închinare" }).click()
    await departments.getByLabel("Nume departament").fill("Multimedia")
    await departments.getByRole("button", { name: "Salvează departamentul" }).click()
    await departments.getByRole("button", { name: "Șterge departamentul Copii" }).click()

    await page.getByRole("button", { name: "Inapoi la log-in" }).click()
    await page.getByRole("button", { name: "Echipa de conducere" }).click()
    await page.getByLabel("E-mail").fill("admin@emanuel.ro")
    await page.getByLabel("Parolă").fill("1234")
    await page.getByRole("button", { name: "Autentificare" }).click()

    await expect(page.getByRole("button", { name: "Eveniment demonstrativ", exact: true })).toBeVisible()
    await expect(page.getByRole("button", { name: "Conferința actualizată", exact: true })).toBeVisible()
    await expect(page.getByText("Întâlnire cu liderii")).toHaveCount(0)
    await expect(page.getByRole("button", { name: "Activitate demonstrativă", exact: true })).toBeVisible()
    await expect(page.getByRole("button", { name: "Membri actualizați", exact: true })).toBeVisible()
    await expect(page.getByText("O cerere de înscriere nouă")).toHaveCount(0)
    await expect(page.getByText("Ioana Demonstrativă")).toBeVisible()
    await expect(page.getByText("Ana Actualizată")).toBeVisible()
    await expect(page.getByText("Elena Dumitru")).toHaveCount(0)
    await expect(page.getByText("Misiune", { exact: true })).toBeVisible()
    await expect(page.getByText("Multimedia", { exact: true })).toBeVisible()
    await expect(page.getByText("Copii", { exact: true })).toHaveCount(0)
})

test("versetele se pot administra pe zile și persistă după relogare", async ({ page }) => {
    await openPastorDashboard(page)

    const verse = page.getByRole("region", { name: "Versetul zilei" })
    const dateInput = verse.getByLabel("Data versetului")
    const localDate = await page.evaluate(() => {
        const today = new Date()
        const month = String(today.getMonth() + 1).padStart(2, "0")
        const day = String(today.getDate()).padStart(2, "0")
        return `${today.getFullYear()}-${month}-${day}`
    })
    await expect(dateInput).toHaveValue(localDate)
    await expect(verse.getByText("Nu există încă un verset pentru această zi.")).toBeVisible()

    await dateInput.fill("2027-01-02")
    await verse.getByRole("button", { name: "Adaugă versetul pentru această zi" }).click()
    await verse.getByLabel("Text verset").fill("Un verset pentru ziua aleasă.")
    await verse.getByLabel("Referință").fill("Matei 5:9")
    await verse.getByRole("button", { name: "Salvează versetul" }).click()
    await expect(verse.getByText("Un verset pentru ziua aleasă.")).toBeVisible()
    await verse.getByRole("button", { name: "Editează versetul" }).click()
    await verse.getByLabel("Text verset").fill("Versetul a fost actualizat.")
    await verse.getByLabel("Referință").fill("Matei 5:10")
    await verse.getByRole("button", { name: "Salvează versetul" }).click()

    await dateInput.fill("2027-01-03")
    await expect(verse.getByText("Nu există încă un verset pentru această zi.")).toBeVisible()
    await verse.getByRole("button", { name: "Adaugă versetul pentru această zi" }).click()
    await verse.getByLabel("Text verset").fill("Verset temporar.")
    await verse.getByLabel("Referință").fill("Psalmul 1:1")
    await verse.getByRole("button", { name: "Salvează versetul" }).click()
    await verse.getByRole("button", { name: "Șterge versetul" }).click()
    await expect(verse.getByText("Nu există încă un verset pentru această zi.")).toBeVisible()

    await page.getByRole("button", { name: "Inapoi la log-in" }).click()
    await page.getByRole("button", { name: "Echipa de conducere" }).click()
    await page.getByLabel("E-mail").fill("admin@emanuel.ro")
    await page.getByLabel("Parolă").fill("1234")
    await page.getByRole("button", { name: "Autentificare" }).click()

    const verseAfterRelogin = page.getByRole("region", { name: "Versetul zilei" })
    const dateAfterRelogin = verseAfterRelogin.getByLabel("Data versetului")
    await dateAfterRelogin.fill("2027-01-02")
    await expect(verseAfterRelogin.getByText("Versetul a fost actualizat.")).toBeVisible()
    await expect(verseAfterRelogin.getByText("Matei 5:10")).toBeVisible()
    await dateAfterRelogin.fill("2027-01-03")
    await expect(
        verseAfterRelogin.getByText("Nu există încă un verset pentru această zi."),
    ).toBeVisible()
})

test("listele salvate anterior primesc departamentele demonstrative", async ({ page }) => {
    await page.addInitScript((savedLists) => {
        window.localStorage.setItem("pastor-dashboard-lists", JSON.stringify(savedLists))
    }, {
        events: [
            {
                id: "event-saved-before-departments",
                day: "10",
                month: "IUL",
                title: "Eveniment deja salvat",
                time: "16:00",
                location: "Biserică",
            },
        ],
        activities: [],
        members: [],
    })
    await page.goto("/#/pastor-login")
    await page.getByLabel("E-mail").fill("admin@emanuel.ro")
    await page.getByLabel("Parolă").fill("1234")
    await page.getByRole("button", { name: "Autentificare" }).click()

    await expect(page.getByRole("button", { name: "Eveniment deja salvat", exact: true })).toBeVisible()
    await expect(
        page.getByRole("region", { name: "Departamente" }).getByText("Închinare", { exact: true }),
    ).toBeVisible()
    await expect(
        page.getByRole("region", { name: "Versetul zilei" }).getByText(
            "Nu există încă un verset pentru această zi.",
        ),
    ).toBeVisible()
})

test("datele de listă invalide afișează eroare și nu sunt suprascrise", async ({ page }) => {
    await page.addInitScript(() => {
        window.localStorage.setItem("pastor-dashboard-lists", "{}")
    })
    await page.goto("/#/pastor-login")
    await page.getByLabel("E-mail").fill("admin@emanuel.ro")
    await page.getByLabel("Parolă").fill("1234")
    await page.getByRole("button", { name: "Autentificare" }).click()

    await expect(page.getByRole("alert")).toHaveText(
        "Listele salvate nu au putut fi citite. Datele nu au fost modificate.",
    )
    await expect(page.getByRole("region", { name: "Următoarele evenimente" })).toHaveCount(0)
    expect(await page.evaluate(() => window.localStorage.getItem("pastor-dashboard-lists"))).toBe("{}")
})

test("meniul lateral și comenzile rapide afișează toate opțiunile din captură", async ({ page }) => {
    await openPastorDashboard(page)

    const navigation = page.getByRole("navigation", { name: "Navigare pastor" })
    for (const label of [
        "Panou principal",
        "Membri",
        "Cereri de înscriere",
        "Program și programări",
        "Evenimente",
        "Departamente",
        "Anunțuri",
        "Rapoarte",
        "Predici și resurse",
        "Setări",
        "Mesaje private",
        "Deconectare",
    ]) {
        await expect(navigation.getByRole("button", { name: label, exact: true })).toBeVisible()
    }
    for (const label of [
        "Gestionare membri",
        "Creare eveniment",
        "Publicare anunț",
        "Vezi rapoarte",
    ]) {
        await expect(page.getByRole("button", { name: label })).toBeVisible()
    }
})

test("butoanele dashboardului se selectează vizual fără navigare", async ({ page }) => {
    await openPastorDashboard(page)
    const dashboardUrl = page.url()
    const mainPanel = page.getByRole("button", { name: "Panou principal" })
    const members = page.getByRole("button", { name: "Membri", exact: true })
    const quickAction = page.getByRole("button", { name: "Gestionare membri" })

    await expect(mainPanel).toHaveAttribute("aria-pressed", "false")
    await mainPanel.click()
    await expect(mainPanel).toHaveAttribute("aria-pressed", "true")
    await members.click()
    await expect(mainPanel).toHaveAttribute("aria-pressed", "false")
    await expect(members).toHaveAttribute("aria-pressed", "true")
    await quickAction.click()
    await expect(quickAction).toHaveAttribute("aria-pressed", "true")
    await expect(page).toHaveURL(dashboardUrl)
})

test("textul dashboardului folosește Times New Roman bold", async ({ page }) => {
    await openPastorDashboard(page)

    for (const [url, heading] of [
        ["/#/pastor", "Bine ați venit, Pop Daniel!"],
        ["/#/pastor-login", "Autentificare conducere"],
    ]) {
        await page.goto(url)
        const styles = await page.getByRole("heading", { name: heading }).evaluate((element) => {
            const computed = window.getComputedStyle(element)
            return { fontFamily: computed.fontFamily, fontWeight: computed.fontWeight }
        })

        expect(styles.fontFamily).toContain("Times New Roman")
        expect(styles.fontWeight).toBe("700")
    }
})

test("paginiile pastorului rămân utilizabile pe ecran îngust", async ({ page }) => {
    await page.setViewportSize({ width: 375, height: 812 })

    await page.goto("/#/pastor-login")
    await expect(page.getByRole("heading", { name: "Autentificare conducere" })).toBeVisible()
    let hasHorizontalOverflow = await page.evaluate(
        () => document.documentElement.scrollWidth > document.documentElement.clientWidth,
    )
    expect(hasHorizontalOverflow).toBe(false)

    await page.getByLabel("E-mail").fill("admin@emanuel.ro")
    await page.getByLabel("Parolă").fill("1234")
    await page.getByRole("button", { name: "Autentificare" }).click()
    await expect(page.getByRole("heading", { name: "Bine ați venit, Pop Daniel!" })).toBeVisible()

    hasHorizontalOverflow = await page.evaluate(
        () => document.documentElement.scrollWidth > document.documentElement.clientWidth,
    )
    expect(hasHorizontalOverflow).toBe(false)
    await expect(page.getByRole("button", { name: "Inapoi la log-in" })).toBeVisible()
})
