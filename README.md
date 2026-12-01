# KoliBri End-to-End-Testsetup: Cucumber/Gherkin + Selenide

Repräsentatives Referenz-Repository für Akzeptanztests gegen **echte KoliBri-Web-Components
(LTS 4.6.0)** mit **Cucumber (Gherkin, deutsch)** und **Selenide**. Es zeigt, wie
End-to-End-Tests KoliBri-Komponenten trotz Shadow DOM zuverlässig finden, bedienen
und prüfen (Host-first-Strategie).

> Die ausführliche technische Begründung und alle verifizierten DOM-Befunde stehen in
> [docs/ANALYSE.md](docs/ANALYSE.md). Die Werkzeugabwägung Selenide gegen Playwright ist in
> [docs/SELENIDE-VS-PLAYWRIGHT.md](docs/SELENIDE-VS-PLAYWRIGHT.md) dokumentiert.

## Ergebnis

8 Gherkin-Szenarien laufen grün gegen echte KoliBri-Komponenten in Chrome (headless) –
mit echten WebDriver-Klicks und Tastatureingaben, ohne Workarounds im Shadow DOM:

```
./mvnw test
# oder mit installiertem Maven:
mvn test
```

Abgedeckt sind typische Formular- und Listen-Interaktionen:

| Szenario | Komponenten | Zugriffsmuster |
| --- | --- | --- |
| Demo-Formular ausfüllen und absenden | `kol-input-text/email`, `kol-select`, `kol-single-select`, `kol-textarea`, `kol-input-checkbox`, `kol-button` | Host-Klick + Tastatur, `getValue()`, Host-Attribute |
| Auswahlfelder liefern den Fachwert | `kol-select`, `kol-single-select` | `selectOption` per sichtbarem Text, `[role=option]`, `getValue()` |
| Pflichtfelder validieren | Feldmeldungen | `_msg`/`_touched` am Host, `[role=alert]` im Shadow Root |
| Kontrollkästchen am Host bedienen | `kol-input-checkbox` | Host-Klick, `_checked`-Attribut prüfen |
| Demo-Liste lesen, blättern, filtern | `kol-table-stateful`, `kol-pagination`, `kol-combobox`, `kol-badge` | Tabellenzellen im Shadow Root, `aria-*`-Locatoren, Filter per Tastatur |

## Voraussetzungen

- **JDK 21** (Maven wird bei Bedarf vom Wrapper `./mvnw` automatisch geladen)
- **Google Chrome** (Standard-Browser; alternativ `-Dselenide.browser=firefox`)
- Die KoliBri-Komponenten liegen **versioniert im Repo** (`app/vendor/kolibri`, 4.6.0 LTS)
  – kein Netzbedarf für die Anwendung selbst. Nur der passende ChromeDriver wird von
  Selenium Manager automatisch geladen (einmalig, Internet nötig).

## Projektstruktur

```
├── app/                          # Die getestete Referenzanwendung (statisch, ohne Bundler)
│   ├── index.html                # Demo-Formular (kol-input-*, kol-select, kol-button …)
│   ├── demo-liste.html           # Tabelle + Badge + Combobox-Filter + Pagination
│   ├── app.js / liste.js         # Anwendungslogik über die öffentliche Host-API
│   └── vendor/kolibri/           # @public-ui/components@4.6.0 (EUPL-1.2), entpackt
│   └── vendor/theme-default/     # @public-ui/theme-default@4.6.0 + Codicons
├── src/test/java/com/example/kolibri/
│   ├── RunCucumberTest.java      # JUnit-Platform-Suite (Einstieg für mvn test)
│   ├── server/AppServer.java     # Eingebetteter HTTP-Server für app/
│   ├── server/TestUmgebung.java  # LauncherSessionListener: Server + Selenide-Config
│   ├── support/Kol.java          # KoliBri-Hilfsklasse (Host-first-Zugriffsmuster)
│   └── steps/                    # Step-Definitionen (deutsch: @Angenommen/@Wenn/@Dann)
└── src/test/resources/
    └── com/example/kolibri/features/  # Gherkin-Features (#language: de)
```

Die Testanwendung ist absichtlich ein **statischer Webstand ohne Bundler**: Sie nutzt
dieselben Komponenten wie jede KoliBri-Anwendung und zeigt, dass die Teststrategie
framework-unabhängig ist.

## Wie die Tests laufen

1. `TestUmgebung` startet einmalig einen eingebetteten HTTP-Server für `app/`
   (Web Components mit Modul-Scripts brauchen HTTP, kein `file://`).
2. Selenide öffnet Chrome (headless, 1366×900) und wartet via `.hydrated`-Klasse
   auf die fertige KoliBri-Hydration – keine festen Pausen.
3. Jedes Szenario öffnet die Seite neu (Grundlage-Schritt) und arbeitet danach
   ausschließlich mit echten Nutzerinteraktionen.

## Die Regeln in Kurzform (Host-first)

1. **Finden** über den Host im normalen DOM: `id`/`data-testid` setzen und nutzen,
   oder die sichtbare Beschriftung über `Kol.feld("Vorname")`.
2. **Prüfen** über den Host: Werte mit `getValue()` (`Kol.wert(...)`), Zustände über
   reflektierte Attribute (`_checked`, `_touched`, `_label`, `_value`).
3. **Handeln** mit echten WebDriver-Aktionen am Host: `click()` und
   `actions().sendKeys(...)` – die async-Methoden der Komponente sind kein Ersatz für
   Nutzeraktionen (sie umgehen Sichtbarkeits- und Verdecktheitsprüfungen).
4. **Shadow DOM** nur für Dinge, die der Host nicht anbietet (Optionen, Tabellenzellen,
   Meldungstexte) – und dort nur nach nativen Tags/ARIA-Rollen (`input`, `select`,
   `[role=option]`, `[role=alert]`, `td`), nie nach KoliBri-BEM-Klassen.

Beispiel aus den Step-Definitionen:

```java
// Tippen: Host fokussieren, echte Tastatur benutzen
Kol.eingeben("Vorname", "Erika");

// Wert über die öffentliche async-Methode lesen (WebDriver wartet auf das Promise)
assertEquals("B", String.valueOf(Kol.wert("Auswahl")));

// Shadow-Zugriff nur für die Auswahlliste
Kol.schattenAlle(Kol.feld("Organisation"), "[role='option']")
        .findBy(exactText("Organisation Eins"))
        .click();
```

## Bedienung

| Befehl | Wirkung |
| --- | --- |
| `./mvnw test` | Suite headless ausführen |
| `./mvnw test -Dselenide.headless=false` | Browser sichtbar öffnen (zum Zuschauen) |
| `./mvnw test -Dselenide.browser=firefox` | Mit Firefox statt Chrome |
| `./mvnw test -Dkolibri.timeout=20000` | Wartezeiten erhöhen (langsame Maschinen) |

Bei Fehlern legt Selenide Screenshots und Seitenquellen unter
`target/selenide-berichte/` ab. Die Anwendungsseiten schreiben JS-Fehler nach
`window.__appFehler` – hilfreich bei der Fehlersuche.

## CI

`.github/workflows/ci.yml` führt die Suite auf jedem Push unter Ubuntu mit
Temurin-JDK 21 und Chrome (headless) aus.

## Lizenz

Dieses Repository steht unter der **MIT-Lizenz** – uneingeschränkte Nutzung,
Veränderung und Weiterverbreitung sind erlaubt (siehe [LICENSE](LICENSE)).

Die eingechecksten KoliBri-Pakete unter `app/vendor/` (`@public-ui/components`,
`@public-ui/theme-default`) behalten ihre eigene Lizenz (**EUPL-1.2**,
Lizenztexte liegen bei). Eingebundene Icon-Fonts: Codicons (Microsoft
Corporation, MIT, Lizenztexte in ) und
der KoliBri-eigene Kolicons-Font.
