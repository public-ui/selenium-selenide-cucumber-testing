package com.example.kolibri.server;

import com.sun.net.httpserver.HttpExchange;
import com.sun.net.httpserver.HttpServer;

import java.io.IOException;
import java.io.InputStream;
import java.io.OutputStream;
import java.net.InetSocketAddress;
import java.net.URLDecoder;
import java.nio.charset.StandardCharsets;
import java.nio.file.Files;
import java.nio.file.Path;
import java.util.Map;
import java.util.concurrent.Executors;

/**
 * Statische Auslieferung der Referenzanwendung (Ordner {@code app/}) über einen
 * eingebetteten HTTP-Server. Der Server wird über den {@code LauncherSessionListener}
 * einmal vor allen Tests gestartet und danach wieder gestoppt – so ist die
 * Testanwendung Teil des Repositories und es ist keine externe Vorbereitung nötig.
 *
 * <p>Hinweis: Web-Components mit Modul-Scripts funktionieren nicht zuverlässig über
 * {@code file://}, deshalb wird bewusst ein echter HTTP-Server verwendet.</p>
 */
public final class AppServer {

	private static final Map<String, String> MIME_TYPEN = Map.ofEntries(
			Map.entry(".html", "text/html; charset=utf-8"),
			Map.entry(".js", "text/javascript; charset=utf-8"),
			Map.entry(".mjs", "text/javascript; charset=utf-8"),
			Map.entry(".css", "text/css; charset=utf-8"),
			Map.entry(".json", "application/json; charset=utf-8"),
			Map.entry(".svg", "image/svg+xml"),
			Map.entry(".ttf", "font/ttf"),
			Map.entry(".woff", "font/woff"),
			Map.entry(".woff2", "font/woff2"),
			Map.entry(".ico", "image/x-icon"),
			Map.entry(".png", "image/png"),
			Map.entry(".txt", "text/plain; charset=utf-8")
	);

	private static final Object LOCK = new Object();
	private static HttpServer server;
	private static int port = -1;
	private static Path wurzel;

	private AppServer() {
	}

	/** Findet das {@code app/}-Verzeichnis unabhängig vom Arbeitsverzeichnis ( surefire, IDE, CI ). */
	private static Path findeAppVerzeichnis() {
		Path aktuell = Path.of("").toAbsolutePath();
		while (aktuell != null) {
			Path kandidat = aktuell.resolve("app").resolve("index.html");
			if (Files.isRegularFile(kandidat)) {
				return aktuell.resolve("app");
			}
			aktuell = aktuell.getParent();
		}
		throw new IllegalStateException("app/index.html wurde ab dem Arbeitsverzeichnis nicht gefunden.");
	}

	public static synchronized void start() {
		if (server != null) {
			return;
		}
		try {
			wurzel = findeAppVerzeichnis().toAbsolutePath().normalize();
			server = HttpServer.create(new InetSocketAddress("127.0.0.1", 0), 0);
			server.createContext("/", AppServer::ausliefern);
			server.setExecutor(Executors.newFixedThreadPool(2));
			server.start();
			port = server.getAddress().getPort();
			System.out.printf("[AppServer] Referenzanwendung läuft unter http://127.0.0.1:%d/%n", port);
		} catch (IOException e) {
			throw new IllegalStateException("Der eingebaute HTTP-Server konnte nicht gestartet werden.", e);
		}
	}

	public static synchronized void stop() {
		if (server != null) {
			server.stop(0);
			server = null;
			port = -1;
		}
	}

	public static synchronized String basisUrl() {
		if (server == null) {
			throw new IllegalStateException("Der AppServer läuft nicht.");
		}
		return "http://127.0.0.1:" + port;
	}

	private static void ausliefern(HttpExchange tausch) throws IOException {
		try {
			String pfad = URLDecoder.decode(tausch.getRequestURI().getPath(), StandardCharsets.UTF_8);
			if (pfad.endsWith("/")) {
				pfad = pfad + "index.html";
			}
			Path ziel = wurzel.resolve(pfad.substring(1)).normalize();
			if (!ziel.startsWith(wurzel) || !Files.isRegularFile(ziel)) {
				antwort(tausch, 404, "text/plain; charset=utf-8", "Nicht gefunden: " + pfad);
				return;
			}
			String endung = pfad.substring(pfad.lastIndexOf('.') + 1).toLowerCase();
			String mime = MIME_TYPEN.get("." + endung);
			if (mime == null) {
				mime = "application/octet-stream";
			}
			tausch.getResponseHeaders().set("Content-Type", mime);
			// Kolidiert sonst mit laufenden Komponenten-Updates beim Iterieren
			tausch.getResponseHeaders().set("Cache-Control", "no-store");
			tausch.sendResponseHeaders(200, Files.size(ziel));
			try (InputStream rein = Files.newInputStream(ziel); OutputStream raus = tausch.getResponseBody()) {
				rein.transferTo(raus);
			}
		} finally {
			tausch.close();
		}
	}

	private static void antwort(HttpExchange tausch, int status, String mime, String text) throws IOException {
		byte[] bytes = text.getBytes(StandardCharsets.UTF_8);
		tausch.getResponseHeaders().set("Content-Type", mime);
		tausch.sendResponseHeaders(status, bytes.length);
		try (OutputStream raus = tausch.getResponseBody()) {
			raus.write(bytes);
		}
	}
}
