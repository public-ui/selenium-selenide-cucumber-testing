package com.example.kolibri.support;

import com.codeborne.selenide.Condition;
import com.codeborne.selenide.ElementsCollection;
import com.codeborne.selenide.Selenide;
import com.codeborne.selenide.SelenideElement;
import org.openqa.selenium.By;
import org.openqa.selenium.SearchContext;
import org.openqa.selenium.WebElement;

import java.util.List;

import static com.codeborne.selenide.Condition.cssClass;
import static com.codeborne.selenide.Selenide.$;
import static com.codeborne.selenide.Selenide.$$;
import static com.codeborne.selenide.Selenide.executeJavaScript;

/**
 * Kapselt den Zugriff auf KoliBri-Web-Components nach der
 * <strong>Host-first-Strategie</strong>:
 *
 * <ol>
 *   <li><strong>Finden:</strong> immer über den Host im normalen DOM (id, data-testid oder
 *       die sichtbare Beschriftung), niemals über generierte IDs oder BEM-Klassen im Shadow DOM.</li>
 *   <li><strong>Prüfen:</strong> Werte über die öffentliche Host-Methode {@code getValue()},
 *       Zustände über die am Host reflektierten Attribute ({@code _checked}, {@code _touched}, …).</li>
 *   <li><strong>Handeln:</strong> mit echten WebDriver-Aktionen am Host (Klick, Tastatur) –
 *       nur dort, wo der Host keine Aktion anbietet (z.&nbsp;B. Auswahllisten), wird in den
 *       Shadow DOM gegriffen – dann ausschließlich nach nativen Tags und ARIA-Rollen.</li>
 * </ol>
 *
 * <p>Alle Shadow Roots von KoliBri sind offen, das frühere {@code _id}-Attribut ist seit v4
 * entfernt. Eine Komponente ist fertig gerendert, sobald ihr Host die Klasse {@code hydrated}
 * trägt.</p>
 */
public final class Kol {

	/**
	 * Alle KoliBri-Hosts, die ein Formularfeld mit sichtbarer Beschriftung darstellen.
	 * Wird für die Beschriftungssuche per JavaScript verwendet.
	 */
	public static final String FELD_HOSTS = String.join(",",
			"kol-input-text", "kol-input-email", "kol-input-password", "kol-input-number",
			"kol-input-date", "kol-input-color", "kol-input-file", "kol-input-range",
			"kol-select", "kol-single-select", "kol-combobox", "kol-textarea",
			"kol-input-checkbox", "kol-input-radio");

	private static final String FELD_NACH_BESCHRIFTUNG = """
			const [gesucht, hostSelektoren] = arguments;
			const normalisiert = (text) => (text ?? '').replace(/[\\s*]+$/, '').trim();
			const hosts = [...document.querySelectorAll(hostSelektoren)];
			const gefunden = hosts.find((host) => {
			    const label = host.shadowRoot?.querySelector('label[for]');
			    if (!label) {
			        return false;
			    }
			    const beschriftung = normalisiert(label.innerText) || normalisiert(label.textContent);
			    return beschriftung === gesucht;
			});
			return gefunden ?? null;
			""";

	private static final String BUTTON_NACH_BESCHRIFTUNG = """
			const [gesucht, hostSelektoren] = arguments;
			const hosts = [...document.querySelectorAll(hostSelektoren)];
			const gefunden = hosts.find((host) => {
			    const ausloeser = host.shadowRoot?.querySelector('button, a');
			    const text = (ausloeser?.innerText ?? '').replace(/\\s+/g, ' ').trim();
			    return text === gesucht;
			});
			return gefunden ?? null;
			""";

	private Kol() {
	}

	/**
	 * Schaltfläche (kol-button, kol-button-link) über die sichtbare Beschriftung im Shadow Root.
	 */
	public static SelenideElement button(String beschriftung) {
		WebElement hostElement = Selenide.Wait().until(driver ->
				executeJavaScript(BUTTON_NACH_BESCHRIFTUNG, beschriftung, "kol-button,kol-button-link"));
		return $(hostElement).shouldHave(cssClass("hydrated"));
	}

	/**
	 * Host per CSS-Selektor; wartet bis zur fertigen Hydration.
	 */
	public static SelenideElement host(String cssSelektor) {
		return $(cssSelektor).shouldHave(cssClass("hydrated"));
	}

	/**
	 * Formularfeld über seine sichtbare Beschriftung im Shadow Root. Funktioniert unabhängig
	 * davon, ob {@code _label} als Attribut oder als Property gesetzt ist.
	 */
	public static SelenideElement feld(String beschriftung) {
		WebElement hostElement = Selenide.Wait().until(driver ->
				executeJavaScript(FELD_NACH_BESCHRIFTUNG, beschriftung, FELD_HOSTS));
		return $(hostElement).shouldHave(cssClass("hydrated"));
	}

	/**
	 * Element aus dem Shadow Root eines Hosts (eine Ebene). Nur native Tags/ARIA-Rollen verwenden,
	 * niemals KoliBri-BEM-Klassen (Theming-Vertrag).
	 */
	public static SelenideElement imShadow(SelenideElement host, String cssImShadow) {
		WebElement element = host.getShadowRoot().findElement(By.cssSelector(cssImShadow));
		return $(element);
	}

	/**
	 * Element aus dem Shadow Root eines per Beschriftung gefundenen Feldes.
	 */
	public static SelenideElement imShadow(String beschriftung, String cssImShadow) {
		return imShadow(feld(beschriftung), cssImShadow);
	}

	/**
	 * Alle Elemente aus dem Shadow Root eines Hosts (eine Ebene), z.&nbsp;B. alle Tabellenzellen
	 * oder alle Auswahloptionen.
	 */
	public static ElementsCollection schattenAlle(SelenideElement host, String cssImShadow) {
		List<WebElement> treffer = host.getShadowRoot().findElements(By.cssSelector(cssImShadow));
		return $$(treffer);
	}

	/**
	 * Fokussiert das innere Eingabeelement über einen echten WebDriver-Klick auf den Host.
	 * Falls das Theme den Fokus woanders landen lässt (z.&nbsp;B. auf dem Label), wird stattdessen
	 * das innere Element selbst angeklickt – beides sind echte Nutzerinteraktionen.
	 *
	 * @return der Host, damit mit {@code actions().sendKeys(...)} weitergetippt werden kann
	 */
	public static SelenideElement fokusFeld(String beschriftung) {
		SelenideElement host = feld(beschriftung);
		host.click();
		if (!fokusLiegtAufInneremElement(host)) {
			inneresEingabeelement(host).click();
		}
		return host;
	}

	/**
	 * Tippt einen Wert per echte Tastatureingabe in ein Feld (Host-first).
	 */
	public static void eingeben(String beschriftung, String wert) {
		SelenideElement host = fokusFeld(beschriftung);
		Selenide.actions().sendKeys(wert).perform();
		host.shouldNotBe(Condition.hidden);
	}

	/**
	 * Liest den fachlichen Wert über die öffentliche async-Methode {@code getValue()} des Hosts.
	 * Der WebDriver wartet laut W3C-Spezifikation automatisch auf das zurückgegebene Promise.
	 */
	public static Object wert(String beschriftung) {
		return wert(feld(beschriftung));
	}

	/**
	 * Liest den fachlichen Wert über {@code getValue()} eines beliebigen KoliBri-Hosts.
	 * Ein leerer Wert kommt als {@code null} zurück.
	 */
	public static Object wert(SelenideElement host) {
		return executeJavaScript("return arguments[0].getValue();", host);
	}

	private static boolean fokusLiegtAufInneremElement(SelenideElement host) {
		Boolean fokussiert = executeJavaScript("""
				const [host] = arguments;
				const aktiv = document.activeElement;
				return aktiv !== null && host.contains(aktiv) && aktiv !== host;
				""", host);
		return Boolean.TRUE.equals(fokussiert);
	}

	private static SelenideElement inneresEingabeelement(SelenideElement host) {
		SearchContext shadow = host.getShadowRoot();
		WebElement element = shadow.findElements(By.cssSelector("input, textarea, select")).stream()
				.findFirst()
				.orElseThrow(() -> new AssertionError("Kein natives Eingabeelement im Shadow Root gefunden: " + host));
		return $(element);
	}
}
