# Reflexion: Selenide beibehalten oder auf Playwright umstellen?

Werkzeugabwägung für End-to-End-Tests gegen KoliBri-Web-Components. Sie beantwortet die Frage,
ob die Akzeptanztests wie im Referenz-Setup mit **Selenium/Selenide** umgesetzt
oder komplett auf **Playwright** umgestellt werden sollten.

**Kurzfassung:** Bei Selenium/Selenide bleiben. Die Suite nicht
big-bang-umstellen. Playwright als beobachtete Option mit klaren Auslösern
führen – ohne Handlungsbedarf heute. Die Empfehlung gilt für den Stand
KoliBri 4.6 LTS (verifiziert in diesem Repository, siehe [ANALYSE.md](ANALYSE.md)).

## 1. Warum der Hauptvorteil von Playwright hier kaum mehr trägt

Das stärkste Playwright-Argument ist, dass es offene Shadow Roots automatisch
durchdringt und über die Barrierefreiheit lociert (`getByRole`, `getByLabel`).
Genau dieses Problem ist gelöst: Das Referenz-Setup belegt, dass Selenide mit
`shadowCss()`, `getShadowRoot()` und rollenbasierten Selektoren alle kritischen
Fälle abdeckt – Formularfelder, Auswahllisten, Tabellen, Paginierung und
Feldmeldungen, alles 8/8 grün gegen echte KoliBri-Komponenten.

Der Robustheits-Vorsprung ist außerdem kleiner als er klingt: Die Steps im Repo
nutzen bereits `[role='option']`, `[role='alert']`, `aria-label` und `_label` am
Host – dieselbe Stabilitätsidee wie Playwrights Rollen-Locatoren. Die Bruchstellen,
die in KoliBri 4.6 tatsächlich aufgetreten sind (Tabellen-Header brauchen `key`,
Feldmeldung heißt `_msg` statt `_error`), liegen in der
Komponenten-API und hätten jeden Werkzeugwechsel gleichermaßen getroffen; der
Korrekturaufwand war jeweils eine Locator-Zeile.

## 2. Was für den Verbleib bei Selenium/Selenide spricht

- **Inkrementelle Umstellung:** Die Host-first-Muster liegen gebündelt in der
  `Kol`-Hilfsklasse; Szenarien lassen sich Schritt für Schritt darauf umstellen
  und jederzeit zurückrollen.
- **Team und Standard:** WebDriver ist W3C-Standard mit reifer Grid-Infrastruktur;
  bestehendes Selenium-Wissen und Grid-Tooling bleiben nutzbar.
- **Playwright for Java ist zweitrangig:** gepflegt und funktional vollständig,
  aber gegenüber der TypeScript-Welt nachrangig bei Doku, Beispielen und Ökosystem;
  Runner- und Cucumber-Verdrahtung muss man selbst bauen.
- **Geschwindigkeit ist kein starkes Argument:** Die acht Szenarien des Referenz-
  Setups laufen inklusive Browserstart in rund drei Sekunden. Playwrights Tempo
  spielt erst bei sehr großen Suiten mit hohem Parallelisierungsdruck eine Rolle.

## 3. Wo Playwright ehrlicherweise punktet

Fairerweise gehört in die Abwägung:

- Eingebaute Auto-Waits mit hervorragender Fehlerdiagnose (Trace Viewer,
  Screenshots/Videos pro Schritt).
- Versionierte, mitgelieferte Browser-Builds: deterministisch, aber auch eigene
  Binary-Verwaltung.
- Echtes WebKit für Safari-Nähe (nicht identisch mit dem echten Safari).
- Netzwerk-Interception und moderneres Parallelisierungsmodell (Contexts statt
  Session pro Worker).
- KoliBri selbst testet mit Playwright – gegen die Komponenten von morgen
  laufen dort früher Warnungen auf.

## 4. Entscheidungskriterien für die abschließende Empfehlung

Die Werkzeugfrage hängt weniger vom Werkzeug ab als von drei Größen:

| Kriterium | spricht für Selenide | spricht für Playwright |
| --- | --- | --- |
| Suite-Größe | groß, aktiv gepflegt | klein / Neuaufbau ohnehin geplant |
| Team | Selenium-tief | jung, TS-affin, wenig Selenium-Last |
| Anlass | bestehende Suite läuft stabil | kompletter Stack-Neuaufbau, Trace-/Video-Debugging nötig, WebKit-Pflicht, ein Werkzeug für Komponenten- und E2E-Tests |

Für den hier betrachteten Fall trifft die linke Spalte zu. Ein Wechsel lohnt erst, wenn ein
eigenener Anlass hinzukommt – nicht wegen des Shadow DOM, denn der ist gelöst.

## 5. Der Absicherungs-Move: Zugriffsregeln als interne Schnittstelle

Unabhängig von dieser Entscheidung behandelt das Repo die Zugriffsregeln der
Klasse `Kol` als interne Schnittstelle: Step-Definitionen reden ausschließlich
mit `Kol`, nie direkt mit Selenide. Konsequenz: Ein späterer Wechsel zu Playwright
wäre eine lokale Entscheidung über eine Modulgrenze – die Gherkin-Szenarien als
fachlicher Vermögenswert überleben jeden Werkzeugwechsel.

## 6. Formulierungsvorschlag für die Empfehlung

> „Selenide ist die risikoärmere, belegbar funktionierende
> Lösung (8/8 Szenarien gegen KoliBri 4.6 LTS verifiziert). Playwright bleibt
> eine beobachtete Option mit klaren Auslösern (Stack-Neuaufbau, WebKit-Pflicht,
> Trace-basiertes Debugging als Teamanforderung), aber ohne Handlungsbedarf
> heute. Die Entkopplung der Step-Definitionen von Selenide über die Klasse
> `Kol` hält einen späteren Wechsel dauerhaft offen.“

Empfohlener Prüfturnus: die Suite alle zwei Jahre gegen die neue KoliBri-Version
laufen lassen (`app/vendor` tauschen) und erst dann über Werkzeuge nachdenken –
nicht umgekehrt.
