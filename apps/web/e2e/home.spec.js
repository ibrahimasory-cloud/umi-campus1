import { expect, test } from "@playwright/test";

test("le français est la langue initiale et le choix de l’anglais persiste", async ({
  page,
}) => {
  await page.goto("/");
  const language = page.getByRole("combobox");
  await expect(language).toHaveAccessibleName("Paramètres de langue");
  await expect(language).toHaveValue("fr");
  await expect(page.getByRole("heading", { level: 1 })).toContainText(
    "Bienvenue sur",
  );
  await language.selectOption("en");
  await expect(page.locator("html")).toHaveAttribute("lang", "en");
  await expect(language).toHaveAccessibleName("Language settings");
  await expect(page.getByRole("heading", { level: 1 })).toContainText(
    "Welcome to",
  );
  await page.reload();
  await expect(language).toHaveValue("en");
  await page.getByRole("button", { name: /Student space/ }).click();
  await expect(page.getByRole("dialog")).toContainText("transcript");
  await page.getByRole("button", { name: "Close" }).click();
  await language.selectOption("fr");
  await expect(page.locator("html")).toHaveAttribute("lang", "fr");
});

test("le choix de langue fonctionne même si le stockage est bloqué", async ({
  page,
}) => {
  await page.addInitScript(() => {
    Object.defineProperty(globalThis, "localStorage", {
      get() {
        throw new Error("Storage disabled");
      },
    });
  });
  await page.goto("/");
  await page.getByRole("combobox").selectOption("en");
  await expect(page.getByRole("button", { name: "Help centre" })).toBeVisible();
});

test("chaque fiche est accessible au clavier et rend le focus à sa fermeture", async ({
  page,
}) => {
  await page.goto("/");
  for (const [title, detail] of [
    ["Espace étudiant", "justificatif"],
    ["Espace enseignant", "valider l’appel"],
    ["Administration", "Seul le comptable"],
  ]) {
    const card = page.getByRole("button", {
      name: title + " Voir les services",
    });
    await card.focus();
    await page.keyboard.press("Enter");
    const panel = page.getByRole("dialog", { name: title });
    await expect(panel).toContainText(detail);
    await page.keyboard.press("Escape");
    await expect(panel).toBeHidden();
    await expect(card).toBeFocused();
  }
});

test("l’aide fonctionne sur un petit écran tactile", async ({ browser }) => {
  const page = await browser.newPage({
    viewport: { width: 320, height: 568 },
    hasTouch: true,
  });
  await page.goto("/");
  await page.getByRole("button", { name: "Centre d’aide" }).tap();
  await page.getByText("Comment changer de langue ?").tap();
  await expect(page.getByText(/Utilisez le menu/)).toBeVisible();
  await page.getByRole("button", { name: "Fermer" }).tap();
  await expect(page.getByRole("dialog")).toBeHidden();
  await page.close();
});

test("la photo couvre tout le bandeau derrière le titre", async ({ page }) => {
  await page.goto("/");
  const photo = page.locator(".campus");
  await photo.evaluate((image) => image.decode());
  await expect(photo).toHaveCSS("object-fit", "cover");
  for (const width of [320, 390, 736, 768, 1024, 1440, 1920]) {
    await page.setViewportSize({ width, height: 900 });
    const banner = await page.locator(".hero").boundingBox();
    expect(banner).toMatchObject({ x: 0, width });
    expect(await photo.boundingBox()).toEqual(banner);
    await expect(photo).toHaveCSS("mask-image", "none");
  }
});

test("les deux langues tiennent sur mobile, tablette et ordinateur", async ({
  page,
}) => {
  await page.goto("/");
  await page.getByRole("combobox").waitFor();
  await page.evaluate(() => globalThis.document.fonts.ready);
  for (const width of [320, 390, 768, 1024, 1440]) {
    await page.setViewportSize({ width, height: 800 });
    for (const language of ["fr", "en"]) {
      await page.getByRole("combobox").selectOption(language);
      await expect(page.locator("html")).toHaveAttribute("lang", language);
      await expect(page.getByRole("region").getByRole("button")).toHaveCount(3);
      expect(
        await page.evaluate(
          () => globalThis.document.documentElement.scrollWidth,
        ),
      ).toBe(width);
    }
  }
});
