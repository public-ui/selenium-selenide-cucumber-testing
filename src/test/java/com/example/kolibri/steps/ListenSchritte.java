package com.example.kolibri.steps;

import com.example.kolibri.support.Kol;

import io.cucumber.java.de.Dann;
import io.cucumber.java.de.Wenn;
import org.openqa.selenium.Keys;

import static com.codeborne.selenide.CollectionCondition.size;
import static com.codeborne.selenide.Condition.attribute;
import static com.codeborne.selenide.Condition.exactText;
import static com.codeborne.selenide.Condition.text;
import static com.codeborne.selenide.Condition.visible;
import static com.codeborne.selenide.Selectors.shadowCss;
import static com.codeborne.selenide.Selenide.$;
import static com.codeborne.selenide.Selenide.$$;
import static com.codeborne.selenide.Selenide.actions;
import static org.junit.jupiter.api.Assertions.assertTrue;

/**
 * Schritte für die Demo-Liste: Tabellenzellen im Shadow Root, Badge am Host,
 * Filter über kol-combobox und Blättern in der paginierten Tabelle.
 */
public class ListenSchritte {

	@Dann("enthält die Tabelle {string} die Zeile mit {string}")
	public void tabelleEnthaeltZeile(String tabellenId, String text) {
		// Tabellenzellen liegen im Shadow Root der Tabelle; der Inhalt ist Text.
		$$(shadowCss("td", "#" + tabellenId))
				.findBy(exactText(text))
				.shouldBe(visible);
	}

	@Dann("enthält die Tabelle {string} nicht die Zeile mit {string}")
	public void tabelleEnthaeltZeileNicht(String tabellenId, String text) {
		$$(shadowCss("td", "#" + tabellenId))
				.filterBy(exactText(text))
				.shouldHave(size(0));
	}

	@Dann("sind in der Tabelle {string} genau {int} Zeilen sichtbar")
	public void tabellenZeilenZaehlen(String tabellenId, int anzahl) {
		$$(shadowCss("tbody tr", "#" + tabellenId)).shouldHave(size(anzahl));
	}

	@Wenn("ich in der Tabelle {string} zur nächsten Seite blättere")
	public void naechsteSeite(String tabellenId) {
		// Die Paginierung wird inline in den Shadow Root der Tabelle gerendert;
		// die Steuerelemente sind native Buttons mit deutschen ARIA-Beschriftungen.
		$$(shadowCss("button", "#" + tabellenId))
				.findBy(attribute("aria-label", "Eine Seite weiter"))
				.click();
	}

	@Dann("ist in der Tabelle {string} die Seite {string} aktiv")
	public void seiteIstAktiv(String tabellenId, String seite) {
		// Die aktive Seite markiert KoliBri mit aria-current="page" am umgebenden Element;
		// auf der letzten Seite ist zugleich der Weiter-Knopf deaktiviert.
		$(shadowCss("div[aria-current='page']", "#" + tabellenId)).shouldHave(text(seite));
		$$(shadowCss("button", "#" + tabellenId))
				.findBy(attribute("aria-label", "Eine Seite weiter"))
				.shouldHave(attribute("disabled"));
	}

	@Wenn("ich im Statusfilter die Option {string} wähle")
	public void statusfilterSetzen(String option) {
		// kol-combobox: Feld fokussieren, Begriff tippen, dann mit Pfeil-ab die
		// Vorschlagsliste öffnen und die Option per [role=option] anklicken.
		var host = Kol.fokusFeld("Statusfilter");
		actions().sendKeys(option).perform();
		actions().sendKeys(Keys.ARROW_DOWN).perform();
		Kol.schattenAlle(host, "[role='option']")
				.findBy(exactText(option))
				.shouldBe(visible)
				.click();
	}

	@Dann("ist der Statusfilter geleert")
	public void statusfilterGeleert() {
		Object wert = Kol.wert("Statusfilter");
		assertTrue(wert == null || String.valueOf(wert).isEmpty(), "Erwartet leeren Filter, erhalten: " + wert);
	}

	@Dann("sehe ich das Badge {string}")
	public void badgeSehen(String label) {
		// kol-badge liegt im normalen DOM der Seite; die Beschriftung steht am Host-Attribut _label.
		$("#statusbadges").$$("kol-badge")
				.findBy(attribute("_label", label))
				.shouldBe(visible);
	}
}
