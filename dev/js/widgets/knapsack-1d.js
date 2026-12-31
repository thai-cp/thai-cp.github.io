// Step through the 1D knapsack array one update at a time, in either loop direction,
// to show that an upward loop reuses the same item.
const Knapsack1D = (() => {
    // One step per cell update: items in order, capacities in the chosen direction.
    // count[c] is how many copies of the current item sit inside dp[c].
    function trace(items, W, upward) {
        const dp = new Array(W + 1).fill(0);
        const steps = [];
        items.forEach(([w, v], item) => {
            const count = new Array(W + 1).fill(0);
            for (let k = 0; k <= W - w; k++) {
                const c = upward ? w + k : W - k;
                const before = dp[c];
                const taken = dp[c - w] + v;
                const took = taken > before;
                if (took) {
                    dp[c] = taken;
                    count[c] = count[c - w] + 1;
                }
                steps.push({
                    item,
                    c,
                    from: c - w,
                    before,
                    taken,
                    took,
                    copies: count[c],
                    dp: [...dp],
                });
            }
        });
        return steps;
    }

    // "4:40, 3:27" -> [[4, 40], [3, 27]], or null when anything is out of range.
    function parseItems(text) {
        const parts = text.split(",").map((p) => p.trim()).filter(Boolean);
        if (parts.length === 0 || parts.length > 5) return null;
        const items = parts.map((p) => p.split(":").map((x) => Number(x.trim())));
        const ok = items.every(
            (it) =>
                it.length === 2 &&
                it.every((x) => Number.isInteger(x) && x >= 1 && x <= 99),
        );
        return ok ? items : null;
    }

    function template() {
        return `
            <div class="widget-controls">
                <label>ของ (น้ำหนัก:มูลค่า) <input name="items" value="4:40, 3:27, 3:25" size="18"></label>
                <label>ความจุ W <input name="capacity" type="number" min="1" max="15" value="6"></label>
                <label>ทิศของ loop <select name="direction">
                    <option value="down">มากไปน้อย (0/1)</option>
                    <option value="up">น้อยไปมาก</option>
                </select></label>
            </div>
            <div class="widget-table" tabindex="0" role="region" aria-label="ตาราง dp"></div>
            <p class="widget-explain" aria-live="polite"></p>
            <div class="widget-controls">
                <button type="button" data-act="back">← ย้อนกลับ</button>
                <button type="button" data-act="next">ถัดไป →</button>
                <button type="button" data-act="all">ข้ามไปจบ</button>
                <button type="button" data-act="reset">เริ่มใหม่</button>
            </div>
            <p class="widget-summary" aria-live="polite"></p>`;
    }

    function explain(items, step) {
        if (!step) return "เริ่มจาก dp ทุกช่องเป็น 0 กดถัดไปเพื่ออัปเดตทีละช่อง";
        const [w, v] = items[step.item];
        const head = `ชิ้นที่ ${step.item + 1} (หนัก ${w} มูลค่า ${v}): dp[${step.c}] = max(${step.before}, dp[${step.from}] + ${v} = ${step.taken}) = ${step.dp[step.c]}`;
        return step.copies > 1
            ? `${head} ⚠ ชิ้นนี้ถูกหยิบ ${step.copies} ครั้งแล้ว`
            : head;
    }

    function render(root, s) {
        const step = s.steps[s.done - 1];
        const dp = step ? step.dp : new Array(s.W + 1).fill(0);
        const heads = dp.map((_, c) => `<th scope="col">${c}</th>`);
        const cells = dp.map((value, c) => {
            const cls =
                step && c === step.c
                    ? "is-current"
                    : step && c === step.from
                      ? "is-read"
                      : "";
            return `<td class="${cls}">${value}</td>`;
        });
        root.querySelector(".widget-table").innerHTML = `<table>
            <tr><th scope="row">c</th>${heads.join("")}</tr>
            <tr><th scope="row">dp[c]</th>${cells.join("")}</tr></table>`;
        root.querySelector(".widget-explain").textContent = explain(s.items, step);
        const finished = s.done === s.steps.length;
        root.querySelector(".widget-summary").textContent = finished
            ? `คำตอบ dp[${s.W}] = ${dp[s.W]}`
            : "";
        root.querySelector('[data-act="back"]').disabled = s.done === 0;
        root.querySelector('[data-act="next"]').disabled = finished;
        root.querySelector('[data-act="all"]').disabled = finished;
    }

    function mount(root) {
        root.innerHTML = template();
        let s = null;
        const reset = () => {
            const items = parseItems(root.querySelector('[name="items"]').value);
            const W = Number(root.querySelector('[name="capacity"]').value);
            const upward = root.querySelector('[name="direction"]').value === "up";
            if (!items || !Number.isInteger(W) || W < 1 || W > 15) {
                // drop the old run so no control can act on inputs no longer shown
                s = null;
                root.querySelector(".widget-table").innerHTML = "";
                root.querySelector(".widget-summary").textContent = "";
                ["back", "next", "all"].forEach((act) => {
                    root.querySelector(`[data-act="${act}"]`).disabled = true;
                });
                root.querySelector(".widget-explain").textContent =
                    "ใส่ของ 1-5 ชิ้นแบบ น้ำหนัก:มูลค่า คั่นด้วย , (เลข 1-99) และ W ระหว่าง 1-15";
                return;
            }
            s = { items, W, steps: trace(items, W, upward), done: 0 };
            render(root, s);
        };
        const actions = {
            next: () => {
                s.done += 1;
            },
            back: () => {
                s.done -= 1;
            },
            all: () => {
                s.done = s.steps.length;
            },
        };
        root.addEventListener("click", (event) => {
            const act = event.target.dataset?.act;
            if (act === "reset") return reset();
            if (!act || !s) return;
            actions[act]();
            render(root, s);
        });
        root.querySelectorAll(
            '[name="items"], [name="capacity"], [name="direction"]',
        ).forEach((el) => el.addEventListener("change", reset));
        reset();
    }

    return { trace, parseItems, mount };
})();

if (typeof document !== "undefined") {
    document
        .querySelectorAll('[data-widget="knapsack-1d"]')
        .forEach(Knapsack1D.mount);
}
