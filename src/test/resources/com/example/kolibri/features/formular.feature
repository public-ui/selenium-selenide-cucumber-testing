#language: de
Funktionalität: Demo-Formular absenden
  Als Nutzerin oder Nutzer möchte ich das Demo-Formular ausfüllen und absenden,
  damit meine Angaben korrekt erfasst werden.

  Die Schritte demonstrieren die Host-first-Strategie für KoliBri-Web-Components:
  Finden und Prüfen über den Host, Handeln mit echten WebDriver-Aktionen,
  Shadow-Zugriff nur für Auswahllisten und Meldungstexte.

  Grundlage:
  Angenommen die Formularseite ist geöffnet

  Szenario: Vollständiges Formular absenden und Erfolgsmeldung erhalten
    Wenn ich in das Feld "Vorname" den Wert "Erika" eingebe
    Und ich in das Feld "Nachname" den Wert "Mustermann" eingebe
    Und ich in das Feld "E-Mail" den Wert "erika.mustermann@beispiel.de" eingebe
    Und ich im Auswahlfeld "Auswahl" die Option "Auswahl B" wähle
    Und ich im Aufklappfeld "Organisation" die Option "Organisation Eins" auswähle
    Und ich in das Feld "Nachricht" den Wert "Demo-Nachricht" eingebe
    Und ich das Kontrollkästchen "Demo-Bedingungen akzeptieren" aktiviere
    Und ich den Button "Absenden" anklicke
    Dann sehe ich die Statusmeldung "Formular gesendet" vom Typ "success"
    Und die Statusmeldung enthält den Text "Erika Mustermann"
    Und die Statusmeldung enthält den Text "Auswahl B"
    Und die Statusmeldung enthält den Text "Organisation Eins"

  Szenario: Auswahlfelder liefern den fachlichen Wert
    Wenn ich im Auswahlfeld "Auswahl" die Option "Auswahl B" wähle
    Dann liefert das Feld "Auswahl" den Wert "B"
    Wenn ich im Aufklappfeld "Organisation" die Option "Organisation Eins" auswähle
    Dann liefert das Feld "Organisation" den Wert "O1"

  Szenario: Absenden ohne Pflichtfelder zeigt Feldfehler
    Wenn ich den Button "Absenden" anklicke
    Dann sehe ich die Statusmeldung "Bitte prüfen Sie Ihre Eingaben" vom Typ "error"
    Und zeigt das Feld "Vorname" die Meldung "Eingabe ist erforderlich"
    Und ist das Feld "Vorname" als bearbeitet markiert
    Und zeigt das Feld "Nachname" die Meldung "Eingabe ist erforderlich"

  Szenario: Kontrollkästchen am Host bedienen und Zustand über das Host-Attribut prüfen
    Wenn ich das Kontrollkästchen "Demo-Bedingungen akzeptieren" aktiviere
    Dann ist am Feld "Demo-Bedingungen akzeptieren" das Attribut "_checked" auf "true" gesetzt
    Und liefert das Kontrollkästchen "Demo-Bedingungen akzeptieren" den Wert "true"
    Wenn ich das Kontrollkästchen "Demo-Bedingungen akzeptieren" deaktiviere
    Dann ist am Feld "Demo-Bedingungen akzeptieren" das Attribut "_checked" nicht mehr auf "true" gesetzt
