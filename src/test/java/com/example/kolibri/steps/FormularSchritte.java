package com.example.kolibri.steps;

import com.codeborne.selenide.SelenideElement;
import com.example.kolibri.support.Kol;

import io.cucumber.java.de.Dann;
import io.cucumber.java.de.Und;
import io.cucumber.java.de.Wenn;

import static com.codeborne.selenide.Condition.attribute;
import static com.codeborne.selenide.Condition.exactText;
import static com.codeborne.selenide.Condition.text;
import static com.codeborne.selenide.Condition.visible;
import static com.codeborne.selenide.Selenide.$;
import static org.junit.jupiter.api.Assertions.assertEquals;

/**
 * Schritte für das Demo-Formular. Sie zeigen bewusst die verschiedenen Zugriffsmuster:
 *
 * <ul>
 *   <li>Host-first: Klick und Tastatur am Host, Zustände über Host-Attribute,</li>
 *   <li>Shadow-Zugriff nur für Auswahllisten und Meldungstexte,</li>
 *   <li>Werte über die öffentliche Host-Methode {@code getValue()}.</li>
 * </ul>
 */
public class FormularSchritte {

	// ---------- Eingaben ----------

	@Wenn("ich in das Feld {string} den Wert {string} eingebe")
	public void wertInFeldEingeben(String beschriftung, String wert) {
		Kol.eingeben(beschriftung, wert);
	}

	@Wenn("ich im Auswahlfeld {string} die Option {string} wähle")
	public void optionImAuswahlfeldWaehlen(String beschriftung, String option) {
		SelenideElement host = Kol.feld(beschriftung);
		// kol-select enthält ein natives <select>; Wert per sichtbarem Text wählen,
		// da die value-Attribute der Optionen interne Indizes sind.
		Kol.imShadow(host, "select").selectOption(option);
	}

	@Wenn("ich im Aufklappfeld {string} die Option {string} auswähle")
	public void optionImAufklappfeldWaehlen(String beschriftung, String option) {
		// kol-single-select / kol-combobox enthalten kein <select>:
		// Feld öffnen, dann die Option per [role=option] und sichtbarem Text anklicken.
		SelenideElement host = Kol.feld(beschriftung);
		host.click();
		Kol.schattenAlle(host, "[role='option']")
				.findBy(exactText(option))
				.click();
	}

	@Wenn("ich das Kontrollkästchen {string} aktiviere")
	public void kontrollkaestchenAktivieren(String beschriftung) {
		Kol.feld(beschriftung).click();
	}

	@Wenn("ich das Kontrollkästchen {string} deaktiviere")
	public void kontrollkaestchenDeaktivieren(String beschriftung) {
		Kol.feld(beschriftung).click();
	}

	@Wenn("ich den Button {string} anklicke")
	public void buttonAnklicken(String beschriftung) {
		Kol.button(beschriftung).click();
	}

	// ---------- Werte und Zustände prüfen ----------

	@Dann("liefert das Feld {string} den Wert {string}")
	public void feldLiefertWert(String beschriftung, String erwartet) {
		assertEquals(erwartet, String.valueOf(Kol.wert(beschriftung)));
	}

	@Dann("liefert das Kontrollkästchen {string} den Wert {string}")
	public void kontrollkaestchenLiefertWert(String beschriftung, String erwartet) {
		Object wert = Kol.wert(Kol.feld(beschriftung));
		assertEquals(Boolean.parseBoolean(erwartet), Boolean.TRUE.equals(wert));
	}

	@Dann("ist am Feld {string} das Attribut {string} auf {string} gesetzt")
	public void attributIstGesetzt(String beschriftung, String attribut, String wert) {
		Kol.feld(beschriftung).shouldHave(attribute(attribut, wert));
	}

	@Dann("ist am Feld {string} das Attribut {string} nicht mehr auf {string} gesetzt")
	public void attributIstNichtGesetzt(String beschriftung, String attribut, String wert) {
		Kol.feld(beschriftung).shouldNotHave(attribute(attribut, wert));
	}

	@Dann("ist das Feld {string} als bearbeitet markiert")
	public void feldIstBearbeitet(String beschriftung) {
		Kol.feld(beschriftung).shouldHave(attribute("_touched", "true"));
	}

	// ---------- Formular-Antworten prüfen ----------

	@Dann("sehe ich die Statusmeldung {string} vom Typ {string}")
	public void statusmeldungSehen(String label, String typ) {
		$("#statusbereich").$("kol-alert")
				.shouldBe(visible)
				.shouldHave(attribute("_label", label), attribute("_type", typ));
	}

	@Dann("die Statusmeldung enthält den Text {string}")
	public void statusmeldungEnthaelt(String textteil) {
		$("#statusbereich").shouldHave(text(textteil));
	}

	@Dann("zeigt das Feld {string} die Meldung {string}")
	public void feldmeldungSehen(String beschriftung, String meldung) {
		// Die Feldmeldung rendert im Shadow Root des Eingabefeldes als Element mit Rolle "alert".
		Kol.imShadow(beschriftung, "[role='alert']").shouldHave(text(meldung));
	}
}
