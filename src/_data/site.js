module.exports = {
    title:       "Jason Carvalho",
    author:      "Jason Carvalho",
    domain:      "jasoncarvalho.com",

    // Host the built site is served from, for absolute URLs in link-preview
    // tags. Paths get Eleventy's pathPrefix (/homepage-refresh/ on GitHub
    // Pages) through the url filter. Change this if the site moves to its
    // own domain.
    url:         "https://jasemk.github.io",
    description: "Research software engineer in Milton Keynes, UK",
    currentYear: new Date().getFullYear(),

    // Profiles, in the order they appear on the home page
    links: [
        { label: "GitHub",    url: "https://github.com/jasemk" },
        { label: "YouTube",   url: "https://youtube.com/@JaseMK2001" },
        { label: "Instagram", url: "https://instagram.com/jase_mk/" },
        { label: "Flickr",    url: "https://flickr.com/photos/jase_mk/" },
        { label: "Facebook",  url: "https://facebook.com/jason.carvalho" },
    ],

    // Sections, in nav order. `key` matches each page's navItem and the
    // colour set in tokens.css; `lead` is reused on the home page and the
    // section's own page head.
    sections: [
        { key: "projects",   label: "Personal Projects", url: "/projects/",
          lead: "Personal software, experiments and physical builds." },
        { key: "work",       label: "Work Projects", url: "/work/",
          lead: "Tools and applications, research projects and publications." },
        { key: "photos",     label: "Photos",     url: "/photos/",
          lead: "Sim racing screenshots and photography." },
        { key: "sim-racing", label: "Sim racing", url: "/sim-racing/",
          lead: "The iRacing schedule for 2027 Season 1, week by week." },
    ],

    // Current iRacing season file in src/data/iracing/
    iracingSeason: "2027S1",

    // Series the Sim racing page shows until a visitor picks their own; the
    // home page previews the first two. Season-agnostic keys (no year or
    // season number) so they survive a new season.
    iracingDefaultSeries: [
        "gte-sprint-series",
        "proto-gt-challenge",
        "gt4-falken-tyre-challenge",
        "imsa-michelin-pilot-challenge",
        "imsa-sportscar-endurance-challenge",
    ],
};
