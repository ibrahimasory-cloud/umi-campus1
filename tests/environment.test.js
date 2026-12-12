import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import test from "node:test";

for (const [langue, mois, separateur] of [
  ["fr", "février", ","],
  ["en", "February", "."],
]) {
  test(`Node prend en charge les dates et les nombres en ${langue}`, () => {
    const calendrier = new Intl.DateTimeFormat(langue, {
      month: "long",
      timeZone: "UTC",
    });
    assert.equal(calendrier.format(Date.UTC(2026, 1, 1)), mois);
    assert.equal(
      new Intl.NumberFormat(langue).format(12.5),
      `12${separateur}5`,
    );
  });
}

test("Git exclut les secrets et documents locaux et accepte les modèles publics", () => {
  // Les chemins sont fictifs. Aucun fichier confidentiel n'est créé ou lu.
  const prives = [
    ".env",
    "apps/api/.env.local",
    "apps/api/.env.production",
    "certificats/serveur.key",
    "uploads/justificatif.jpg",
    "private-data/releves/semestre.pdf",
    "backups/etudiants.sql",
  ];
  const publics = ["apps/api/.env.example", "package-lock.json"];
  const ignores = execFileSync(
    "git",
    ["check-ignore", "--no-index", "--stdin"],
    {
      encoding: "utf8",
      input: [...prives, ...publics, ""].join("\n"),
    },
  );
  assert.deepEqual(ignores.trim().split(/\r?\n/), prives);
});
