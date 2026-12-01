const searchPanel = document.querySelector(".catalog-search");
const searchInput = document.querySelector("#genre-search");
const searchStatus = document.querySelector("#search-status");
const normalize = (value) => value.normalize("NFKC").toLocaleLowerCase("ja");
const groups = Array.from(document.querySelectorAll(".genre-group"), (section) => ({
    section,
    entries: Array.from(section.querySelectorAll(".entry"), (entry) => ({
        entry,
        text: normalize(entry.textContent),
    })),
}));
const total = groups.reduce((count, group) => count + group.entries.length, 0);

function filterGenres() {
    const terms = normalize(searchInput.value).trim().split(/\s+/).filter(Boolean);
    let visible = 0;
    for (const { section, entries } of groups) {
        const previousCount = visible;
        for (const { entry, text } of entries) {
            const matches = terms.every((term) => text.includes(term));
            entry.hidden = !matches;
            visible += Number(matches);
        }
        section.hidden = visible === previousCount;
    }
    searchStatus.textContent = visible
        ? `${total}件中${visible}件を表示`
        : "該当する項目は0件です。検索語を変えてください。";
}

searchPanel.hidden = false;
searchInput.addEventListener("input", filterGenres);
filterGenres();
