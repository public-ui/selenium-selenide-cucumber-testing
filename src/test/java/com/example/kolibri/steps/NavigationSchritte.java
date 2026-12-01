package com.example.kolibri.steps;

import com.example.kolibri.support.Kol;

import static com.codeborne.selenide.Condition.visible;
import static com.codeborne.selenide.Selenide.$;
import static com.codeborne.selenide.Selenide.open;

import io.cucumber.java.de.Angenommen;

/**
 * Navigationsschritte für die Referenzanwendung.
 */
public class NavigationSchritte {

	@Angenommen("die Formularseite ist geöffnet")
	public void formularseiteOeffnen() {
		open("/index.html");
		Kol.host("#vorname");
		$("kol-heading").shouldBe(visible);
	}

	@Angenommen("die Demoliste ist geöffnet")
	public void demolisteOeffnen() {
		open("/demo-liste.html");
		Kol.host("#demoliste");
		$("kol-heading").shouldBe(visible);
	}
}
