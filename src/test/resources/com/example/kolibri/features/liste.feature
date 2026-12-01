#language: de
Funktionalität: Demo-Liste durchsuchen
  Als Nutzerin oder Nutzer möchte ich Listeneinträge durchblättern
  und nach Status filtern.

  Grundlage:
  Angenommen die Demoliste ist geöffnet

  Szenario: Erste Seite der Demo-Liste lesen
    Dann enthält die Tabelle "demoliste" die Zeile mit "Erika Mustermann"
    Und enthält die Tabelle "demoliste" die Zeile mit "Max Beispiel"
    Und enthält die Tabelle "demoliste" nicht die Zeile mit "Ben Fake"
    Und sind in der Tabelle "demoliste" genau 10 Zeilen sichtbar

  Szenario: Zur zweiten Seite blättern
    Wenn ich in der Tabelle "demoliste" zur nächsten Seite blättere
    Dann ist in der Tabelle "demoliste" die Seite "2" aktiv
    Und enthält die Tabelle "demoliste" die Zeile mit "Ben Fake"
    Und enthält die Tabelle "demoliste" nicht die Zeile mit "Erika Mustermann"

  Szenario: Liste über den Statusfilter einschränken
    Wenn ich im Statusfilter die Option "Erledigt" wähle
    Dann enthält die Tabelle "demoliste" die Zeile mit "Anna Test"
    Und enthält die Tabelle "demoliste" nicht die Zeile mit "Erika Mustermann"
    Und sehe ich das Badge "Erledigt: 3"
    Und sehe ich das Badge "Neu: 0"

  Szenario: Filter zurücksetzen
    Wenn ich im Statusfilter die Option "Erledigt" wähle
    Und ich den Button "Filter löschen" anklicke
    Dann ist der Statusfilter geleert
    Und enthält die Tabelle "demoliste" die Zeile mit "Erika Mustermann"
