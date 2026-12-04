/* Flächen-Parcours – Turniere und zusätzliche ★★★-Aufgaben (Kl. 8 RS, II Umfang und Flächeninhalt, 4.12.2026).
   Nutzt die Generatoren aus aufgaben.js (KOPIE aus dem Flächen-Check – bei Änderungen dort hierher kopieren).
   Die drei Turniere folgen den drei Niveaus des Kompetenzrasters (★ / ★★ / ★★★), der Große Preis mischt alle drei.
   Eigene Aufgaben (Copyright): keine Buchaufgaben, nur die Aufgabenarten des Rasters. */
"use strict";
const EURO = x => x.toFixed(2).replace('.', ',') + ' €';

Object.assign(G, {
  /* ★ und ★★: Vieleck ohne das hochkant liegende Trapez, ★★★: genau dieses */
  vieleckLeicht() { let t; do { t = G.vieleckA(); } while (/hochkant/.test(t.hint)); return t; },
  vieleckSchwer() { let t; do { t = G.vieleckA(); } while (!/hochkant/.test(t.hint)); return t; },

  /* ===== ★★★: zwei Schritte – erst die fehlende Größe, dann das Gesuchte ===== */
  quadratAusU() {
    const a = R(3, 12), e = pick(['m', 'cm']), U = 4 * a;
    return { title: 'Vom Umfang zum Flächeninhalt', q: qf(`Ein quadratischer Reitplatz hat einen <b>Umfang von ${U} ${e}</b>. Berechne seinen <b>Flächeninhalt</b>.`,
      figur([[0, 0], [4, 0], [4, 4], [0, 4]], { seiten: [[0, 1, 'a = ?', FB.g]], texte: [[2, 2, `U = ${U} ${e}`, FB.r]] })),
      type: 'num', ans: a * a, pre: 'A =', post: e + '²', hint: 'Ein Quadrat hat 4 gleich lange Seiten. Erst die Seite a ausrechnen (Umfang durch 4), dann A = a · a.',
      sol: ['U = 4 · a', `a = ${U} ${e} : 4`, `a = ${a} ${e}`, 'A = a · a', `A = ${a} ${e} · ${a} ${e}`, `A = ${a * a} ${e}²`] };
  },
  rechteckAusAU() {
    let a, b; do { a = R(5, 14); b = R(3, 12); } while (a === b);
    const A = a * b;
    return { title: 'Vom Flächeninhalt zum Umfang', q: qf(`Eine rechteckige Pferdekoppel ist <b>${A} m²</b> groß und <b>${a} m</b> lang. Wie viel Zaun braucht man rundherum? Berechne den <b>Umfang</b>.`,
      figur([[0, 0], [a, 0], [a, b], [0, b]], { seiten: [[0, 1, `${a} m`, FB.g], [1, 2, 'b = ?', FB.h]], texte: [[a / 2, b / 2, `A = ${A} m²`, FB.r]] })),
      type: 'num', ans: 2 * a + 2 * b, pre: 'U =', post: 'm', hint: 'Erst die Breite rückwärts ausrechnen (Flächeninhalt durch Länge), dann den Umfang: U = 2 · a + 2 · b.',
      sol: [`${A} m² = ${a} m · b`, `b = ${A} m² : ${a} m`, `b = ${b} m`, 'U = 2 · a + 2 · b', `U = 2 · ${a} m + 2 · ${b} m`, `U = ${2 * a + 2 * b} m`] };
  },
  paraZweiHoehen() {   // A = a · h_a = b · h_b
    let a, b, ha, A, hb; do { a = R(6, 12); b = R(4, a - 1); ha = R(Math.ceil(b / 2), b - 1); A = a * ha; hb = A / b; } while (Math.round(hb * 10) !== hb * 10 || hb >= a);
    const s = Math.sqrt(b * b - ha * ha), e = pick(['cm', 'm']);
    return { title: 'Zwei Höhen im Parallelogramm', q: qf(`Im Parallelogramm ist <b>a = ${a} ${e}</b>, <b>h<sub>a</sub> = ${ha} ${e}</b> und <b>b = ${b} ${e}</b>. Wie lang ist die <b>Höhe h<sub>b</sub></b> zur Seite b?`,
      figur([[0, 0], [a, 0], [a + s, ha], [s, ha]], { seiten: [[0, 1, `a = ${a} ${e}`, FB.g], [1, 2, `b = ${b} ${e}`, FB.c]], hoehen: [[[s, ha], [s, 0], `h<tspan baseline-shift="sub" font-size="12">a</tspan> = ${ha} ${e}`]] })),
      type: 'num', ans: hb, pre: 'h<sub>b</sub> =', post: e, hint: 'Der Flächeninhalt ist derselbe – egal, mit welcher Seite du rechnest: A = a · hₐ = b · h_b. Erst A ausrechnen, dann durch b teilen.',
      sol: ['A = a · h<sub>a</sub>', `A = ${a} ${e} · ${ha} ${e}`, `A = ${A} ${e}²`, `${A} ${e}² = ${b} ${e} · h<sub>b</sub>`, `h<sub>b</sub> = ${A} ${e}² : ${b} ${e}`, `h<sub>b</sub> = ${kz(hb)} ${e}`] };
  },
  dreieckHypHoehe() {   // rechtwinkliges Dreieck: Höhe auf die lange Seite
    const f = pick([1, 2, 3]), a = 3 * f, b = 4 * f, c = 5 * f, e = pick(['cm', 'm']), A = a * b / 2, hc = 2 * A / c;
    const A0 = 6, B0 = 8, C0 = 10;   // Zeichnung immer in derselben Größe (3-4-5-Form), beschriftet mit den echten Maßen
    const u = [-B0 / C0, A0 / C0], t = B0 * B0 / C0, F = [B0 + t * u[0], t * u[1]], M = [F[0] / 2 - 1.3 * u[0], F[1] / 2 - 1.3 * u[1]];
    return { title: 'Höhe auf die lange Seite', q: qf(`Das Dreieck ist rechtwinklig. Die Seiten am rechten Winkel sind <b>${a} ${e}</b> und <b>${b} ${e}</b> lang, die lange Seite <b>${c} ${e}</b>. Wie lang ist die <b>Höhe h</b> auf die lange Seite?`,
      figur([[0, 0], [B0, 0], [0, A0]], { seiten: [[0, 1, `${b} ${e}`, FB.g], [0, 2, `${a} ${e}`, FB.h], [1, 2, `${c} ${e}`, FB.c]],
        hoehen: [[[0, A0], [0, 0], '', { col: FB.h }], [[0, 0], F, '', { v: u, col: FB.c }]], texte: [[M[0], M[1], 'h = ?', FB.c]] })),
      type: 'num', ans: hc, pre: 'h =', post: e, hint: 'Rechne den Flächeninhalt zuerst mit den beiden Seiten am rechten Winkel aus. Derselbe Flächeninhalt gilt auch mit der langen Seite: A = (lange Seite · h) : 2. Also: mal 2, dann durch die lange Seite.',
      sol: [`A = ${FR(`${b} ${e} · ${a} ${e}`, '2')}`, `A = ${kz(A)} ${e}²`, `${kz(A)} ${e}² = ${FR(`${c} ${e} · h`, '2')}`, `${kz(2 * A)} ${e}² = ${c} ${e} · h`, `h = ${kz(2 * A)} ${e}² : ${c} ${e}`, `h = ${kz(hc)} ${e}`] };
  },
  flaecheMitLoch() {   // Reitplatz mit Sandfläche (Rechteck oder Dreieck) – nur der Rasen zählt
    const L = R(10, 16), B = R(6, 10), dreieck = rand() < .5;
    if (!dreieck) {
      const w = R(2, 4), h = R(2, B - 3), x = R(1, L - w - 1), y = R(1, B - h - 1), A = L * B - w * h;
      return { title: 'Fläche mit Aussparung', q: qf(`Ein rechteckiger Platz ist <b>${L} m</b> lang und <b>${B} m</b> breit. Darin liegt ein rechteckiger Sandplatz (${w} m × ${h} m, orange). Der Rest wird Rasen. Berechne die <b>Rasenfläche</b>.`,
        figur([[0, 0], [L, 0], [L, B], [0, B]], { teile: [[[0, 0], [L, 0], [L, B], [0, B]], [[x, y], [x + w, y], [x + w, y + h], [x, y + h]]], seiten: [[0, 1, `${L} m`], [1, 2, `${B} m`]], texte: [[x + w / 2, y + h / 2, `${w} × ${h}`, FB.r]] })),
        type: 'num', ans: A, pre: 'A =', post: 'm²', hint: 'Ganzer Platz minus Sandplatz.',
        sol: [`ganzer Platz: ${L} m · ${B} m = ${L * B} m²`, `Sandplatz: ${w} m · ${h} m = ${w * h} m²`, `Rasen: ${L * B} m² − ${w * h} m²`, `Rasen: ${A} m²`] };
    }
    const g = 2 * R(2, 3), h = R(2, B - 2), x = R(1, L - g - 1), A = L * B - g * h / 2;
    return { title: 'Fläche mit Aussparung', q: qf(`Ein rechteckiger Platz ist <b>${L} m</b> lang und <b>${B} m</b> breit. Am Rand liegt ein dreieckiges Blumenbeet (orange, g = ${g} m, h = ${h} m). Der Rest wird Rasen. Berechne die <b>Rasenfläche</b>.`,
      figur([[0, 0], [L, 0], [L, B], [0, B]], { teile: [[[0, 0], [L, 0], [L, B], [0, B]], [[x, 0], [x + g, 0], [x + g / 2, h]]], seiten: [[0, 1, `${L} m`], [1, 2, `${B} m`]],
        hoehen: [[[x + g / 2, h], [x + g / 2, 0], `${h} m`]], texte: [[x + g / 2, -0.75, `${g} m`, FB.g]], extraPts: [[0, -1.1]] })),
      type: 'num', ans: A, pre: 'A =', post: 'm²', hint: 'Ganzer Platz minus Dreieck. Das Dreieck: g · h, durch 2.',
      sol: [`ganzer Platz: ${L} m · ${B} m = ${L * B} m²`, `Beet: ${FR(`${g} m · ${h} m`, '2')} = ${kz(g * h / 2)} m²`, `Rasen: ${L * B} m² − ${kz(g * h / 2)} m²`, `Rasen: ${kz(A)} m²`] };
  },
  kostenFlaeche() {   // Trapez- oder Parallelogramm-Weide, Rollrasen/Dünger je m²
    const trapez = rand() < .5, p = pick([2.5, 3, 4.5, 1.2, 0.8]), ware = pick(['Rollrasen', 'Rasensamen und Dünger']);
    if (trapez) {
      const a = R(10, 18), c = R(4, a - 3), h = 2 * R(3, 6), l = R(1, a - c - 1), A = (a + c) * h / 2, K = A * p;
      return { title: 'Was kostet das?', q: qf(`Eine Weide hat die Form eines Trapezes mit <b>a = ${a} m</b>, <b>c = ${c} m</b> und <b>h = ${h} m</b>. ${ware} kostet <b>${EURO(p)} pro m²</b>. Wie viel kostet es für die ganze Weide?`,
        figur([[0, 0], [a, 0], [l + c, h], [l, h]], { seiten: [[0, 1, `a = ${a} m`, FB.g], [3, 2, `c = ${c} m`, FB.c]], hoehen: [[[l, h], [l, 0], `h = ${h} m`]] })),
        type: 'num', ans: K, pre: 'Kosten:', post: '€', hint: 'Erst den Flächeninhalt des Trapezes, dann mal den Preis für 1 m².',
        sol: [`A = ${FR(`(${a} m + ${c} m) · ${h} m`, '2')}`, `A = ${FR(`${a + c} m · ${h} m`, '2')}`, `A = ${kz(A)} m²`, `Kosten: ${kz(A)} · ${EURO(p)}`, `Kosten: ${EURO(K)}`] };
    }
    const a = R(8, 16), h = R(4, 9), s = R(1, 3), A = a * h, K = A * p;
    return { title: 'Was kostet das?', q: qf(`Eine Weide hat die Form eines Parallelogramms mit <b>a = ${a} m</b> und <b>h<sub>a</sub> = ${h} m</b>. ${ware} kostet <b>${EURO(p)} pro m²</b>. Wie viel kostet es für die ganze Weide?`,
      figur([[0, 0], [a, 0], [a + s, h], [s, h]], { seiten: [[0, 1, `a = ${a} m`, FB.g]], hoehen: [[[s, h], [s, 0], `h<tspan baseline-shift="sub" font-size="12">a</tspan> = ${h} m`]] })),
      type: 'num', ans: K, pre: 'Kosten:', post: '€', hint: 'Erst den Flächeninhalt (Seite mal ihre Höhe), dann mal den Preis für 1 m².',
      sol: [`A = ${a} m · ${h} m`, `A = ${A} m²`, `Kosten: ${A} · ${EURO(p)}`, `Kosten: ${EURO(K)}`] };
  },
  verdoppeln() {   // Nachdenken: Was passiert mit dem Flächeninhalt?
    const [frage, richtig, rech] = pick([
      ['Ein Rechteck wird <b>doppelt so lang</b> und <b>doppelt so breit</b>.', 'Er wird 4-mal so groß.', ['A = 2a · 2b', 'A = 4 · a · b']],
      ['Bei einem Rechteck wird nur die <b>Länge verdoppelt</b>, die Breite bleibt.', 'Er wird doppelt so groß.', ['A = 2a · b', 'A = 2 · a · b']],
      ['Bei einem Dreieck wird die <b>Höhe verdoppelt</b>, die Grundseite bleibt.', 'Er wird doppelt so groß.', [`A = ${FR('g · 2h', '2')}`, `A = 2 · ${FR('g · h', '2')}`]],
      ['Bei einem Quadrat wird die <b>Seite verdreifacht</b>.', 'Er wird 9-mal so groß.', ['A = 3a · 3a', 'A = 9 · a · a']],
      ['Bei einem Parallelogramm wird die Seite a <b>verdoppelt</b> und die Höhe h<sub>a</sub> <b>halbiert</b>.', 'Er bleibt gleich.', [`A = 2a · ${FR('h<sub>a</sub>', '2')}`, 'A = a · h<sub>a</sub>']],
      ['Bei einem Trapez werden <b>a und c verdoppelt</b>, die Höhe bleibt.', 'Er wird doppelt so groß.', [`A = ${FR('(2a + 2c) · h', '2')}`, `A = 2 · ${FR('(a + c) · h', '2')}`]]
    ]);
    const alle = ['Er wird doppelt so groß.', 'Er wird 4-mal so groß.', 'Er wird 9-mal so groß.', 'Er bleibt gleich.', 'Er wird 3-mal so groß.'];
    const options = shuffle([richtig, ...shuffle(alle.filter(o => o !== richtig)).slice(0, 3)]);
    return { title: 'Nachdenken', q: `${frage} Was passiert mit dem <b>Flächeninhalt</b>?<div class="muted"><small>Tipp: Probiere es mit Zahlen aus, z. B. a = 3 und b = 2.</small></div>`,
      type: 'mc', options, ans: richtig, hint: 'Setze Zahlen ein: Rechne den Flächeninhalt vorher und nachher aus und vergleiche.',
      sol: [...rech, richtig] };
  }
});

/* ---------- Die Turniere = die drei Niveaus des Kompetenzrasters (★ / ★★ / ★★★), der Große Preis mischt alle drei ---------- */
const TURNIERE = [
  { id: 't1', name: 'Hofturnier', ort: 'sportplatz', niveau: '★', farbe: '#2e7d32',
    text: 'Grundlagen wie in den ★-Aufgaben des Kompetenzrasters: Formel nehmen, Werte einsetzen, ausrechnen – Rechteck, Parallelogramm, Höhe, Dreieck, Trapez, Vielecke.',
    plaetze: [['rechteckA', 'rechteckU'], ['paraA'], ['hoeheMC'], ['dreieckA'], ['dreieckRecht'], ['trapezA'], ['vieleckLeicht'], ['regel']] },
  { id: 't2', name: 'Hallen-Cup', ort: 'neuehalle', niveau: '★★', farbe: '#1f4e79',
    text: 'Wie in den ★★-Aufgaben: rückwärts rechnen, die passende Höhe zur Seite finden, Umfang, Formel des Trapezes herleiten.',
    plaetze: [['rueckRechteck'], ['rueckPara', 'paraU'], ['dreieckSeite'], ['rueckDreieck', 'dreieckU'], ['rueckTrapez', 'trapezU'], ['herleitTrapez', 'herleitDreieck'], ['vieleckU'], ['rueckTrapezC']] },
  { id: 't3', name: 'Alte-Halle-Trophy', ort: 'altehalle', niveau: '★★★', farbe: '#8e3b1e',
    text: 'Weiterdenken wie in den ★★★-Aufgaben: zwei Schritte hintereinander, zwei Höhen, Flächen mit Aussparung, Kosten, „Was passiert, wenn …?“.',
    plaetze: [['quadratAusU', 'rechteckAusAU'], ['paraZweiHoehen'], ['dreieckHypHoehe'], ['flaecheMitLoch'], ['kostenFlaeche'], ['vieleckSchwer'], ['verdoppeln'], ['rueckTrapezC', 'rechteckAusAU']] },
  { id: 't4', name: 'Großer Preis vom Schloss', ort: 'abend', niveau: '★ + ★★ + ★★★', farbe: '#6a1b9a',
    text: 'Generalprobe für die Klassenarbeit: 10 Hindernisse aus allen drei Niveaus gemischt.',
    plaetze: [['rechteckA', 'paraA', 'trapezA'], ['hoeheMC', 'dreieckRecht'], ['rueckDreieck', 'rueckTrapez', 'rueckPara'], ['dreieckSeite'], ['herleitTrapez'], ['vieleckU', 'regel'],
      ['quadratAusU', 'rechteckAusAU'], ['paraZweiHoehen', 'dreieckHypHoehe'], ['flaecheMitLoch', 'kostenFlaeche', 'vieleckSchwer'], ['verdoppeln']] },
];
function turnierAufgaben(tu) {
  rand = Math.random;
  const liste = tu.plaetze.map(p => makeTask(pick(p)));
  return tu.id === 't4' ? shuffle(liste) : liste;
}
