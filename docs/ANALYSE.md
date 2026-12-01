# Tiefenanalyse: Cucumber/Selenium-Tests gegen KoliBri – und wie dieses Repo sie realisiert

Stand: Dezember 2026 · Verifiziert gegen **@public-ui/components 4.6.0 (LTS)** mit
**Selenide 7.19.3**, **Cucumber-JVM 8.1.0**, **Selenium 4.54** und **Chrome 158**
(macOS ARM, headless) – alle Befunde in diesem Dokument sind **durch echte
WebDriver-Läufe in diesem Repository belegt** (8/8 Szenarien grün), nicht nur
durch DOM-Inspektion.

## 1. Ausgangslage

Beim Testen von KoliBri-Web-Components mit Selenium/Selenide stellen sich drei Fragen:

1. **Erreicht Selenium den Shadow DOM überhaupt?**
2. **Wie lässt sich der Komponentenzugriff kapseln, damit Tests lesbar und wartbar bleiben?**
3. **Welche Locator-Strategien bleiben stabil über Releases?**

Die Kurzfassung der Antworten: Ja (alle Shadow Roots sind offen), über eine
Hilfsklasse (`Kol`) und mit „Host-first“ (siehe §3).

## 2. Was KoliBri für End-to-End-Tests mitbringt (verifiziert)

| Eigenschaft | Befund (4.6.0) | Beleg im Repo |
| --- | --- | --- |
| Shadow Roots | Alle offen → `getShadowRoot()` / Selenide-`shadowCss()` funktionieren | Alle Tabellen-/Auswahl-Schritte |
| Host als Anker | `<kol-input-text id="vorname">` liegt im normalen DOM, behält `id`, `_label`, `_value`, `_checked`, `_touched` | `$("#vorname")`, Assertions auf Host-Attribute |
| Interne IDs | Generiert (z. B. `input-…`), ändern sich bei jedem Laden; `_id` seit v4 entfernt | Kein Test nutzt interne IDs |
| Fertig gerendert | Host trägt Klasse `hydrated` | `Kol.host(...)` wartet darauf |
| Öffentliche API | `getValue()`, `focus()` als async-Methoden am Host | `Kol.wert(...)` |
| XPath-Grenze | Unterhalb des Hosts funktioniert kein XPath; WebDriver nimmt im Shadow Root nur CSS | Steps nutzen CSS/ARIA im Shadow Root |

## 3. Die Lösung: „Host-first“ in drei Stufen

### Stufe 1 – Finden: immer über den Host

Der Host ist der einzige stabile Ankerpunkt. Zwei Muster haben sich bewährt:

- **ID/Test-ID am Host setzen** (`id="vorname"`) und mit `$("#vorname")` greifen.
- **Beschriftungssuche** über die im Shadow Root gerenderte `label[for]`: Die
  Hilfsklasse `Kol.feld("Vorname")` sucht per JavaScript den Host, dessen
  sichtbare Beschriftung übereinstimmt. Das funktioniert unabhängig davon, ob
  `_label` als Attribut oder als Property gesetzt ist.

### Stufe 2 – Prüfen: immer über den Host

- **Werte** über die öffentliche async-Methode `getValue()`.
  `executeJavaScript("return arguments[0].getValue()", host)` liefert den
  aufgelösten Wert, weil WebDriver laut W3C-Spezifikation auf das zurückgegebene
  Promise wartet – **verifiziert**: `Auswahl` → `"B"`, `Organisation` → `"O1"`,
  Checkbox → `true`.
- **Zustände** sind am Host als Attribute gespiegelt und lassen sich ohne
  Shadow-Zugriff prüfen: `_checked`, `_touched`, `_value`, `_label`, `_open`.
  Verifiziert: nach Host-Klick `$("#bestaetigung").shouldHave(attribute("_checked", "true"))`.
- Das `_value`-Attribut wird bei Nutzereingaben **nicht** von allen Komponenten
  aktuell gehalten (bei `kol-input-text` geschieht es, bei Auswahl-Komponenten
  nicht zuverlässig) – deshalb gilt: **Werte immer über `getValue()`**.

### Stufe 3 – Handeln: echte WebDriver-Aktionen am Host

Die async-Methoden der Komponente (`click()`, `focus()`) sind **kein Ersatz für
Nutzeraktionen**: Ein `click()` per JavaScript feuert auch bei verdeckten Elementen,
ein `focus()` schlägt bei unsichtbaren Feldern still fehl – Tests würden grün
bleiben, die rot sein müssten. Verifiziert funktionierende echte Aktionen:

- **Klick am Host**: trifft das innere Element (composited click durch den offenen
  Shadow Root) – Checkbox-Aktivierung, Button-Submit, Feld-Fokus.
- **Tippen**: Host fokussieren (Klick), dann `actions().sendKeys(...).perform()`.
  Verifiziert: `_value="Erika"` am Host nach Tastatureingabe.
- Die Hilfsklasse `Kol.fokusFeld(...)` prüft nach dem Host-Klick, ob der Fokus
  wirklich im inneren Element gelandet ist, und korrigiert sonst mit einem Klick
  auf das innere Element – robust gegen theme-abhängige Layouts (die Mitte des
  Hosts trifft nicht in jedem Theme das Eingabefeld).

### Wann doch Shadow DOM? (und wie)

Nur für Elemente, die der Host nicht exponiert – und dann ausschließlich nach
**nativen Tags und ARIA-Rollen**, niemals nach KoliBri-BEM-Klassen (`.kol-input`
usw. sind Teil des Theming-Vertrags und dürfen sich in Minor-Releases ändern):

| Fall | Locator (verifiziert) |
| --- | --- |
| `kol-select` wählen | `Kol.imShadow(host, "select").selectOption("Auswahl B")` – per **sichtbarem Text** |
| `kol-single-select` / `kol-combobox` Option | `[role='option']` per `exactText` anklicken |
| Tabellenzellen | `$$(shadowCss("td", "#demoliste"))` |
| Paginierung | Buttons mit deutschen `aria-label`s („Eine Seite weiter“) |
| Feldmeldung | `Kol.imShadow(beschriftung, "[role='alert']")` |

## 4. Verifizierte Fallstricke und 4.6-Besonderheiten

Diese Punkte weichen vom früheren Verhalten bzw. von allgemeinen Annahmen ab und
sind **grundiert durch Fehlschläge in diesem Setup**, die anschließend korrigiert wurden:

1. **Tabelle: Header-Zellen brauchen `key`.** In 4.6 liest die Tabelle den
   Zellinhalt über `row[header.key]`. Header nur mit `label` (wie in älteren
   Beispielen) ergeben leere Zeilen ohne `<td>`. Korrekt:
   `{ label: "Name", key: "name" }`.
2. **Tabelle rendert Zeilen asynchron.** Direkt nach dem Setzen von `_data`
   existieren leere `<tr>`-Platzhalter; die Zellen folgen. Selenides
   Standard-Warten (10 s) reicht aus – eigene Pausen sind unnötig.
3. **Feldmeldungen heißen `_msg`, nicht `_error`.** Struktur:
   `{ "_type": "error", "_description": "…" }` (JSON-Attribut), angezeigt wird
   erst bei `_touched`. Gerendert wird **kein** `kol-alert`, sondern ein Element
   mit `role="alert"` im Shadow Root des Feldes.
5. **Laufzeit-Props nur über Attribute.** JS-Property-Zuweisungen (`el._msg = …`)
   wirken nach dem Komponenten-Upgrade **nicht** mehr (die neue
   `BaseWebComponent`-Architektur liest Props aus Attributen/rawProps; Watcher
   laufen nicht auf Property-Sets). Für `app.js` heißt das: Feldfehler über
   `setAttribute("_msg", JSON.stringify({...}))` und `_touched` über
   `setAttribute`/`removeAttribute`. Zuweisungen **vor** dem
   Upgrade funktionieren weiterhin (so seedet `liste.js` die Tabelle).
6. **`kol-combobox` öffnet die Vorschlagsliste nicht per Klick.** Realistischer
   und verifiziert funktionierender Ablauf: Feld fokussieren → Begriff **tippen**
   → `ArrowDown` (öffnet die Liste) → Option per `[role=option]` klicken.
   Alternative: nach dem Tippen `Enter` wählt den Treffer direkt.
7. **`kol-select`-Optionswerte sind interne Indizes** (`"-0"`, `"-1"`, …):
   `selectByValue("XX")` schlägt fehl. Wählen per sichtbarem Text, Fachwert mit
   `getValue()` verifizieren (liefert `"A"`, `"B"` u. ä.).
8. **Paginierung der Tabelle**: rendert inline in den Tabellen-Shadow-Root
   (kein eigener `kol-pagination`-Host). Die aktive Seite ist per
   `aria-current="page"` markiert – allerdings am **umgebenden Element**, nicht
   am `<button>` selbst. Zusätzlich verlässlich: auf der letzten Seite ist der
   „Eine Seite weiter“-Button `disabled`.

## 5. Architektur dieses Repos und warum

- **Testanwendung als statischer Webstand ohne Bundler** (`app/`): nutzt dieselben
  Komponenten wie jede KoliBri-Anwendung, zeigt aber, dass die Teststrategie
  framework-unabhängig ist. KoliBri 4.6.0 LTS ist **versioniert eingecheckst**
  (`app/vendor/`), damit die Tests reproduzierbar laufen – inklusive Lizenztexten (EUPL-1.2).
- **Eingebetteter HTTP-Server** (`AppServer`): Web Components mit Modul-Scripts
  laden nicht zuverlässig über `file://`. Der Server startet einmal pro
  Testlauf über einen `LauncherSessionListener` auf einem freien Port.
- **KoliBri-Hilfsklasse `Kol`**: kapselt die drei Stufen aus §3; Step-Definitionen
  bleiben damit fachlich lesbar und der Komponentenzugriff zentral wartbar.
- **Fehlersonde** `window.__appFehler`: die Anwendungsseiten sammeln JS-Fehler,
  damit Tests nicht an Symptomen vorbeilaufen.

## 6. Grenzen und Hinweise

- Die Befunde beziehen sich auf **4.6.0 LTS**; insbesondere die Punkte in §4
  (Tabelle, `_msg`) sind versionsabhängig. Vor einem
  Major-Update die Suite einfach gegen die neue Version (`app/vendor` ersetzen) laufen lassen –
  genau dafür ist das Repo da.
- Das Klicken auf die Host-Mitte trifft das innere Eingabefeld im Default-Theme;
  bei anderen Themes kann die Mitte woanders liegen. `Kol.fokusFeld` gleicht das aus.
- Icon-Fonts: Die Seiten binden `kolicons/style.css` (KoliBri-eigener Font für
  Alert-, Sortier- und Aufklapp-Icons) und `codicon.css` (für `_icons`-Angaben wie
  bei Badges) aus `app/vendor/theme-default/assets/` ein; ohne diese Stylesheets
  zeigen Alerts/Auswahlfelder Platzhalter-Glyphen.
- Die Suite läuft bewusst **ohne** Headless-spezifische Tricks; sie läuft daher
  genauso sichtbar (`-Dselenide.headless=false`) und in CI.
