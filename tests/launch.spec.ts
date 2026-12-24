import { expect, test, type Locator, type Page } from "@playwright/test"

test.use({
  baseURL: process.env.PLAYWRIGHT_BASE_URL || "http://127.0.0.1:3000",
  contextOptions: { reducedMotion: "reduce", serviceWorkers: "block" },
})

async function visit(page: Page, path: string) {
  await page.goto(path)
  await expect(page.locator(".editorial-preloader")).toHaveCount(0)
}

async function expectChapter(page: Page, id: string) {
  const section = page.locator(`#${id}`)
  await expect(page).toHaveURL(new RegExp(`/#${id}$`))
  await expect(section).toBeFocused()
  await expect(section).toHaveAttribute("tabindex", "-1")
  const heading = section.locator("h2").first()
  await expect(heading).toBeInViewport()
  await expect.poll(() => heading.evaluate(el =>
    el.getBoundingClientRect().top - document.querySelector(".comic-header")!.getBoundingClientRect().bottom
  )).toBeGreaterThanOrEqual(0)
}

test("fixed navigation stays clickable over the landing cards and journal", async ({ page }) => {
  await visit(page, "/")
  const controls = page.locator(".comic-header :is(a,button):visible")
  for (const width of [1366, 390]) {
    await page.setViewportSize({ width, height: 810 })
    await expect(controls.first()).toBeVisible()
    for (const selector of [".chapter-deck", ".journal-spread"]) {
      await page.locator(selector).evaluate(el => {
        window.scrollTo({ top: scrollY + el.getBoundingClientRect().top + 70, behavior: "instant" })
      })
      await expect.poll(() => controls.evaluateAll(items => items.every(item => {
        const box = item.getBoundingClientRect()
        return item.contains(document.elementFromPoint(box.x + box.width / 2, box.y + box.height / 2))
      }))).toBe(true)
    }
  }
})

test("the plane settles beside a heading after approaching from either direction", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "no-preference" })
  await visit(page, "/")
  const plane = page.locator(".tour-plane.flying")
  const accents = page.locator(".flight-accents")
  await expect(plane).toBeVisible()
  await expect(accents).toHaveCSS("pointer-events", "none")
  await page.evaluate(() => document.fonts.ready)
  for (const width of [1366, 390]) {
    await page.setViewportSize({ width, height: 860 })
    const slot = page.locator("#about .flight-stop")
    for (const offset of [-600, 600]) {
      await slot.evaluate((el, offset) => {
        const rect = el.getBoundingClientRect()
        window.scrollBy({ top: rect.top + rect.height / 2 - 260 + offset, behavior: "instant" })
      }, offset)
      await expect(accents).toHaveAttribute("data-cruising", "")
      await slot.evaluate(el => {
        const rect = el.getBoundingClientRect()
        window.scrollBy({ top: rect.top + rect.height / 2 - 260, behavior: "instant" })
      })
      await expect(accents).toHaveAttribute("data-arriving", "")
      await expect(accents).not.toHaveAttribute("data-arriving", "")
      await expect.poll(async () => {
        const home = (await slot.boundingBox())!
        const pose = (await plane.boundingBox())!
        return Math.max(Math.abs(pose.width - home.width), Math.hypot(pose.x - home.x, pose.y - home.y))
      }).toBeLessThan(6)
    }
  }
  await page.emulateMedia({ reducedMotion: "reduce" })
  await expect(accents).toBeHidden()
  await expect(page.locator(".tour-plane")).toBeHidden()
})

test("the flight passes over the Journal without intercepting clicks", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "no-preference" })
  await visit(page, "/")
  const plane = page.locator(".tour-plane.flying")
  await expect(plane).toHaveCSS("pointer-events", "none")
  for (const width of [1366, 390]) {
    await page.setViewportSize({ width, height: 860 })
    const story = page.locator(".story-stage")
    await story.scrollIntoViewIfNeeded()
    await story.evaluate(el => el.scrollIntoView({ block: "start", behavior: "instant" }))
    await expect.poll(() => plane.evaluate(el => {
      const box = el.getBoundingClientRect()
      const x = box.left + box.width / 2
      const y = box.top + box.height / 2
      if (!document.elementFromPoint(x, y)?.closest(".story-stage")) return false
      // Include the decorative canvas in hit testing just long enough to check paint order.
      el.style.pointerEvents = "auto"
      const front = document.elementFromPoint(x, y)
      el.style.removeProperty("pointer-events")
      return front === el
    })).toBe(true)
  }
})

test("Back to top keeps navigation clear of the flight until landing", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "no-preference" })
  for (const width of [1366, 768, 390]) {
    await page.setViewportSize({ width, height: 860 })
    await visit(page, "/#journal")
    await expectChapter(page, "journal")
    const header = page.locator(".comic-header")
    const sky = page.locator(".return-sky")
    await page.getByRole("link", { name: "Back to top" }).click()
    await expect(sky).toBeVisible()
    await expect(header).toBeHidden()
    await expect(page.locator(".portfolio-journey")).toBeHidden()
    await expect(page.locator(".tour-plane.flying")).toBeVisible()
    await expect(page).toHaveURL(/\/$/)
    await expect.poll(() => page.evaluate(() => scrollY)).toBe(0)
    await expect(sky).toBeHidden()
    await expect(header).toBeVisible()
    await expect(page.locator("main")).toBeFocused()
    await expect.poll(() => page.locator(".tour-plane").evaluate(el => {
      const plane = el.getBoundingClientRect()
      const home = document.querySelector(".flight-origin")!.getBoundingClientRect()
      return Math.max(Math.abs(plane.width - home.width), Math.hypot(plane.left - home.left, plane.top - home.top))
    })).toBeLessThan(6)
    await header.locator(".comic-logo").click({ trial: true })
  }
})

test("only Hello launches the return flight from a chapter or the footer", async ({ page }) => {
  await page.setViewportSize({ width: 1366, height: 860 })
  await page.emulateMedia({ reducedMotion: "no-preference" })
  await visit(page, "/")
  const rail = page.getByRole("navigation", { name: "Portfolio chapters" })
  const hello = rail.getByRole("link", { name: "Hello" })
  const sky = page.locator(".return-sky")
  const plane = page.locator(".tour-plane.flying")
  for (const [label, id] of [["Testimonials", "testimonials"], ["Contact", "landing"]]) {
    await rail.getByRole("link", { name: label }).click()
    await expect(page.locator(`#${id}`)).toBeFocused()
    await expect(page.locator(`#${id}`)).toBeInViewport()
    await expect(sky).toBeHidden()
    await expect.poll(() => page.evaluate(() => !window.lenis?.isScrolling)).toBe(true)
    await expect(plane).toBeInViewport()
    if (id === "landing") {
      await hello.hover()
      await hello.getByText("Hello").click()
    } else {
      await hello.click()
    }
    await expect(sky).toBeVisible()
    await expect(plane).toBeInViewport()
    await expect(page.locator(".comic-header")).toBeHidden()
    await expect(page).toHaveURL(/\/$/)
    await expect.poll(() => page.evaluate(() => scrollY)).toBe(0)
    await expect(sky).toBeHidden()
    await expect(page.locator("main")).toBeFocused()
    await expect(hello).toHaveAttribute("aria-current", "location")
  }
})

test("inner pages omit the footer flight and the rail scrolls the current page", async ({ page }) => {
  await page.setViewportSize({ width: 1366, height: 860 })
  await page.emulateMedia({ reducedMotion: "no-preference" })
  await visit(page, "/")
  await page.locator(".comic-header").getByRole("link", { name: "Contact" }).click()
  await expect(page).toHaveURL(/\/contact$/)
  for (const path of ["/contact", "/projects", "/blog", "/terms"]) {
    if (path !== "/contact") await visit(page, path)
    await expect(page.locator("footer#landing")).toBeAttached()
    await expect(page.locator(".landing-return, .return-sky, .landing-plane")).toHaveCount(0)
    const rail = page.locator(".portfolio-journey")
    await rail.getByRole("slider").press("End")
    await expect.poll(() => page.evaluate(() => scrollY)).toBeGreaterThan(0)
    await rail.getByRole("button", { name: "Scroll to top" }).click()
    await expect.poll(() => page.evaluate(() => scrollY)).toBe(0)
    expect(new URL(page.url()).pathname).toBe(path)
  }
  await page.setViewportSize({ width: 390, height: 844 })
  await visit(page, "/contact")
  await expect(page.locator(".landing-return")).toHaveCount(0)
  await expect(page.locator(".portfolio-journey")).toBeHidden()
})

test("Back to top skips the flight with reduced motion", async ({ page }) => {
  await visit(page, "/")
  await page.locator(".journey-scrubber").press("End")
  await page.getByRole("link", { name: "Hello", exact: true }).press("Enter")
  await expect(page.locator(".return-sky")).toBeHidden()
  expect(await page.evaluate(() => scrollY)).toBe(0)
  await page.locator(".landing-return").press("Enter")
  await expect(page.locator("main")).toBeFocused()
  await expect(page.locator(".return-sky")).toBeHidden()
  await expect(page.locator(".comic-header")).toBeVisible()
  expect(await page.evaluate(() => scrollY)).toBe(0)
})

test("Back to top has the same visible hover treatment in both themes", async ({ page }) => {
  await page.addInitScript(() => localStorage.setItem("theme", "light"))
  await visit(page, "/")
  const label = page.locator(".landing-return-label")
  const colors = () => label.evaluate(el => {
    const style = getComputedStyle(el)
    return [style.color, style.backgroundColor]
  })
  const light = await colors()
  await label.hover()
  await expect.poll(colors).not.toEqual(light)
  const hover = await colors()
  const theme = page.getByRole("switch", { name: "Dark mode" })
  await theme.click()
  await expect(theme).toBeChecked()
  await expect.poll(colors).not.toEqual(hover)
  await label.hover()
  await expect.poll(colors).toEqual(hover)
})

test("keyboard chapter navigation, preview focus and archive history", async ({ page, browserName }) => {
  await visit(page, "/")
  // macOS WebKit uses Option+Tab to include links in keyboard navigation.
  await page.keyboard.press(browserName === "webkit" && process.platform === "darwin" ? "Alt+Tab" : "Tab")
  await expect(page.getByText("Skip to content")).toBeFocused()
  await page.keyboard.press("Enter")
  await expect(page.locator("main")).toBeFocused()
  await visit(page, "/")
  const explore = page.getByRole("link", { name: "Explore work" })
  await expect(explore).toHaveAttribute("href", "#portfolio")
  await explore.press("Enter")
  await expectChapter(page, "portfolio")
  await page.keyboard.press("Tab")
  await expect(page.locator("#portfolio :focus")).toHaveCount(1)
  const preview = page.locator("#portfolio button.work-preview").first()
  await preview.press("Enter")
  await expect(page.getByRole("dialog")).toBeVisible()
  await page.keyboard.press("Escape")
  await expect(preview).toBeFocused()
  await page.getByRole("link", { name: "View all projects" }).click()
  await expect(page).toHaveURL(/\/projects$/)
  await page.goBack()
  await expectChapter(page, "portfolio")
  await page.goForward()
  await expect(page.locator(".project-archive")).toBeVisible()
})

test("direct and cross-page chapter URLs restore focus", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "no-preference" })
  await visit(page, "/#portfolio")
  await expectChapter(page, "portfolio")
  await visit(page, "/contact")
  const nav = page.getByRole("navigation", { name: "Desktop navigation" })
  await nav.getByText("Services").click()
  await expectChapter(page, "services")
  await nav.getByText("Projects").click()
  await expectChapter(page, "portfolio")
  await page.goBack()
  await expectChapter(page, "services")
  await page.goForward()
  await expectChapter(page, "portfolio")
})

test("homepage project picker and toolkit lists work across breakpoints", async ({ page }) => {
  await visit(page, "/#portfolio")
  const picker = page.getByRole("combobox", { name: "Project categories" })
  const projects = page.locator("#portfolio .project-issue")
  const cards = page.locator(".toolkit-card")
  const toggle = cards.first().getByRole("button")
  const panel = page.locator(`#${await toggle.getAttribute("aria-controls")}`)
  const toolCount = Number((await toggle.innerText()).match(/\d+/)?.[0])
  for (const [width, columns] of [[1366, 3], [768, 2], [360, 1]]) {
    await page.setViewportSize({ width, height: 844 })
    // Let the stack resize before opening the popover, which closes if its trigger scrolls away.
    await picker.scrollIntoViewIfNeeded()
    await picker.evaluate(el => el.scrollIntoView({ block: "center", behavior: "instant" }))
    await picker.click({ trial: true })
    await picker.press("Enter")
    await page.getByRole("option", { name: "Software Development" }).click()
    await expect(picker).toBeFocused()
    await expect(projects.first()).toContainText("RustPing")
    await page.mouse.move(0, 0)
    await picker.press("Enter")
    await picker.press("Home")
    await picker.press("Enter")
    await expect(projects).toHaveCount(4)
    await expect(projects.first()).toContainText("Clario")

    await toggle.press("Enter")
    await expect(toggle).toHaveAttribute("aria-expanded", "true")
    await expect(panel.getByRole("listitem")).toHaveCount(toolCount)
    await expect(cards.first().getByRole("listitem")).toHaveCount(0)
    expect(await panel.getByRole("list").count()).toBeGreaterThan(1)
    expect(new Set(await panel.getByRole("listitem").allTextContents()).size).toBe(toolCount)
    const tools = (await panel.boundingBox())!
    expect(tools.y + tools.height).toBeLessThanOrEqual((await cards.nth(columns).boundingBox())!.y)
    const next = cards.nth(columns).getByRole("button")
    await next.evaluate(el => el.scrollIntoView({ block: "center", behavior: "instant" }))
    const before = (await next.boundingBox())!.y
    await next.press("Enter")
    await expect(panel).toHaveAttribute("inert", "")
    await expect(toggle).toHaveAttribute("aria-expanded", "false")
    await expect(next).toHaveAttribute("aria-expanded", "true")
    await expect(page.locator("#skills .panel-fold:not([inert])")).toHaveCount(1)
    await expect(panel).toHaveCSS("height", "0px")
    expect(Math.abs((await next.boundingBox())!.y - before)).toBeLessThan(6)
    await next.press("Enter")
    await expect(page.locator("#skills .panel-fold:not([inert])")).toHaveCount(0)
    await expect(next).toBeFocused()
  }
})

for (const width of [390, 1366]) {
  test(`testimonials enter in reading order and stack below the header at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 844 })
    await page.emulateMedia({ reducedMotion: "no-preference" })
    await visit(page, "/#testimonials")
    await page.evaluate(() => document.fonts.ready)
    const cards = page.locator(".review-card")
    await expect(cards.first()).toHaveCSS("position", "sticky")
    await expect.poll(() => cards.evaluateAll(([first, second]) =>
      second.getBoundingClientRect().top >= first.getBoundingClientRect().bottom
    )).toBe(true)
    await cards.nth(1).evaluate(el => el.scrollIntoView({ block: "start", behavior: "instant" }))
    await expect.poll(() => cards.evaluateAll(([first, second]) => {
      const header = document.querySelector(".comic-header")!.getBoundingClientRect()
      const rect = second.getBoundingClientRect()
      return rect.top >= header.bottom && rect.top < first.getBoundingClientRect().bottom &&
        second.contains(document.elementFromPoint(rect.left + rect.width / 2, rect.top + 40))
    })).toBe(true)
  })
}

test("an unavailable project image leaves its case study accessible", async ({ page }) => {
  await page.route(/clario\.webp/i, route => route.abort())
  await visit(page, "/#portfolio")
  const card = page.locator("#portfolio article").filter({ hasText: "Clario" }).first()
  await card.scrollIntoViewIfNeeded()
  await expect(card.getByText("Clario image unavailable")).toBeVisible()
  await expect(card.getByRole("button", { name: /full screen/ })).toHaveCount(0)
  await card.getByRole("link", { name: "Case study" }).press("Enter")
  await expect(page.getByRole("heading", { name: "Clario", level: 1 })).toBeVisible()
})

test("email copy feedback follows clipboard success on Contact and in the footer", async ({ page }) => {
  await page.addInitScript(() => {
    Object.defineProperty(navigator, "clipboard", {
      value: {
        writeText: async (text: string) => {
          if (sessionStorage.getItem("denyCopy")) throw new Error("Clipboard permission denied")
          sessionStorage.setItem("clipboard", text)
        },
      },
    })
  })
  await visit(page, "/contact")
  for (const parent of [".contact-channel", ".landing-contact"]) {
    const area = page.locator(parent).first()
    const button = area.getByRole("button", { name: "Copy email" })
    const email = await area.locator('a[href^="mailto:"]').getAttribute("href")
    await button.press("Enter")
    await expect(area.getByRole("button", { name: "Copied!" })).toBeVisible()
    expect(await page.evaluate(() => sessionStorage.getItem("clipboard"))).toBe(email?.slice(7))
    await page.evaluate(() => sessionStorage.removeItem("clipboard"))
  }
  await page.evaluate(() => sessionStorage.setItem("denyCopy", "yes"))
  await page.locator(".landing-contact button").press("Enter")
  await expect(page.getByText("Couldn’t copy the address")).toBeVisible()
  await expect(page.locator(".landing-contact button")).toHaveAccessibleName("Copy email")
})

for (const theme of ["light", "dark"]) {
  test(`contact keyboard validation and retry in ${theme} mode`, async ({ page }) => {
    await page.addInitScript(value => localStorage.setItem("theme", value), theme)
    let requests = 0
    let release!: () => void
    const pending = new Promise<void>(resolve => { release = resolve })
    await page.route("**/api/contact", async route => {
      if (++requests === 1) {
        await pending
        return route.fulfill({ status: 503, json: { error: "Try again later." } })
      }
      await route.fulfill({ json: { message: "Message sent successfully." } })
    })
    await visit(page, "/contact")
    const form = page.locator("form")
    const send = form.locator("button[type=submit]")
    const name = form.getByLabel("Your name")
    const email = form.getByLabel("Your email")
    const mobile = form.getByLabel("Mobile number")
    const subject = form.getByRole("combobox", { name: "Subject" })
    const message = form.getByLabel("Your message")
    await send.press("Enter")
    await expect(name).toBeFocused()
    await expect(name).toHaveAccessibleDescription(/at least 2/)
    await name.fill("QA Tester")
    await page.keyboard.press("Tab")
    await expect(email).toBeFocused()
    await email.fill("invalid")
    await send.press("Enter")
    await expect(email).toBeFocused()
    await expect(email).toHaveAccessibleDescription(/email address/)
    await email.fill("qa@example.com")
    await mobile.fill("123")
    await send.press("Enter")
    await expect(mobile).toBeFocused()
    await mobile.clear()
    await send.press("Enter")
    await expect(subject).toBeFocused()
    await expect(subject).toHaveAccessibleDescription(/select a subject/)
    await subject.press("Enter")
    await page.keyboard.press("ArrowDown")
    await page.keyboard.press("Enter")
    await expect(subject).toHaveText("Web development")
    await expect(message).not.toHaveValue("")
    await message.fill("Short")
    await send.press("Enter")
    await expect(message).toBeFocused()
    await expect(message).toHaveAccessibleDescription(/at least 10/)
    const draft = "Can we discuss a website redesign?"
    await message.fill(draft)
    await page.keyboard.press("Tab")
    await expect(send).toBeFocused()
    await page.keyboard.press("Enter")
    await expect(send).toBeDisabled()
    await page.keyboard.press("Enter")
    await form.evaluate(el => (el as HTMLFormElement).requestSubmit())
    release()
    await expect(form.getByRole("alert")).toContainText("Try again later")
    await expect(form.locator('a[href^="mailto:"]')).toBeVisible()
    await expect(name).toHaveValue("QA Tester")
    await expect(email).toHaveValue("qa@example.com")
    await expect(subject).toHaveText("Web development")
    await expect(message).toHaveValue(draft)
    await expect(send).toBeFocused()
    expect(requests).toBe(1)
    await page.keyboard.press("Enter")
    const dialog = page.getByRole("dialog")
    await expect(dialog).toHaveAccessibleDescription(/message has been received/)
    await page.keyboard.press("Escape")
    await expect(send).toBeFocused()
    await expect(name).toHaveValue("")
    expect(requests).toBe(2)
  })
}

// Check both the punched opening and the paper immediately beside it.
async function expectTicketCuts(card: Locator) {
  await expect.poll(() => card.evaluate(el => {
    const box = el.getBoundingClientRect()
    const divider = el.querySelector(".ticket-divider")!
    const seam = divider.getBoundingClientRect()
    const hits = (x: number, y: number) => document.elementsFromPoint(x, y).includes(el)
    if (getComputedStyle(divider).writingMode === "vertical-lr") {
      return [box.top + 3, box.bottom - 3].map(y => [hits(seam.left + 1, y), hits(seam.left + 16, y)])
    }
    return [box.left + 3, box.right - 3].map(x => [hits(x, seam.top + 1), hits(x, seam.top + 16)])
  }), { message: card.toString() }).toEqual([[false, true], [false, true]])
}

test("career illustrations follow the record across filters and respect reduced motion", async ({ page }) => {
  await visit(page, "/#experience")
  const section = page.locator("#experience")
  await section.locator("button.collection-button").press("Enter")
  const drawings = () => section.locator(".career-card").evaluateAll(cards => cards.map(card => ({
    title: card.querySelector("h3")!.textContent,
    art: card.querySelector(".record-art")!.innerHTML,
  })))
  const all = await drawings()
  expect(new Set(all.map(item => item.art)).size).toBe(all.length)
  for (const track of ["Education", "Professional"]) {
    await section.getByRole("button", { name: track, exact: true }).press("Enter")
    if (track === "Professional") {
      await section.getByRole("combobox").press("Enter")
      await page.keyboard.press("End")
      await page.keyboard.press("Enter")
      await expect(section.getByRole("combobox")).toHaveText("2019")
    }
    const filtered = await drawings()
    expect(filtered.length).toBeGreaterThan(0)
    expect(all).toEqual(expect.arrayContaining(filtered))
  }
  expect(await section.locator(".record-art").first().evaluate(el => el.getAnimations({ subtree: true }).length)).toBe(0)
})

test("the plane clears the expanded career timeline text", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "no-preference" })
  await visit(page, "/#experience")
  await page.locator("#experience button.collection-button").press("Enter")
  const copy = page.locator(".career-copy").nth(4)
  await expect.poll(() => page.locator("#experience .record-grid").evaluate(grid =>
    !grid.getAnimations().length && !window.lenis?.isScrolling
  )).toBe(true)
  for (const width of [1280, 390]) {
    await page.setViewportSize({ width, height: 850 })
    await page.evaluate(() => new Promise<void>(resolve => requestAnimationFrame(() => requestAnimationFrame(() => resolve()))))
    await copy.evaluate(el => window.scrollBy({ top: el.getBoundingClientRect().top - 115, behavior: "instant" }))
    await expect.poll(() => copy.evaluate(el => {
      const plane = document.querySelector(".tour-plane.flying")!.getBoundingClientRect()
      const style = getComputedStyle(el)
      const box = el.getBoundingClientRect()
      const beside = plane.right < box.left + parseFloat(style.paddingLeft)
        || plane.left > box.right - parseFloat(style.paddingRight)
      return beside && plane.bottom > box.top && plane.top < box.bottom
    })).toBe(true)
  }
})

test("ticket cuts follow the divider when cards switch from columns to rows", async ({ page }) => {
  await visit(page, "/#experience")
  await page.evaluate(() => document.fonts.ready)
  for (const width of [1366, 390, 768]) {
    await page.setViewportSize({ width, height: 1100 })
    // Let the responsive layout and scroll anchoring settle before centering the first ticket.
    await page.evaluate(() => new Promise<void>(resolve => requestAnimationFrame(() => requestAnimationFrame(() => resolve()))))
    for (const selector of [".career-card", ".project-issue", ".credential-ticket", ".review-card", ".story-stage"]) {
      const card = page.locator(selector).first()
      await card.evaluate(el => el.scrollIntoView({ block: "center", behavior: "instant" }))
      await expectTicketCuts(card)
    }
  }
})

test("service tickets show one list at a time without moving the contact link", async ({ page }) => {
  await visit(page, "/#services")
  await page.evaluate(() => document.fonts.ready)
  const section = page.locator("#services")
  const cards = section.getByRole("article")
  const contact = section.getByRole("link", { name: "Let’s talk" })
  await expect(contact).toHaveAttribute("href", "/contact")
  await expect(cards).toHaveCount(4)
  const position = () => contact.evaluate(el => [window.scrollY, el.getBoundingClientRect().top])
  for (const width of [1366, 768, 390, 320]) {
    await page.setViewportSize({ width, height: 1100 })
    const grid = section.locator(".service-grid")
    await grid.scrollIntoViewIfNeeded()
    await grid.evaluate(el => el.scrollIntoView({ block: "center", behavior: "instant" }))
    await expect(contact).toBeInViewport()
    const first = cards.first()
    const second = cards.nth(1)
    expect((await first.boundingBox())!.y === (await second.boundingBox())!.y).toBe(width >= 768)
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(width)
    // Wait for the sections above Services to finish reflowing after a resize.
    let before: number[] = []
    await expect.poll(async () => {
      const previous = before
      before = await position()
      return before.every((value, index) => value === previous[index])
    }).toBe(true)
    const toggles = section.getByRole("button")
    for (const [index, title] of ["Security", "Web development", "Cloud hosting", "Design & branding"].entries()) {
      const card = cards.nth(index)
      const button = card.getByRole("button", { name: `${title} details` })
      await expect(button).toHaveAttribute("aria-expanded", "false")
      await button.press("Enter")
      await expect(button).toBeFocused()
      await expect(button).toHaveAttribute("aria-expanded", "true")
      await expect(card.getByRole("listitem")).toHaveCount(3)
      await expect(section.getByRole("list")).toHaveCount(1)
      expect(await position()).toEqual(before)
    }
    await toggles.last().press("Space")
    await expect(section.getByRole("list")).toHaveCount(0)
    expect(await position()).toEqual(before)
    await expectTicketCuts(first)
    const toggle = toggles.first()
    const shadow = await first.evaluate(el => getComputedStyle(el).boxShadow)
    const fill = () => toggle.evaluate(el => getComputedStyle(el, "::after").backgroundColor)
    await first.locator(".sticker-panel").click()
    await expect(toggle).toHaveAttribute("aria-expanded", "false")
    await first.locator("p").click()
    await expect(toggle).toHaveAttribute("aria-expanded", "false")
    const idle = await fill()
    await toggle.hover()
    await expect.poll(fill).not.toBe(idle)
    await expect(first).toHaveCSS("box-shadow", shadow)
    await toggle.click()
    await expect(toggle).toHaveAttribute("aria-expanded", "true")
    await expect(first).toHaveCSS("box-shadow", shadow)
    await first.getByRole("listitem").first().click()
    await expect(toggle).toHaveAttribute("aria-expanded", "true")
    await toggle.click()
    await expect(section.getByRole("list")).toHaveCount(0)
  }
})

for (const reducedMotion of ["no-preference", "reduce"] as const) {
  test(`expanding and folding collections keeps your reading position (${reducedMotion})`, async ({ page }) => {
    await page.emulateMedia({ reducedMotion })
    await page.setViewportSize({ width: reducedMotion === "reduce" ? 390 : 1366, height: 860 })
    await visit(page, "/")
    await page.evaluate(() => document.fonts.ready)
    for (const id of ["experience", "certifications", "testimonials"]) {
      const section = page.locator(`#${id}`)
      const toggle = section.locator("button.collection-button")
      const cards = section.locator(".record-grid > article, .review-card")
      const preview = await cards.count()
      const total = Number((await toggle.innerText()).match(/\d+/)?.[0])
      const center = () => toggle.evaluate(el => el.scrollIntoView({ block: "center", behavior: "instant" }))
      await center()
      await toggle.press("Enter")
      await expect(toggle).toHaveAttribute("aria-expanded", "true")
      await expect(cards).toHaveCount(total)
      const firstNew = cards.nth(preview)
      await expect(firstNew).toBeFocused()
      await expect.poll(() => firstNew.evaluate(el => {
        const grid = el.parentElement!
        return grid.getAnimations().length === 0 && !window.lenis?.isScrolling
      })).toBe(true)
      await expect(firstNew).toBeInViewport({ ratio: .95 })
      await center()
      await toggle.focus()
      const top = () => toggle.evaluate(el => el.getBoundingClientRect().top)
      const before = await top()
      await page.keyboard.press("Enter")
      await expect(toggle).toHaveAttribute("aria-expanded", "false")
      await expect(toggle).toBeFocused()
      await expect(cards).toHaveCount(preview)
      await expect.poll(async () => Math.abs(await top() - before)).toBeLessThan(6)
    }
  })
}

test("credential details return focus and can reopen with another record", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "no-preference" })
  await visit(page, "/#certifications")
  const section = page.locator("#certifications")
  const dialog = section.getByRole("dialog")
  for (const index of [0, 1]) {
    const ticket = section.locator(".credential-ticket").nth(index)
    const trigger = ticket.getByRole("button")
    await trigger.press("Enter")
    await expect(dialog).toHaveAccessibleName(await ticket.locator("h3").innerText())
    await expect(dialog.getByRole("button", { name: "Close credential details" })).toBeFocused()
    await expect(dialog.locator(".record-status")).toHaveText(await ticket.locator(".record-status").innerText())
    await page.keyboard.press("Escape")
    await expect(trigger).toBeFocused()
    await expect(section.locator("dialog")).toBeHidden()
  }
})

test("Journal article link stays clear of carousel controls on phones", async ({ page }) => {
  await visit(page, "/#journal")
  await page.evaluate(() => document.fonts.ready)
  const link = page.getByRole("link", { name: /^Read article:/ })
  for (const width of [320, 360, 375, 390, 441, 768]) {
    await page.setViewportSize({ width, height: 800 })
    await link.scrollIntoViewIfNeeded()
    await link.click({ trial: true })
    const box = (await link.boundingBox())!
    const controls = (await page.locator(".story-controls").boundingBox())!
    expect(Math.max(controls.y - box.y - box.height, box.x - controls.x - controls.width)).toBeGreaterThan(6)
  }
})

test("Journal artwork, arrows and dots switch stories without moving the archive link", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 })
  await visit(page, "/#journal")
  const journal = page.locator("#journal")
  const story = journal.getByRole("link", { name: /Read article/ })
  const archive = journal.getByRole("link", { name: "Read all articles" })
  const poster = journal.getByRole("button", { name: /Rotate artwork/ })
  const previous = journal.getByRole("button", { name: "Previous article" })
  const next = journal.getByRole("button", { name: "Next article", exact: true })
  const dots = journal.getByRole("button", { name: /^Show / })
  await expect(dots).toHaveCount(3)
  await expect(story).toHaveCount(1)
  await expect(archive).toHaveAttribute("href", "/blog")
  await page.evaluate(() => document.fonts.ready)
  const first = await story.getAttribute("href")
  const position = await archive.evaluate(el => el.getBoundingClientRect().top + window.scrollY)
  await poster.press("Enter")
  await expect(story).not.toHaveAttribute("href", first!)
  const second = await story.getAttribute("href")
  await expect(dots.nth(1)).toHaveAttribute("aria-current", "true")
  await expect(poster).toBeFocused()
  await expect(journal.getByRole("article")).toHaveCount(1)
  await previous.click()
  await expect(story).toHaveAttribute("href", first!)
  await previous.click()
  await expect(story).not.toHaveAttribute("href", first!)
  await next.click()
  await expect(story).toHaveAttribute("href", first!)
  await dots.nth(1).click()
  await expect(story).toHaveAttribute("href", second!)
  const title = (await dots.nth(1).getAttribute("aria-label"))!.replace(/^Show /, "")
  await expect(journal.getByRole("heading", { level: 3 })).toHaveText(title)
  await expect(story).toHaveAccessibleName(`Read article: ${title}`)
  expect(await archive.evaluate(el => el.getBoundingClientRect().top + window.scrollY)).toBe(position)
  await story.click()
  await expect(page).toHaveURL(second!)
})

test("Services gears and Teamwork wings hold their pose until the next scroll", async ({ page }) => {
  await page.setViewportSize({ width: 1366, height: 860 })
  await page.emulateMedia({ reducedMotion: "no-preference" })
  await visit(page, "/")
  await expect(page.locator(":is(#portfolio, #experience, #certifications, #journal) canvas[data-sculpture]")).toHaveCount(0)
  test.skip(!await page.evaluate(() => !!document.createElement("canvas").getContext("webgl2")), "Requires WebGL 2")
  await page.evaluate(() => document.fonts.ready)
  for (const name of ["gears", "bird"]) {
    const model = page.locator(`canvas[data-sculpture="${name}"]`)
    await model.evaluate(el => el.scrollIntoView({ block: "center", behavior: "instant" }))
    await expect(model).toHaveClass(/rendered/)
    await expect(model).toBeInViewport()
    await expect(model).toHaveCSS("animation-name", "none")
    const start = await page.evaluate(() => scrollY)
    const snapshot = () => model.evaluate(el => (el as HTMLCanvasElement).toDataURL())
    const pose = await snapshot()
    await page.evaluate(() => window.scrollBy({ top: 90, behavior: "instant" }))
    await expect.poll(async () => (await snapshot()) !== pose).toBe(true)
    await page.evaluate(top => window.scrollTo({ top, behavior: "instant" }), start)
    await expect.poll(async () => (await snapshot()) === pose).toBe(true)
    // Allow several frames to pass without scrolling, including on a 30 Hz display.
    await page.waitForTimeout(250)
    expect(await snapshot() === pose).toBe(true)
  }
})

test("archive search and category filters reset together on mobile", async ({ page }) => {
  await page.setViewportSize({ width: 360, height: 800 })
  for (const [path, collection] of [["/projects", "projects"], ["/blog", "articles"], ["/stories", "stories"]]) {
    await visit(page, path)
    const toolbar = page.locator(".archive-toolbar")
    const input = toolbar.getByRole("textbox")
    const category = toolbar.getByRole("combobox")
    const results = page.locator(".archive-results").getByRole("status")
    const original = await results.innerText()
    const all = await category.innerText()
    await input.focus()
    await page.keyboard.press("Tab")
    await expect(category).toBeFocused()
    await category.press("End")
    await category.press("Enter")
    await expect(category).not.toHaveText(all)
    await input.fill("zzz-no-matches")
    await expect(results).toHaveText(/^0 /)
    await expect(page.getByRole("button", { name: "Clear filters" })).toHaveCount(0)
    await page.getByRole("button", { name: `Show all ${collection}` }).press("Enter")
    await expect(input).toBeFocused()
    await expect(input).toHaveValue("")
    await expect(category).toHaveText(all, { useInnerText: true })
    await expect(results).toHaveText(original, { useInnerText: true })
  }
})

test("Stories has its own menu entry and links back to Articles", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 })
  await visit(page, "/blog")
  const writing = page.getByRole("navigation", { name: "Writing" })
  await writing.getByRole("link", { name: "Stories" }).click()
  await expect(page).toHaveURL(/\/stories$/)
  await expect(writing.getByRole("link", { name: "Stories" })).toHaveAttribute("aria-current", "page")
  const open = page.getByRole("button", { name: "Open menu" })
  await open.press("Enter")
  const menu = page.getByRole("navigation", { name: "Mobile navigation" })
  await expect(menu.locator("[aria-current]")).toHaveAccessibleName("Stories")
  await page.keyboard.press("Escape")
  await expect(open).toBeFocused()
  await writing.getByRole("link", { name: "Articles" }).click()
  await expect(page).toHaveURL(/\/blog$/)
})

test("article contents collapse only on narrow screens and keep real chapter links", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 })
  await visit(page, "/blog/clario-ai-document-intelligence-workbench")
  const index = page.getByRole("navigation", { name: "Table of contents" })
  const toggle = index.getByRole("button", { name: "In this article" })
  const first = index.locator("a").first()
  await expect(first).toBeHidden()
  await toggle.press("Enter")
  await page.keyboard.press("Tab")
  await expect(first).toBeFocused()
  await first.press("Enter")
  await expect(page).toHaveURL(/#section-\d+$/)
  await toggle.press("Space")
  await expect(first).toBeHidden()
  await page.setViewportSize({ width: 1366, height: 900 })
  await expect(toggle).toBeHidden()
  await expect(first).toBeVisible()
  await expect(page.locator(".article-related a .journal-cover")).toHaveCount(2)
})

test("the music invitation remembers an explicit choice and can be previewed again", async ({ page }) => {
  await page.setViewportSize({ width: 360, height: 800 })
  await visit(page, "/")
  const prompt = page.getByRole("group", { name: "Start with music?" })
  await expect(prompt).toBeVisible()
  await expect(page.locator("audio")).not.toHaveAttribute("src")
  await prompt.getByRole("button", { name: "No, thanks" }).click()
  await expect(prompt).toBeHidden()
  await expect(page.locator("audio")).not.toHaveAttribute("src")
  await page.reload()
  await expect(page.locator(".editorial-preloader")).toHaveCount(0)
  await expect(prompt).toBeHidden()
  await visit(page, "/?music=ask")
  await expect(prompt).toBeVisible()
})

test("the music prompt stays available across screen sizes, scrolls and navigation", async ({ page }) => {
  await visit(page, "/#about")
  const prompt = page.getByRole("group", { name: "Start with music?" })
  for (const width of [1366, 768, 390, 320]) {
    await page.setViewportSize({ width, height: 800 })
    await page.evaluate(() => window.scrollBy(0, 350))
    await page.mouse.click(12, 300)
    await page.keyboard.press("Escape")
    await expect(prompt).toBeInViewport({ ratio: 1 })
  }
  await visit(page, "/contact")
  await expect(prompt).toBeVisible()
  await expect(page.locator("audio")).not.toHaveAttribute("src")
  await prompt.getByRole("button", { name: "No, thanks" }).click()
  await visit(page, "/")
  await expect(prompt).toBeHidden()
})

test("the invitation starts the same track controlled by the header speaker", async ({ page }) => {
  await visit(page, "/")
  const prompt = page.getByRole("group", { name: "Start with music?" })
  await prompt.getByRole("button", { name: "Play music" }).click()
  await expect(prompt).toBeHidden()
  const speaker = page.getByRole("button", { name: "Background music" })
  await expect(speaker).toHaveAttribute("aria-pressed", "true")
  await speaker.click()
  await expect(page.locator("audio")).toHaveJSProperty("paused", true)
  await expect(prompt).toBeHidden()
  await page.reload()
  await expect(prompt).toBeVisible()
})

test("background music is opt-in and the speaker pauses and resumes one track", async ({ page }) => {
  await page.addInitScript(() => {
    localStorage.setItem("portfolio_sound_profile", "retro")
    localStorage.setItem("sound_enabled", "true")
  })
  const requests: string[] = []
  page.on("request", request => {
    if (request.resourceType() === "media") requests.push(request.url())
  })
  await visit(page, "/")
  const speaker = page.getByRole("button", { name: "Background music" })
  const track = page.locator("audio")
  const position = () => track.evaluate((el: HTMLAudioElement) => el.currentTime)
  await expect(speaker).toHaveAttribute("aria-pressed", "false")
  await speaker.hover()
  await page.getByRole("switch", { name: "Dark mode" }).click()
  await expect(track).toHaveJSProperty("paused", true)
  expect(requests).toHaveLength(0)

  await speaker.click()
  await expect(speaker).toHaveAttribute("aria-pressed", "true")
  await expect(track).toHaveJSProperty("loop", true)
  await expect.poll(position).toBeGreaterThan(0.2)
  await speaker.press("Space")
  await expect(track).toHaveJSProperty("paused", true)
  const paused = await position()

  await page.setViewportSize({ width: 360, height: 800 })
  await speaker.press("Enter")
  await expect.poll(position).toBeGreaterThan(paused)
  await page.locator(".comic-header").getByRole("link", { name: "Contact" }).click()
  await expect(page).toHaveURL(/\/contact$/)
  await expect(track).toHaveJSProperty("paused", false)
  await speaker.click()
  await expect(speaker).toHaveAttribute("aria-pressed", "false")
  expect(await position()).toBeGreaterThan(paused)
  expect(new Set(requests).size).toBe(1)

  await page.reload()
  await expect(track).toHaveJSProperty("paused", true)
  await expect(track).not.toHaveAttribute("src")
})

test("a failed music request leaves the speaker off and allows a retry", async ({ page }) => {
  await page.route("**/audio/paper-skies.mp3", route => route.abort(), { times: 1 })
  await visit(page, "/blog")
  const speaker = page.getByRole("button", { name: "Background music" })
  await speaker.click()
  await expect(page.getByText("Couldn’t play the music. Try again.")).toBeVisible()
  await expect(speaker).toHaveAttribute("aria-pressed", "false")
  await speaker.click()
  await expect.poll(() => page.locator("audio").evaluate((el: HTMLAudioElement) => el.currentTime)).toBeGreaterThan(0)
  await speaker.click()
  await expect(speaker).toHaveAttribute("aria-pressed", "false")
})

test("a second tap cancels pending music and the same recording loops on resume", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 })
  let release!: () => void
  const pending = new Promise<void>(resolve => { release = resolve })
  await page.route("**/audio/paper-skies.mp3", async route => {
    await pending
    await route.continue()
  })
  await visit(page, "/")
  const speaker = page.getByRole("button", { name: "Background music" })
  const track = page.locator("audio")
  const requested = page.waitForRequest("**/audio/paper-skies.mp3")
  try {
    await speaker.click()
    await requested
    await speaker.click()
  } finally {
    release()
  }
  await expect(speaker).toHaveAttribute("aria-pressed", "false")
  await expect(track).toHaveJSProperty("paused", true)
  await expect(page.getByText("Couldn’t play the music. Try again.")).toHaveCount(0)
  await speaker.click()
  await expect.poll(() => track.evaluate((el: HTMLAudioElement) => el.currentTime)).toBeGreaterThan(0)
  await track.evaluate((el: HTMLAudioElement) => { el.currentTime = el.duration - 0.3 })
  await expect.poll(() => track.evaluate((el: HTMLAudioElement) => el.currentTime)).toBeLessThan(2)
  await expect(track).toHaveJSProperty("paused", false)
  await speaker.click()
})

test("detail links open without speculative segment requests", async ({ page }) => {
  // Run against next start to exercise Link prefetching, which is disabled in development.
  const prefetched: string[] = []
  page.on("request", request => {
    const { pathname } = new URL(request.url())
    if (/^\/(projects|blog|stories)\/[^/]+$/.test(pathname) && request.headers()["next-router-prefetch"]) {
      prefetched.push(pathname)
    }
  })

  for (const [archive, detail] of [
    ["/projects", ".project-case-study"],
    ["/blog", ".article-page"],
    ["/stories", ".story-reader"],
  ]) {
    await visit(page, archive)
    const link = page.locator(`main a[href^="${archive}/"]`).first()
    const href = await link.getAttribute("href")
    await link.hover()
    await link.click()
    await expect(page).toHaveURL(href!)
    await expect(page.locator(detail)).toBeVisible()
    expect(prefetched).toEqual([])
  }
})
