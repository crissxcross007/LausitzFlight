# SkyMade – Aufgabenplan für den Relaunch
Stand: 31. Dezember 2026

## Umgesetzt
- [x] Heller Auftritt mit SkyMade-Blau und warmen Akzenten.
- [x] Großflächiger Einstieg mit eigenen Fotos, Bildwechsel und Pausenfunktion.
- [x] Fünf bildstarke Leistungsbereiche mit bestehenden Unterseiten.
- [x] Interaktives Gebäude-Beispiel: Überblick, Dachfläche und Umfeld.
- [x] YouTube-Komponente mit expliziter Aktivierung und Schließen-Funktion technisch vorbereitet und im Browser geprüft.
- [x] Kanal https://www.youtube.com/@lausitz-flight ausgelesen; öffentliche Titel und Einbettungsmetadaten für vier Filme geprüft.
- [x] Filmseite mit Eichwege, Forster Jubiläum, BSE und Avata 360 ergänzt.
- [x] Player meldet in der Cloud-Vorschau teilweise „This video is unavailable“, obwohl die öffentliche YouTube-Metadatenschnittstelle den Film liefert. Direkter YouTube-Link bleibt deshalb auch nach Aktivierung sichtbar. Wiedergabe zusätzlich im normalen Nutzerbrowser prüfen.
- [x] Lokale Video-Vorschaubilder; vor Aktivierung keinerlei Verbindung zu YouTube.
- [x] Datenschutz um den tatsächlichen YouTube-Einsatz ergänzt; Impressumsangaben übernommen.
- [x] A1/A3, A2, LSTE-Lehrgang sowie BBK/BABZ- und DFV-Fortbildung im Vertrauensbereich.
- [x] Zertifikatsnummern, Fernpiloten-ID und QR-Codes nicht veröffentlicht.
- [x] Beispiel für Breit- und Hochformat anhand eines echten Fotos.
- [x] Bestehende Projekte, Bildserien, Leistungsseiten und Kontaktmöglichkeiten erhalten.

## Gemeinsam Schritt für Schritt
1. [x] YouTube-Kanal erhalten und vier passende Filme zugeordnet.
   [ ] Wiedergabe im normalen Nutzerbrowser bestätigen; die Cloud-Vorschau meldet trotz vorhandener öffentlicher Metadaten teilweise „nicht verfügbar“.
2. [ ] Hintergrundfilm: drei bis fünf eigene Originalclips oder Exporte ohne Musik bereitstellen; insgesamt etwa 12–20 Sekunden auswählen. Bis dahin steht ein einzelnes eigenes Abendglanzfoto im Einstieg.
3. [ ] Hero-Film schneiden und als optimierte MP4/WebM bereitstellen; Pfad in `data/experience.json` bei `heroVideo` eintragen. Die frühere Video-Konfiguration ist erhalten; der neue statische Einstieg benötigt dafür eine eigene Einbindung.
4. [ ] Echte Avata-360-Szene auswählen und Export prüfen. Der frühere Formatvergleich ist entfernt. Der neue Bereich ist ausdrücklich ein Platzhalter bis zum echten Kugelpanorama.
5. [ ] Ein konkretes Dach-/Gebäudeprojekt mit Details gemeinsam auswählen. Aktuelle Bilder zeigen vorhandene sichtbare Dachflächen, keine behaupteten Schäden oder Gutachten.
6. [ ] Exakte Bezeichnung und Termin des Lehrgangs „Führungsmittel Drohne“ bei Gelegenheit mit Bescheinigung abgleichen. Inhalt basiert derzeit auf Chris' Angabe; keine offene Prüfungsbehauptung.
7. [ ] Weitere angekündigte Qualifikation ergänzen, sobald die Bescheinigung vorliegt. Keine erfundenen Nachweise und keine öffentliche leere Zertifikatskarte.
8. [ ] Öffentliche SkyMade-E-Mail aktivieren und bestätigen; bis dahin bestehende Kontaktadresse aus der bisherigen Website erhalten.
9. [ ] Gewerbe-/Angebotsumfang, erforderliche Aufsichts-/Registerangaben und aktuelle betriebliche Datenschutzangaben abschließend klären. Vorhandene Impressumsdaten wurden nicht stillschweigend neu interpretiert.
10. [ ] Preise und Paketumfang abschließend gemeinsam freigeben. Vorhandene Preisorientierung nicht eigenmächtig verändert.
11. [ ] Bild-/Filmfreigaben und Musikrechte für die konkrete Nutzung bestätigen, bevor zusätzliches Material veröffentlicht wird.
12. [ ] Nach Abschluss offener Inhalte die Suchmaschinenfreigabe bewusst entscheiden; bestehendes noindex bis dahin beibehalten.

## Technische Hinweise
- YouTube wird pro Video nur nach aktiver Zustimmung geladen; keine dauerhafte Einwilligungsspeicherung.
- „Video schließen“ entfernt das iframe wieder. Bereits übermittelte Daten lassen sich dadurch nicht zurückholen.
- Systemschriftarten, eigene Bilddateien, kein neu hinzugefügtes Tracking.
- Die Originalaufnahmen bleiben unverändert; die bestehenden optimierten Dateien werden wiederverwendet.
- Die Zertifikatsfotos werden nicht in das öffentliche Repository aufgenommen.


## Design-Runde 2 – 31. Dezember 2026
- [x] Eigenständiger, großflächiger Bildauftritt mit neuer Typografie und kantiger Gestaltung.
- [x] Automatischen Bildwechsel und den großen „Bewegung pausieren“-Knopf auf der Startseite entfernt.
- [x] A1/A3 + A2, LSTE, BBK/BABZ und DFV direkt im Vertrauensbereich nach dem Einstieg sichtbar gemacht.
- [x] Leistungsbereiche als auswählbare Bildstrecke statt Standardkarten gestaltet.
- [x] Gebäude mit Pluspunkten beibehalten und als eigene Entdeckerfläche ausgebaut.
- [x] Formatvergleich entfernt; nicht als Avata- oder 360°-Beispiel verwendet.
- [x] Echten 360°-Bereich klar als vorbereiteten Platzhalter gekennzeichnet.
- [ ] Erstes vollständiges 360°-Kugelpanorama als zusammengesetztes JPG erhalten (2:1, z. B. 7776×3888 oder 15520×7760 Pixel). Keine Screenshots, Perspektivausschnitte oder Tiny-Planet-Versionen.
- [ ] Alternativ originale OSV-Datei mit gleichnamigen Begleitdateien oder vollständig gestitchten 360°-Videoexport erhalten.
- [ ] Erst nach Sichtprüfung das echte Panorama einbauen und Maus-, Touch- sowie Tastaturbedienung prüfen.
- [ ] Für einen Rundgang mit mehreren Standorten: mehrere zusammengehörige Kugelpanoramen plus Angaben, welche Standorte verbunden werden sollen.
