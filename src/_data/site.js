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

    // Contact and profiles, in the order they appear on the home page
    links: [
        { label: "Email",     url: "mailto:jase@jasoncarvalho.com" },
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
        { key: "projects",   label: "Projects",   url: "/projects/",
          lead: "Personal software, experiments and physical builds." },
        { key: "work",       label: "Work",       url: "/work/",
          lead: "Tools and applications, research projects and publications." },
        { key: "photos",     label: "Photos",     url: "/photos/",
          lead: "Sim racing screenshots and photography." },
        { key: "sim-racing", label: "Sim racing", url: "/sim-racing/",
          lead: "The iRacing schedule for 2027 Season 1, week by week." },
    ],

    // Current iRacing season file in src/data/iracing/
    iracingSeason: "2027S1",
};
