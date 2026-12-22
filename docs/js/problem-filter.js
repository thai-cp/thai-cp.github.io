// Difficulty / tag / source filters for the problem list. Without JS all cards show.
document.addEventListener("DOMContentLoaded", () => {
  const list = document.getElementById("problem-list");
  if (!list) return;
  const cards = [...list.querySelectorAll("li[data-difficulty]")];
  const bar = document.createElement("p");
  const count = document.createElement("span");
  const order = ["Very Easy", "Easy", "Normal", "Hard", "Not rated"];
  const rank = (v) => (order.indexOf(v) + 1 || order.length + 1);
  const values = (card, key) => card.dataset[key].split("|").filter(Boolean);
  const selects = [["difficulty", "Difficulty"], ["tags", "Tag"], ["source", "Source"]].map(([key, name]) => {
    const select = document.createElement("select");
    select.add(new Option(`${name}: All`, ""));
    const all = [...new Set(cards.flatMap((card) => values(card, key)))];
    all.sort((a, b) => (key === "difficulty" ? rank(a) - rank(b) : a.localeCompare(b)));
    all.forEach((v) => select.add(new Option(v, v)));
    select.setAttribute("aria-label", name);
    select.dataset.key = key;
    bar.append(select, " ");
    return select;
  });
  const apply = () => {
    let shown = 0;
    cards.forEach((card) => {
      const ok = selects.every((s) => !s.value || values(card, s.dataset.key).includes(s.value));
      card.style.display = ok ? "" : "none";
      if (ok) shown++;
    });
    count.textContent = `${shown} / ${cards.length}`;
  };
  bar.addEventListener("change", apply);
  bar.append(count);
  list.before(bar);
  apply();
});
