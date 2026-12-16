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

    await expect(page.getByRole("heading", { name: "Pop Daniel" })).toBeVisible()
    await expect(page.getByText("Pastor", { exact: true })).toBeVisible()
    await expect(page.getByText("Pastor Daniel", { exact: true })).toHaveCount(0)
})

test("zona principală afișează mesajul și urarea pastorului", async ({ page }) => {
    await openPastorDashboard(page)

    await expect(page.getByRole("heading", { name: "Bine ați venit, Pop Daniel!" })).toBeVisible()
    await expect(page.getByText("Domnul să vă binecuvânteze în lucrarea Sa!")).toBeVisible()
})

test("cardurile afișează toate cele patru statistici pastorale", async ({ page }) => {
    await openPastorDashboard(page)

    for (const label of [
        "124",
        "Membri activi",
        "3",
        "Evenimente viitoare",
        "2",
        "Cereri noi de înscriere",
        "12",
        "Predici disponibile",
    ]) {
        await expect(page.getByText(label, { exact: true }).first()).toBeVisible()
    }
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
