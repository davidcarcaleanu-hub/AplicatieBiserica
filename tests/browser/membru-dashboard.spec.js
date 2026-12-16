import { expect, test } from "@playwright/test"

async function openMemberDashboard(page) {
    await page.goto("/#/member-login")
    await page.getByLabel("E-mail").fill("admin@emanuel.ro")
    await page.getByLabel("Parolă").fill("1234")
    await page.getByRole("button", { name: "Autentificare" }).click()
    await expect(page.getByRole("heading", { name: "Bine ai revenit, Andrei!" })).toBeVisible()
}

test("datele demonstrative corecte deschid pagina membrului", async ({ page }) => {
    await openMemberDashboard(page)
    await expect(page).toHaveURL(/#\/member$/)
})

test("datele incorecte afișează eroare și păstrează formularul", async ({ page }) => {
    await page.goto("/#/member-login")
    await page.getByLabel("E-mail").fill("membru@example.com")
    await page.getByLabel("Parolă").fill("gresit")
    await page.getByRole("button", { name: "Autentificare" }).click()

    await expect(page).toHaveURL(/#\/member-login$/)
    await expect(page.getByRole("alert")).toHaveText("E-mail sau parolă incorecte.")
})

test("formularul păstrează afișarea parolei și mesajul pentru resetare", async ({ page }) => {
    await page.goto("/#/member-login")
    const password = page.getByLabel("Parolă")

    await expect(password).toHaveAttribute("type", "password")
    await page.getByRole("button", { name: "Afișează parola" }).click()
    await expect(password).toHaveAttribute("type", "text")
    await page.getByRole("button", { name: "Ascunde parola" }).click()
    await expect(password).toHaveAttribute("type", "password")
    await page.getByRole("button", { name: "Am uitat parola" }).click()
    await expect(page.getByRole("status")).toHaveText("Resetarea parolei nu este configurată încă.")
})

test("antetul afișează navigarea, căutarea și întoarcerea la log-in", async ({ page }) => {
    await openMemberDashboard(page)

    const navigation = page.getByRole("navigation", { name: "Navigare principală" })
    for (const label of ["Acasă", "Despre noi", "Program", "Evenimente", "Predici", "Contact"]) {
        await expect(navigation.getByRole("button", { name: label })).toBeVisible()
    }
    await expect(page.getByRole("searchbox", { name: "Caută" })).toBeVisible()
    await expect(page.getByRole("button", { name: "Inapoi la log-in" })).toBeVisible()
})

test("toate butoanele de navigare din antet rămân pe un singur rând", async ({ page }) => {
    await page.setViewportSize({ width: 1024, height: 768 })
    await openMemberDashboard(page)

    const navigationButtons = page
        .getByRole("navigation", { name: "Navigare principală" })
        .getByRole("button")
    const topPositions = await navigationButtons.evaluateAll((buttons) =>
        buttons.map((button) => button.getBoundingClientRect().top),
    )

    expect(Math.max(...topPositions) - Math.min(...topPositions)).toBeLessThan(1)
})

test("bara laterală afișează profilul, meniurile și citatul din machetă", async ({ page }) => {
    await openMemberDashboard(page)

    await expect(page.getByRole("heading", { name: "Andrei Popescu" })).toBeVisible()
    await expect(page.getByText("Membru al bisericii")).toBeVisible()
    for (const label of [
        "Panou principal",
        "Evenimentele mele",
        "Resurse",
        "Grupuri și întâlniri",
        "Profilul meu",
        "Setări",
        "Deconectare",
    ]) {
        await expect(page.getByRole("button", { name: label })).toBeVisible()
    }
    await expect(page.getByText("„Căci unde sunt doi sau trei adunați în Numele Meu...”")).toBeVisible()
    await expect(page.getByText("Matei 18:20")).toBeVisible()
})

test("panoul afișează mesajul, cardurile și evenimentul viitor", async ({ page }) => {
    await openMemberDashboard(page)

    for (const label of [
        "Bine ai revenit, Andrei!",
        "Suntem bucuroși să faci parte din familia NewlifeChurch.",
        "Următorul eveniment",
        "Ultima predică",
        "Grupul tău",
        "Locația bisericii",
        "Evenimente viitoare",
        "Conferința de tineret",
        "25",
        "18:00 – 20:00",
    ]) {
        await expect(page.getByText(label, { exact: false }).first()).toBeVisible()
    }
})

test("textul vizibil folosește Times New Roman bold", async ({ page }) => {
    await openMemberDashboard(page)
    const styles = await page.getByRole("heading", { name: "Bine ai revenit, Andrei!" }).evaluate((element) => {
        const computed = window.getComputedStyle(element)
        return { fontFamily: computed.fontFamily, fontWeight: computed.fontWeight }
    })

    expect(styles.fontFamily).toContain("Times New Roman")
    expect(styles.fontWeight).toBe("700")
})

test("butonul Inapoi la log-in revine la alegerea rolurilor", async ({ page }) => {
    await openMemberDashboard(page)
    await page.getByRole("button", { name: "Inapoi la log-in" }).click()

    await expect(page).toHaveURL(/#\/$/)
    await expect(page.getByRole("heading", { name: "Bine ai venit!" })).toBeVisible()
    await expect(page.getByRole("button", { name: "Membru" })).toBeVisible()
})

test("meniurile, căutarea, cardurile și acțiunile laterale nu navighează", async ({ page }) => {
    await openMemberDashboard(page)
    const dashboardUrl = page.url()

    for (const label of [
        "Acasă",
        "Despre noi",
        "Program",
        "Evenimente",
        "Predici",
        "Contact",
        "Panou principal",
        "Evenimentele mele",
        "Resurse",
        "Grupuri și întâlniri",
        "Profilul meu",
        "Setări",
        "Deconectare",
        "Vezi toate evenimentele",
    ]) {
        await page.getByRole("button", { name: label }).click()
        await expect(page).toHaveURL(dashboardUrl)
    }
    await page.getByRole("searchbox", { name: "Caută" }).fill("conferință")
    await expect(page).toHaveURL(dashboardUrl)
    await page.getByRole("article").last().click()
    await expect(page).toHaveURL(dashboardUrl)
})

test("pagina rămâne utilizabilă pe ecrane înguste fără overflow orizontal", async ({ page }) => {
    await page.setViewportSize({ width: 375, height: 812 })
    await openMemberDashboard(page)

    const hasHorizontalOverflow = await page.evaluate(
        () => document.documentElement.scrollWidth > document.documentElement.clientWidth,
    )
    expect(hasHorizontalOverflow).toBe(false)
    await expect(page.getByRole("button", { name: "Inapoi la log-in" })).toBeVisible()
})

test("butoanele membrului au fundal transparent, maro la hover și apăsare", async ({ page }) => {
    await openMemberDashboard(page)

    const buttons = page.getByRole("button")
    for (let index = 0; index < await buttons.count(); index += 1) {
        await expect(buttons.nth(index)).toHaveCSS("background-color", "rgba(0, 0, 0, 0)")
    }

    const navigationButton = page.getByRole("button", { name: "Acasă", exact: true })
    await navigationButton.hover()
    await expect(navigationButton).toHaveCSS("background-color", "rgb(192, 142, 75)")
    await page.mouse.down()
    await expect(navigationButton).toHaveCSS("background-color", "rgb(177, 122, 43)")
    await page.mouse.up()
})

test("clickul selectează un buton cu chenar maro și mută selecția", async ({ page }) => {
    await openMemberDashboard(page)
    const mainPanelButton = page.getByRole("button", { name: "Panou principal" })
    const resourcesButton = page.getByRole("button", { name: "Resurse", exact: true })

    await expect(mainPanelButton).toHaveAttribute("aria-pressed", "false")
    await expect(mainPanelButton).toHaveCSS("border-color", "rgba(0, 0, 0, 0)")
    await mainPanelButton.click()
    await expect(mainPanelButton).toHaveAttribute("aria-pressed", "true")
    await expect(mainPanelButton).toHaveCSS("border-color", "rgb(168, 121, 66)")

    await resourcesButton.click()
    await expect(mainPanelButton).toHaveAttribute("aria-pressed", "false")
    await expect(resourcesButton).toHaveAttribute("aria-pressed", "true")
    await expect(resourcesButton).toHaveCSS("border-color", "rgb(168, 121, 66)")
})

test("Vezi toate evenimentele selectează butonul fără să navigheze", async ({ page }) => {
    await openMemberDashboard(page)
    const dashboardUrl = page.url()
    const allEventsButton = page.getByRole("button", {
        name: "Vezi toate evenimentele",
        exact: false,
    })

    await allEventsButton.click()

    await expect(page).toHaveURL(dashboardUrl)
    await expect(allEventsButton).toHaveAttribute("aria-pressed", "true")
})
