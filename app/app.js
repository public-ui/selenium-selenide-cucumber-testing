/**
 * Referenzanwendung: Demo-Formular (KoliBri 4.6 LTS, ohne Bundler).
 *
 * Registriert die KoliBri-Komponenten mit dem Default-Theme und verdrahtet
 * das Formular. Die Logik liest Werte bewusst über die öffentliche
 * Host-Methode getValue() – so wie eine echte SPA-Anbindung es tun würde.
 */
import { register } from './vendor/kolibri/dist/index.js';
import { defineCustomElements } from './vendor/kolibri/loader/index.mjs';
import { DEFAULT } from './vendor/theme-default/dist/index.mjs';

await register(DEFAULT, defineCustomElements);

// Fehlersonde: JS-Fehler der Anwendung für Tests/Debugging sichtbar machen.
window.__appFehler = [];
window.addEventListener('error', (ereignis) => window.__appFehler.push(String(ereignis.message)));
window.addEventListener('unhandledrejection', (ereignis) => window.__appFehler.push('Promise: ' + String(ereignis.reason)));

const $ = (selector) => document.querySelector(selector);

const PFLICHTFELDER = [
	{ id: 'vorname', label: 'Vorname' },
	{ id: 'nachname', label: 'Nachname' },
	{ id: 'auswahl', label: 'Auswahl' },
	{ id: 'bestaetigung', label: 'Demo-Bedingungen' },
];

function zeigeStatus(typ, label, text) {
	const bereich = $('#statusbereich');
	bereich.innerHTML = '';
	const alert = document.createElement('kol-alert');
	alert.setAttribute('_type', typ);
	alert.setAttribute('_variant', 'msg');
	alert.setAttribute('_label', label);
	alert.textContent = text;
	bereich.appendChild(alert);
	bereich.hidden = false;
}

function versteckeStatus() {
	const bereich = $('#statusbereich');
	bereich.hidden = true;
	bereich.innerHTML = '';
}

/**
 * Setzt KoliBri-Props zur Laufzeit über Attribute: In der Stencil-Architektur
 * sind Zuweisungen als JS-Property erst VOR dem Upgrade verlässlich; Attribute
 * werden auch nachträglich beobachtet und ausgewertet.
 */
function setzeProp(id, name, wert) {
	const host = document.getElementById(id);
	if (wert === undefined || wert === null || wert === '') {
		host.removeAttribute(name);
	} else if (typeof wert === 'object') {
		host.setAttribute(name, JSON.stringify(wert));
	} else {
		host.setAttribute(name, String(wert));
	}
}

async function holeWert(id) {
	const host = document.getElementById(id);
	if (typeof host.getValue !== 'function') {
		throw new Error(`Keine getValue()-Methode am Host von #${id}`);
	}
	return await host.getValue();
}

/** Zeigt für einen fachlichen Wert die Beschriftung der gewählten Option an. */
async function labelFuer(id, wert) {
	if (wert === undefined || wert === null || wert === '') {
		return '—';
	}
	const host = document.getElementById(id);
	// Optionen stehen als JSON-Attribut am Host (kol-select/kol-single-select).
	const roh = host.getAttribute('_options');
	const optionen = roh ? JSON.parse(roh) : [];
	const treffer = optionen.find((option) => option.value === wert);
	return treffer ? treffer.label : String(wert);
}

function istLeer(wert) {
	return wert === undefined || wert === null || wert === '' || wert === false;
}

async function absenden() {
	versteckeStatus();

	// Vorherige Feldfehler zurücksetzen
	for (const feld of PFLICHTFELDER) {
		setzeProp(feld.id, '_msg', undefined);
		setzeProp(feld.id, '_touched', 'false');
	}

	const fehlendeFelder = [];
	for (const feld of PFLICHTFELDER) {
		const host = document.getElementById(feld.id);
		const wert = await holeWert(feld.id);
		if (istLeer(wert)) {
			fehlendeFelder.push(feld.label);
			setzeProp(feld.id, '_msg', { _type: 'error', _description: 'Eingabe ist erforderlich' });
			setzeProp(feld.id, '_touched', 'true');
		}
	}

	if (fehlendeFelder.length > 0) {
		zeigeStatus(
			'error',
			'Bitte prüfen Sie Ihre Eingaben',
			`Folgende Pflichtfelder sind nicht ausgefüllt: ${fehlendeFelder.join(', ')}.`,
		);
		return;
	}

	const vorname = await holeWert('vorname');
	const nachname = await holeWert('nachname');
	const email = await holeWert('email');
	const auswahlLabel = await labelFuer('auswahl', await holeWert('auswahl'));
	const organisationLabel = await labelFuer('organisation', await holeWert('organisation'));
	const nachricht = await holeWert('nachricht');

	zeigeStatus(
		'success',
		'Formular gesendet',
		`Vielen Dank, ${vorname} ${nachname}. Ihre Angaben wurden für die Organisation „${organisationLabel}“ ` +
			`(Auswahl: ${auswahlLabel}) gespeichert` +
			`${email ? ` – eine Bestätigung geht an ${email}` : ''}.` +
			`${nachricht ? ` Nachricht: „${nachricht}“. ` : ' '}`,
	);
}

async function zuruecksetzen() {
	versteckeStatus();
	for (const id of ['vorname', 'nachname', 'email', 'nachricht']) {
		setzeProp(id, '_value', '');
	}
	setzeProp('auswahl', '_value', undefined);
	setzeProp('organisation', '_value', undefined);
	setzeProp('bestaetigung', '_checked', 'false');
	for (const feld of PFLICHTFELDER) {
		setzeProp(feld.id, '_msg', undefined);
		setzeProp(feld.id, '_touched', 'false');
	}
}

document.getElementById('absenden').addEventListener('click', absenden);
document.getElementById('zuruecksetzen').addEventListener('click', zuruecksetzen);
window.__appBereit = true;
