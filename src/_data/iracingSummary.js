const fs = require("fs");
const path = require("path");
const site = require("./site");

function seriesKey(id) {
    return id.replace(/-20\d\d-season(-\d+)?/, "");
}

function shortName(name) {
    return name
        .replace(/\s*-?\s*20\d\d\s*-?\s*Season(\s*\d)?/i, "")
        .replace(/\s+by\s+.+?(?=\s+-|$)/i, "")
        .replace(/\s+-(?=[A-Za-z])/g, " - ")
        .replace(/(\s+-?\s*\(?(Fixed|Open)\)?)+\s*$/i, " ($2)")
        .trim();
}

function trackName(t) {
    return t.name.replace(/\s+(Racing\s+)?Circuit$/, "");
}

module.exports = function () {
    const file = path.join(__dirname, "..", "data", "iracing", `${site.iracingSeason}.json`);
    if (!fs.existsSync(file)) return null;

    const data = JSON.parse(fs.readFileSync(file, "utf8"));
    const today = new Date().toISOString().slice(0, 10);

    const featured = [];
    for (const key of site.iracingDefaultSeries) {
        const s = data.series.find((x) => seriesKey(x.id) === key);
        if (!s) continue;
        const wk =
            s.weeks.find((w) => w.start_date <= today && today <= w.end_date) ||
            s.weeks.find((w) => w.start_date > today) ||
            s.weeks[0];
        if (!wk) continue;
        featured.push({
            series: shortName(s.name),
            track: trackName(wk.track),
            week: wk.week,
            weekCount: s.week_count,
            length:
                wk.race_length.type === "time"
                    ? `${wk.race_length.minutes} min`
                    : wk.race_length.type === "laps"
                    ? `${wk.race_length.laps} laps`
                    : "",
        });
        if (featured.length === 2) break;
    }

    return {
        label: `${data.meta.season.year} S${data.meta.season.quarter}`,
        seriesCount: data.meta.series_count,
        trackCount: data.meta.track_count,
        featured,
    };
};
