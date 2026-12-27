// Step-through visualisations for DFS, BFS, DSU, Dijkstra, Bellman-Ford and Floyd-Warshall.
const GraphWidgets = (() => {
    // Same example graphs as the lessons. pos is [x, y] in the SVG.
    const BASIC = {
        pos: [
            [60, 40],
            [260, 40],
            [260, 170],
            [60, 170],
        ],
        edges: [
            [0, 1, 3],
            [0, 2, 9],
            [1, 2, 2],
            [2, 3, 6],
        ],
    };
    // Edge order is the order Bellman-Ford looks at them.
    const BELLMAN = {
        pos: [
            [50, 170],
            [50, 40],
            [230, 170],
            [350, 170],
            [230, 40],
        ],
        edges: [
            [2, 3, 1],
            [2, 4, 1],
            [1, 4, 8],
            [1, 2, 2],
            [0, 2, 6],
            [0, 1, 3],
        ],
    };
    const NEGATIVE = {
        pos: [
            [50, 170],
            [155, 40],
            [260, 170],
            [360, 100],
        ],
        edges: [
            [0, 1, 3],
            [1, 2, 2],
            [2, 0, -10],
            [2, 3, 1],
        ],
    };

    // Undirected. Neighbours are listed in the order the edges are read.
    const SEARCH = {
        pos: [
            [200, 30],
            [110, 100],
            [290, 100],
            [50, 185],
            [200, 185],
            [330, 185],
        ],
        edges: [
            [0, 1],
            [0, 2],
            [1, 3],
            [1, 4],
            [2, 4],
            [4, 5],
        ],
        undirected: true,
    };

    const show = (d) => (d === Infinity ? "INF" : String(d));
    const name = ([u, v]) => `${u} → ${v}`;

    // ---------- DFS and BFS ----------
    function neighbours({ pos, edges }) {
        const adj = pos.map(() => []);
        edges.forEach(([u, v], i) => {
            adj[u].push([v, i]);
            adj[v].push([u, i]);
        });
        return adj;
    }

    // Recorder shared by the three traversals: box is the call stack, stack or queue.
    function recorder() {
        const s = { order: [], box: [], tree: [] };
        const frames = [];
        const push = (note, node, edge) =>
            frames.push({
                order: [...s.order],
                box: [...s.box],
                tree: [...s.tree],
                node,
                edge,
                note,
            });
        return { s, frames, push };
    }

    function dfsFrames(graph, src = 0) {
        const adj = neighbours(graph);
        const { s, frames, push } = recorder();
        const dfs = (cur) => {
            s.box.push(cur);
            s.order.push(cur);
            push(`เรียก dfs(${cur}) และจดว่า ${cur} ถูกเยี่ยมแล้ว`, cur);
            for (const [v, i] of adj[cur]) {
                if (s.order.includes(v)) {
                    push(`จาก ${cur} ดู ${v}: เยี่ยมแล้ว ข้ามไป`, cur, i);
                } else {
                    s.tree.push(i);
                    dfs(v);
                }
            }
            s.box.pop();
            const back = s.box[s.box.length - 1];
            push(
                back === undefined
                    ? `dfs(${cur}) เสร็จ ไม่มีอะไรค้างแล้ว`
                    : `dfs(${cur}) เสร็จ ถอยกลับไปที่ ${back}`,
                back,
            );
        };
        push(`เริ่มที่ vertex ${src}`);
        dfs(src);
        return frames;
    }

    // Stack DFS and BFS differ only in which end of the box comes out.
    function searchFrames(graph, kind, src = 0) {
        const adj = neighbours(graph);
        const { s, frames, push } = recorder();
        const from = [undefined]; // edge that put each waiting entry in the box
        s.box.push(src);
        push(`ใส่ vertex เริ่มต้น ${src} ลง ${kind}`);
        while (s.box.length) {
            const cur = kind === "queue" ? s.box.shift() : s.box.pop();
            const edge = kind === "queue" ? from.shift() : from.pop();
            if (s.order.includes(cur)) {
                push(`หยิบ ${cur} ออกมา แต่เยี่ยมแล้ว จึงข้าม`, cur);
                continue;
            }
            s.order.push(cur);
            if (edge !== undefined) s.tree.push(edge);
            push(`หยิบ ${cur} ออกมา และจดว่าเยี่ยมแล้ว`, cur, edge);
            for (const [v, i] of adj[cur]) {
                if (s.order.includes(v)) continue;
                s.box.push(v);
                from.push(i);
                push(
                    `${v} ติดกับ ${cur} และยังไม่เคยเยี่ยม ใส่ลง ${kind}`,
                    cur,
                    i,
                );
            }
        }
        push(`${kind} ว่างแล้ว จบการสำรวจ`);
        return frames;
    }

    // ---------- DSU ----------
    const newDsu = (n) => ({
        par: Array.from({ length: n }, (_, i) => i),
        sz: Array(n).fill(1),
    });

    // Appends the frames of find(x) to frames, changes par, returns the root.
    function findSteps(s, x, frames) {
        const path = [x];
        while (s.par[x] !== x) {
            x = s.par[x];
            path.push(x);
        }
        frames.push({
            par: [...s.par],
            hl: [...path],
            note:
                path.length === 1
                    ? `find(${x}): ${x} ชี้หาตัวเอง จึงเป็นหัวหน้าอยู่แล้ว`
                    : `find(${path[0]}): ไต่ ${path.join(" → ")} เจอหัวหน้าคือ ${x}`,
        });
        const moved = path.slice(0, -2);
        if (moved.length) {
            for (const v of moved) s.par[v] = x;
            frames.push({
                par: [...s.par],
                hl: [...moved, x],
                note: `ย่อทาง: ให้ ${moved.join(", ")} ชี้ตรงไปที่ ${x}`,
            });
        }
        return x;
    }

    function findFrames(s, x) {
        const frames = [];
        findSteps(s, x, frames);
        return frames;
    }

    function uniteFrames(s, a, b) {
        const frames = [];
        let ra = findSteps(s, a, frames);
        let rb = findSteps(s, b, frames);
        if (ra === rb) {
            frames.push({
                par: [...s.par],
                hl: [ra],
                note: `${a} กับ ${b} อยู่กลุ่มเดียวกันแล้ว ไม่ต้องทำอะไร`,
            });
            return frames;
        }
        if (s.sz[ra] < s.sz[rb]) [ra, rb] = [rb, ra];
        const [big, small] = [s.sz[ra], s.sz[rb]];
        s.par[rb] = ra;
        s.sz[ra] += s.sz[rb];
        frames.push({
            par: [...s.par],
            hl: [ra, rb],
            note: `ให้ ${rb} (กลุ่มขนาด ${small}) ไปอยู่ใต้ ${ra} (กลุ่มขนาด ${big})`,
        });
        return frames;
    }

    // ---------- shortest paths ----------
    function dijkstraFrames({ pos, edges }, src = 0) {
        const dist = pos.map(() => Infinity);
        const done = [];
        dist[src] = 0;
        const frames = [];
        const push = (note, node, edge) =>
            frames.push({ dist: [...dist], done: [...done], node, edge, note });
        push(`เริ่มต้น: dist ของ ${src} เป็น 0 ที่เหลือเป็น INF`);
        for (;;) {
            let u = -1;
            dist.forEach((d, v) => {
                if (
                    !done.includes(v) &&
                    d !== Infinity &&
                    (u < 0 || d < dist[u])
                )
                    u = v;
            });
            if (u < 0) break;
            done.push(u);
            push(
                `เลือก ${u} เพราะ dist น้อยที่สุดในบรรดาที่ยังไม่เลือก (${dist[u]})`,
                u,
            );
            edges.forEach((e, i) => {
                const [a, v, w] = e;
                if (a !== u) return;
                const d = dist[u] + w;
                if (d < dist[v]) {
                    const old = show(dist[v]);
                    dist[v] = d;
                    push(
                        `เส้น ${name(e)}: ${dist[u]} + ${w} = ${d} ดีกว่า ${old} จึงอัปเดต`,
                        u,
                        i,
                    );
                } else {
                    push(
                        `เส้น ${name(e)}: ${dist[u]} + ${w} = ${d} ไม่ดีกว่า ${dist[v]}`,
                        u,
                        i,
                    );
                }
            });
        }
        push("เลือกครบแล้ว ได้ระยะสั้นที่สุดของทุก vertex ที่ไปถึงได้");
        return frames;
    }

    function bellmanFrames({ pos, edges }, src = 0) {
        const n = pos.length;
        const dist = pos.map(() => Infinity);
        dist[src] = 0;
        const frames = [];
        let round = 0;
        const push = (note, edge) =>
            frames.push({
                dist: [...dist],
                done: [],
                edge,
                note: round ? `รอบ ${round}: ${note}` : note,
            });
        push(`เริ่มต้น: dist ของ ${src} เป็น 0 ที่เหลือเป็น INF`);
        for (round = 1; round <= n - 1; round++) {
            let changed = false;
            edges.forEach((e, i) => {
                const [u, v, w] = e;
                if (dist[u] === Infinity)
                    return push(`เส้น ${name(e)}: ยังไปไม่ถึง ${u} ข้ามไป`, i);
                const d = dist[u] + w;
                if (d < dist[v]) {
                    const old = show(dist[v]);
                    dist[v] = d;
                    changed = true;
                    push(`เส้น ${name(e)}: ${d} ดีกว่า ${old} จึงอัปเดต`, i);
                } else {
                    push(`เส้น ${name(e)}: ${d} ไม่ดีกว่า ${dist[v]}`, i);
                }
            });
            if (!changed) {
                push("ทั้งรอบไม่มีอะไรเปลี่ยน จึงหยุดได้");
                return frames;
            }
        }
        round = 0;
        const i = edges.findIndex(([u, v, w]) => dist[u] + w < dist[v]);
        if (i >= 0)
            push(
                `ครบ ${n - 1} รอบแล้ว แต่เส้น ${name(edges[i])} ยังลดได้อีก จึงมีวงติดลบ`,
                i,
            );
        else push(`ครบ ${n - 1} รอบแล้ว และไม่มีเส้นไหนลดได้อีก`);
        return frames;
    }

    function floydFrames({ pos, edges }) {
        const n = pos.length;
        const d = pos.map((_, i) =>
            pos.map((_, j) => (i === j ? 0 : Infinity)),
        );
        for (const [u, v, w] of edges) d[u][v] = Math.min(d[u][v], w);
        const frames = [];
        const push = (note, k, i, j) =>
            frames.push({ d: d.map((row) => [...row]), k, i, j, note });
        push("เริ่มต้น: ตารางมีเฉพาะเส้นที่ต่อกันตรง ๆ");
        for (let k = 0; k < n; k++) {
            push(`ลองแวะ ${k}`, k);
            let tried = 0;
            for (let i = 0; i < n; i++) {
                for (let j = 0; j < n; j++) {
                    if (
                        i === k ||
                        j === k ||
                        i === j ||
                        d[i][k] === Infinity ||
                        d[k][j] === Infinity
                    )
                        continue;
                    tried++;
                    const via = d[i][k] + d[k][j];
                    const old = show(d[i][j]);
                    const better = via < d[i][j];
                    if (better) d[i][j] = via;
                    push(
                        `${i} → ${k} → ${j} ยาว ${via} ${better ? `ดีกว่า ${old} จึงอัปเดต` : `ไม่ดีกว่า ${old}`}`,
                        k,
                        i,
                        j,
                    );
                }
            }
            if (!tried) push(`ไม่มีคู่ไหนเดินผ่าน ${k} ได้`, k);
        }
        push("แวะครบทุก vertex แล้ว ตารางคือคำตอบ");
        return frames;
    }

    // ---------- drawing ----------
    let uid = 0;

    function svg(W, H, nodes, edges, directed = true) {
        const id = `gw-arrow-${++uid}`;
        const R = 17;
        const lines = edges.map(({ from, to, label, hl, tree }) => {
            const [x1, y1] = from;
            const [x2, y2] = to;
            const len = Math.hypot(x2 - x1, y2 - y1);
            const [ux, uy] = [(x2 - x1) / len, (y2 - y1) / len];
            const text =
                label === undefined
                    ? ""
                    : `<text x="${(x1 + x2) / 2 - uy * 13}" y="${(y1 + y2) / 2 + ux * 13 + 5}">${label}</text>`;
            const cls = hl ? " is-hl" : tree ? " is-tree" : "";
            return `<g class="gw-edge${cls}"><line x1="${x1 + ux * R}" y1="${y1 + uy * R}" x2="${x2 - ux * R}" y2="${y2 - uy * R}"${directed ? ` marker-end="url(#${id})"` : ""}/>${text}</g>`;
        });
        const circles = nodes.map(
            ({ at: [x, y], label, cls }) =>
                `<g class="gw-node ${cls}"><circle cx="${x}" cy="${y}" r="${R}"/><text x="${x}" y="${y + 5}">${label}</text></g>`,
        );
        return `<svg viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" aria-hidden="true">
            <defs><marker id="${id}" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0L10 5L0 10z"/></marker></defs>
            ${lines.join("")}${circles.join("")}</svg>`;
    }

    function drawForest(par, hl) {
        const kids = par.map(() => []);
        par.forEach((p, v) => p !== v && kids[p].push(v));
        const at = [];
        let leaf = 0;
        let depth = 0;
        const place = (v, level) => {
            depth = Math.max(depth, level);
            const xs = kids[v].map((c) => place(c, level + 1));
            const x = xs.length
                ? (xs[0] + xs[xs.length - 1]) / 2
                : 30 + leaf++ * 56;
            at[v] = [x, 26 + level * 62];
            return x;
        };
        par.forEach((p, v) => p === v && place(v, 0));
        const nodes = par.map((_, v) => ({
            at: at[v],
            label: v,
            cls: hl.includes(v) ? "is-hl" : "",
        }));
        const edges = [];
        par.forEach((p, v) => {
            if (p !== v)
                edges.push({
                    from: at[v],
                    to: at[p],
                    hl: hl.includes(v) && hl.includes(p),
                });
        });
        return svg(Math.max(400, leaf * 56 + 4), 52 + depth * 62, nodes, edges);
    }

    function drawGraph(
        graph,
        { node, edge, done = [], marks = [], tree = [] },
    ) {
        const nodes = graph.pos.map((at, v) => ({
            at,
            label: v,
            cls:
                v === node || marks.includes(v)
                    ? "is-hl"
                    : done.includes(v)
                      ? "is-done"
                      : "",
        }));
        const edges = graph.edges.map(([u, v, w], i) => ({
            from: graph.pos[u],
            to: graph.pos[v],
            label: w,
            hl: i === edge,
            tree: tree.includes(i),
        }));
        return svg(400, 215, nodes, edges, !graph.undirected);
    }

    const cell = (value, cls = "") =>
        `<td${cls ? ` class="${cls}"` : ""}>${value}</td>`;
    const head = (label, n) =>
        `<tr><th scope="col">${label}</th>${Array.from({ length: n }, (_, i) => `<th scope="col">${i}</th>`).join("")}</tr>`;
    const row = (label, cells) =>
        `<tr><th scope="row">${label}</th>${cells.join("")}</tr>`;
    const table = (header, rows) =>
        `<table><thead>${header}</thead><tbody>${rows.join("")}</tbody></table>`;

    function distTable(graph, f) {
        const changed = f.edge === undefined ? -1 : graph.edges[f.edge][1];
        return table(head("vertex", f.dist.length), [
            row(
                "dist",
                f.dist.map((d, v) =>
                    cell(
                        show(d),
                        v === changed
                            ? "is-current"
                            : f.done.includes(v)
                              ? "is-path"
                              : "",
                    ),
                ),
            ),
        ]);
    }

    function matrix({ d, i, j, k }) {
        return table(
            head("จาก \\ ไป", d.length),
            d.map((r, a) =>
                row(
                    a,
                    r.map((value, b) =>
                        cell(
                            show(value),
                            a === i && b === j
                                ? "is-current"
                                : (a === i && b === k) || (a === k && b === j)
                                  ? "is-read"
                                  : "",
                        ),
                    ),
                ),
            ),
        );
    }

    function boxView(label, box) {
        const items =
            box.map((v) => `<span class="sq-item">${v}</span>`).join("") ||
            "<em>ว่าง</em>";
        return `<div class="gw-box"><strong>${label}</strong> ${items}</div>`;
    }

    // ---------- page ----------
    const BUTTONS = `
        <div class="widget-controls">
            <button type="button" data-act="back">← ย้อนกลับ</button>
            <button type="button" data-act="next">ขั้นถัดไป →</button>
            <button type="button" data-act="finish">ไปขั้นสุดท้าย</button>
            <button type="button" data-act="reset">เริ่มใหม่</button>
            <span class="widget-score"></span>
        </div>`;

    const BODY = `
        <div class="gw-graph widget-table"></div>
        <div class="gw-table widget-table"></div>
        <p class="widget-explain" aria-live="polite"></p>`;

    // Shared stepping: state.frames and state.step, redrawn by draw(frame).
    function player(root, state, draw, actions) {
        const render = () => {
            const frame = state.frames[state.step];
            draw(frame);
            root.querySelector(".widget-explain").textContent = frame.note;
            root.querySelector(".widget-score").textContent =
                `ขั้น ${state.step + 1}/${state.frames.length}`;
            const first = state.step === 0;
            const last = state.step === state.frames.length - 1;
            // aria-disabled keeps keyboard focus on a button that has no next step.
            for (const [act, off] of [
                ["back", first],
                ["next", last],
                ["finish", last],
            ])
                root.querySelector(`[data-act="${act}"]`).setAttribute(
                    "aria-disabled",
                    String(off),
                );
        };
        const all = {
            back: () => {
                state.step = Math.max(0, state.step - 1);
            },
            next: () => {
                state.step = Math.min(state.frames.length - 1, state.step + 1);
            },
            finish: () => {
                state.step = state.frames.length - 1;
            },
            ...actions,
        };
        root.addEventListener("click", (event) => {
            const act = event.target.closest("[data-act]")?.dataset.act;
            if (!act) return;
            all[act]();
            render();
        });
        render();
        return render;
    }

    function mountDsu(root) {
        const N = 7;
        const select = (label, key, value) =>
            `<label>${label} <select name="${key}">${Array.from(
                { length: N },
                (_, i) =>
                    `<option${i === value ? " selected" : ""}>${i}</option>`,
            ).join("")}</select></label>`;
        root.innerHTML = `
            <div class="widget-controls">
                ${select("a", "a", 0)} ${select("b", "b", 1)}
                <button type="button" data-act="unite">unite(a, b)</button>
                <button type="button" data-act="find">find(a)</button>
            </div>${BODY}${BUTTONS}`;
        let dsu;
        const state = {};
        const reset = () => {
            dsu = newDsu(N);
            state.frames = [
                {
                    par: [...dsu.par],
                    hl: [],
                    note: "ตอนเริ่มต้นทุกคนอยู่คนเดียว ลองเลือก a กับ b แล้วกด unite",
                },
            ];
            state.step = 0;
        };
        const value = (key) =>
            Number(root.querySelector(`[name="${key}"]`).value);
        // Frames are appended, so "back" can walk through earlier commands too.
        const run = (make) => {
            const start = state.frames.length;
            state.frames.push(...make());
            state.step = start;
        };
        reset();
        player(
            root,
            state,
            (f) => {
                root.querySelector(".gw-graph").innerHTML = drawForest(
                    f.par,
                    f.hl,
                );
                root.querySelector(".gw-table").innerHTML = table(
                    head("x", N),
                    [
                        row(
                            "par[x]",
                            f.par.map((p) => cell(p)),
                        ),
                    ],
                );
            },
            {
                unite: () =>
                    run(() => uniteFrames(dsu, value("a"), value("b"))),
                find: () => run(() => findFrames(dsu, value("a"))),
                reset,
            },
        );
    }

    function mountSteps(root, graph, frames, drawTable, marks) {
        root.innerHTML = BODY + BUTTONS;
        const state = { frames, step: 0 };
        player(
            root,
            state,
            (f) => {
                root.querySelector(".gw-graph").innerHTML = drawGraph(graph, {
                    ...f,
                    done: f.done ?? f.order,
                    marks: marks(f),
                });
                root.querySelector(".gw-table").innerHTML = drawTable(f);
            },
            {
                reset: () => {
                    state.step = 0;
                },
            },
        );
    }

    function mountBellman(root) {
        root.innerHTML = `
            <div class="widget-controls">
                <label>กราฟ <select name="graph">
                    <option value="normal">กราฟตัวอย่าง</option>
                    <option value="negative">กราฟที่มีวงติดลบ</option>
                </select></label>
            </div><div></div>`;
        const load = (graph) => {
            // A fresh box each time, so old click listeners go away with it.
            const box = document.createElement("div");
            root.lastElementChild.replaceWith(box);
            mountSteps(
                box,
                graph,
                bellmanFrames(graph),
                (f) => distTable(graph, f),
                () => [],
            );
        };
        root.querySelector("select").addEventListener("change", (event) =>
            load(event.target.value === "negative" ? NEGATIVE : BELLMAN),
        );
        load(BELLMAN);
    }

    const mountSearch = (label, frames) => (root) =>
        mountSteps(
            root,
            SEARCH,
            frames,
            (f) => boxView(label, f.box) + boxView("ลำดับที่เยี่ยม:", f.order),
            () => [],
        );

    const mounts = {
        dfs: (root) =>
            mountSearch("call stack (ล่าง → บน):", dfsFrames(SEARCH))(root),
        "dfs-stack": (root) =>
            mountSearch(
                "stack (ล่าง → บน):",
                searchFrames(SEARCH, "stack"),
            )(root),
        bfs: (root) =>
            mountSearch(
                "queue (หน้า → หลัง):",
                searchFrames(SEARCH, "queue"),
            )(root),
        dsu: mountDsu,
        dijkstra: (root) =>
            mountSteps(
                root,
                BASIC,
                dijkstraFrames(BASIC),
                (f) => distTable(BASIC, f),
                () => [],
            ),
        "bellman-ford": mountBellman,
        "floyd-warshall": (root) =>
            mountSteps(root, BASIC, floydFrames(BASIC), matrix, (f) =>
                [f.i, f.k, f.j].filter((v) => v !== undefined),
            ),
    };

    return {
        BASIC,
        BELLMAN,
        NEGATIVE,
        SEARCH,
        dfsFrames,
        searchFrames,
        newDsu,
        findFrames,
        uniteFrames,
        dijkstraFrames,
        bellmanFrames,
        floydFrames,
        mounts,
    };
})();

if (typeof document !== "undefined") {
    for (const [name, mount] of Object.entries(GraphWidgets.mounts))
        document.querySelectorAll(`[data-widget="${name}"]`).forEach(mount);
}
if (typeof module !== "undefined") module.exports = GraphWidgets;
