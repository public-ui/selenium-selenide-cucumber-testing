package com.example.kolibri.server;

import com.codeborne.selenide.Configuration;
import com.codeborne.selenide.Selenide;
import org.junit.platform.launcher.LauncherSession;
import org.junit.platform.launcher.LauncherSessionListener;
import org.openqa.selenium.chrome.ChromeOptions;

/**
 * Startet und stoppt die komplette Testumgebung einmal pro JUnit-Launcher-Session:
 *
 * <ul>
 *   <li>eingebetteten AppServer für die Referenzanwendung,</li>
 *   <li>Selenide-Konfiguration (Browser, Wartezeiten, Basis-URL).</li>
 * </ul>
 *
 * <p>Die Klasse wird über {@code META-INF/services} automatisch geladen – im Testcode
 * taucht sie nirgends explizit auf.</p>
 */
public class TestUmgebung implements LauncherSessionListener {

	@Override
	public void launcherSessionOpened(LauncherSession session) {
		AppServer.start();

		Configuration.baseUrl = AppServer.basisUrl();
		Configuration.browser = System.getProperty("selenide.browser", "chrome");
		Configuration.headless = Boolean.parseBoolean(System.getProperty("selenide.headless", "true"));
		Configuration.browserSize = "1366x900";
		// KoliBri rendert asynchron (Stencil/Hydration); 10 s reichen auch auf langsamen CI-Maschinen
		Configuration.timeout = Long.getLong("kolibri.timeout", 10_000);
		Configuration.pageLoadTimeout = 30_000;
		Configuration.reportsFolder = "target/selenide-berichte";
		Configuration.downloadsFolder = "target/selenide-downloads";
		Configuration.screenshots = true;
		Configuration.savePageSource = true;

		// Stabilere Chrome-Startoptionen (lokal und in CI)
		Configuration.browserCapabilities.merge(new ChromeOptions()
				.addArguments("--remote-allow-origins=*", "--disable-search-engine-choice-screen"));
	}

	@Override
	public void launcherSessionClosed(LauncherSession session) {
		Selenide.closeWebDriver();
		AppServer.stop();
	}
}
