/**
 * slim-iracing-schedule.js — prepare a parsed iRacing schedule for the site
 *
 * Takes the schedule.json produced by the iRacingSchedule parser and writes a
 * compact copy with the PDF-provenance fields (raw strings, page numbers,
 * unparsed tokens) removed. The page never displays those, and dropping them
 * roughly halves the payload.
 *
 * Usage:
 *   node scripts/slim-iracing-schedule.js <path/to/schedule.json> src/data/iracing/2027S1.json
 */
const fs = require('fs');

const DROP_KEYS = new Set(['raw', 'settings_raw', 'cars_raw', 'page', 'unparsed']);

// From 2027 S1 the PDF describes rain as a forecast ("All dry events",
// "Rain possible", "Rain chance 32% (14% before session)") instead of a
// single percentage. Parser schema 1.0 leaves that wording in `unparsed`,
// which is dropped below, so turn it into `rain_forecast` first.
const FORECAST = [
    [/^All dry events$/, () => ({ kind: 'dry' })],
    [/^Rain possible$/, () => ({ kind: 'possible' })],
    [/^Rain possible \(chances between (\d+)% and (\d+)%\)$/,
        (m) => ({ kind: 'possible', min: Number(m[1]), max: Number(m[2]) })],
    [/^Rain chance (\d+)% \((\d+)% before session\)$/,
        (m) => ({ kind: 'chance', percent: Number(m[1]), before: Number(m[2]) })],
];

function addForecast(week) {
    const rest = [];
    for (const token of week.unparsed || []) {
        const rule = FORECAST.find(([re]) => re.test(token));
        if (rule) week.rain_forecast = rule[1](token.match(rule[0]));
        else rest.push(token);
    }
    week.unparsed = rest;
}

function slim(value) {
    if (Array.isArray(value)) return value.map(slim);
    if (value && typeof value === 'object') {
        const out = {};
        for (const [k, v] of Object.entries(value)) {
            if (!DROP_KEYS.has(k)) out[k] = slim(v);
        }
        return out;
    }
    return value;
}

const [src, dest] = process.argv.slice(2);
if (!src || !dest) {
    console.error('Usage: node scripts/slim-iracing-schedule.js <schedule.json> <output.json>');
    process.exit(1);
}

const data = JSON.parse(fs.readFileSync(src, 'utf8'));
data.series.forEach((s) => s.weeks.forEach(addForecast));

const leftover = new Map();
data.series.forEach((s) => s.weeks.forEach((w) =>
    w.unparsed.forEach((t) => leftover.set(t, (leftover.get(t) || 0) + 1))));
if (leftover.size) {
    console.warn('Warning: settings wording neither the parser nor this script understands (dropped):');
    leftover.forEach((n, t) => console.warn(`  ${n}x ${t}`));
}

const json = JSON.stringify(slim(data));
fs.writeFileSync(dest, json);
console.log(`${dest}: ${data.series.length} series, ${(json.length / 1024).toFixed(0)} KB`);
