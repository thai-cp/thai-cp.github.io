// Difficulty / tag / source filter chips for the problem list. Without JS all cards show.
document.addEventListener("DOMContentLoaded", () => {
    const list = document.getElementById("problem-list");
    if (!list) return;
    const cards = [...list.querySelectorAll("li[data-difficulty]")];
    const order = ["Very Easy", "Easy", "Normal", "Hard", "Not rated"];
    const rank = (v) => order.indexOf(v) + 1 || order.length + 1;
    const values = (card, key) => card.dataset[key].split("|").filter(Boolean);
    const el = (tag, className = "", text = "") =>
        Object.assign(document.createElement(tag), {
            className,
            textContent: text,
        });

    const form = el("form", "problem-filter");
    const keys = ["tags", "difficulty", "source"];
    [
        ["tags", "Tag"],
        ["difficulty", "Difficulty"],
        ["source", "Source"],
    ].forEach(([key, name]) => {
        const row = el("div", "problem-filter__row");
        const chips = el("div", "problem-filter__chips");
        row.setAttribute("role", "radiogroup");
        row.setAttribute("aria-label", name);
        const counts = new Map();
        cards.forEach((card) =>
            values(card, key).forEach((v) =>
                counts.set(v, (counts.get(v) || 0) + 1),
            ),
        );
        const all = [...counts.keys()];
        // difficulty from easy to hard, the others most used first
        all.sort((a, b) =>
            key === "difficulty"
                ? rank(a) - rank(b)
                : counts.get(b) - counts.get(a) || a.localeCompare(b),
        );
        ["", ...all].forEach((v) => {
            const chip = el("label", "problem-filter__chip");
            const input = el("input");
            Object.assign(input, {
                type: "radio",
                name: key,
                value: v,
                defaultChecked: !v,
            });
            const face = el("span", "", v || "All");
            if (v) face.append(el("small", "", counts.get(v)));
            chip.append(input, face);
            chips.append(chip);
        });
        const title = el("span", "problem-filter__name", name);
        title.setAttribute("aria-hidden", "true");
        row.append(title, chips);
        form.append(row);
    });

    const status = el("div", "problem-filter__status");
    const count = el("span");
    count.setAttribute("role", "status");
    const clear = el("button", "problem-filter__clear", "Clear filters");
    clear.type = "reset";
    status.append(count, clear);
    form.append(status);

    const apply = () => {
        const chosen = new FormData(form);
        let shown = 0;
        cards.forEach((card) => {
            const ok = keys.every(
                (key) =>
                    !chosen.get(key) ||
                    values(card, key).includes(chosen.get(key)),
            );
            card.style.display = ok ? "" : "none";
            if (ok) shown++;
        });
        count.textContent = `Showing ${shown} of ${cards.length}`;
        clear.hidden = !keys.some((key) => chosen.get(key));
    };
    form.addEventListener("change", apply);
    // Enter on a radio submits the form, which would reload the page and drop the filters
    form.addEventListener("submit", (event) => event.preventDefault());
    // the radios are only restored after the reset event has finished
    form.addEventListener("reset", () => setTimeout(apply));
    list.before(form);
    apply();
});
