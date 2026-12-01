/**
 * Referenzanwendung: Demo-Liste (KoliBri 4.6 LTS, ohne Bundler).
 *
 * kol-table-stateful mit Pagination, Status-Badges und einem Filter
 * über kol-combobox (angesteuert über die öffentliche Host-API _on/getValue).
 */
import { register } from './vendor/kolibri/dist/index.js';
import { defineCustomElements } from './vendor/kolibri/loader/index.mjs';
import { DEFAULT } from './vendor/theme-default/dist/index.mjs';

await register(DEFAULT, defineCustomElements);

const $ = (selector) => document.querySelector(selector);

const EINTRAEGE = [
	{ name: 'Erika Mustermann', organisation: 'Organisation Eins', datum: '02.11.2026', status: 'Neu' },
	{ name: 'Max Beispiel', organisation: 'Organisation Zwei', datum: '03.11.2026', status: 'In Bearbeitung' },
	{ name: 'Anna Test', organisation: 'Organisation Drei', datum: '05.11.2026', status: 'Erledigt' },
	{ name: 'Tim Demo', organisation: 'Organisation Eins', datum: '07.11.2026', status: 'Storniert' },
	{ name: 'Lena Probe', organisation: 'Organisation Drei', datum: '10.11.2026', status: 'Neu' },
	{ name: 'Jonas Sample', organisation: 'Organisation Zwei', datum: '12.11.2026', status: 'In Bearbeitung' },
	{ name: 'Mira Draft', organisation: 'Organisation Eins', datum: '14.11.2026', status: 'Erledigt' },
	{ name: 'Paul Fixture', organisation: 'Organisation Drei', datum: '16.11.2026', status: 'Neu' },
	{ name: 'Sofia Mock', organisation: 'Organisation Eins', datum: '18.11.2026', status: 'Storniert' },
	{ name: 'Ali Stub', organisation: 'Organisation Zwei', datum: '20.11.2026', status: 'In Bearbeitung' },
	{ name: 'Nina Dummy', organisation: 'Organisation Drei', datum: '22.11.2026', status: 'Erledigt' },
	{ name: 'Ben Fake', organisation: 'Organisation Eins', datum: '24.11.2026', status: 'Neu' },
];

const STATUSTYP = { Neu: 'msg', 'In Bearbeitung': 'info', Erledigt: 'success', Storniert: 'error' };

const tabelle = document.getElementById('demoliste');
const statusfilter = document.getElementById('statusfilter');
const filterloeschen = document.getElementById('filterloeschen');
const badgesBereich = document.getElementById('statusbadges');

tabelle._headers = {
	horizontal: [[
		{ label: 'Name', key: 'name' },
		{ label: 'Organisation', key: 'organisation' },
		{ label: 'Datum', key: 'datum' },
		{ label: 'Status', key: 'status' },
	]],
};
tabelle._pagination = { page: 1, pageSize: 10 };

function zeile(eintrag) {
	return { ...eintrag };
}

function anwenden(filter) {
	const gefiltert = filter ? EINTRAEGE.map(zeile).filter((z) => z.status === filter) : EINTRAEGE.map(zeile);
	tabelle._data = gefiltert;

	// Zähler-Badges aktualisieren
	badgesBereich.innerHTML = '';
	for (const [status, typ] of Object.entries(STATUSTYP)) {
		const anzahl = gefiltert.filter((z) => z.status === status).length;
		const icon = {
			Neu: 'codicon codicon-inbox',
			'In Bearbeitung': 'codicon codicon-eye',
			Erledigt: 'codicon codicon-check',
			Storniert: 'codicon codicon-close',
		}[status] ?? '';
		const badge = document.createElement('kol-badge');
		badge.setAttribute('_label', `${status}: ${anzahl}`);
		if (icon) {
			badge._icons = icon;
		}
		if (anzahl === 0) {
			badge.setAttribute('_color', '#767676');
		}
		badgesBereich.appendChild(badge);
	}
}

statusfilter._suggestions = [...new Set(EINTRAEGE.map((eintrag) => eintrag.status))];

statusfilter._on = {
	onChange: async (event, value) => {
		const filter = typeof value === 'string' ? value : await statusfilter.getValue();
		anwenden(filter === '' ? undefined : filter);
	},
};

filterloeschen.addEventListener('click', () => {
	statusfilter._value = '';
	anwenden(undefined);
});

anwenden(undefined);
window.__appBereit = true;
