// Mermaid draws a translucent light-grey box behind edge labels, which shows in
// dark mode. Diagrams live in closed shadow roots that extra_css cannot reach,
// so hand each one a stylesheet as it is created.
(() => {
    const sheet = new CSSStyleSheet();
    sheet.replaceSync(
        ".labelBkg { background-color: transparent !important; }",
    );
    const attachShadow = Element.prototype.attachShadow;
    Element.prototype.attachShadow = function (options) {
        const root = attachShadow.call(this, options);
        if (this.classList.contains("mermaid"))
            root.adoptedStyleSheets = [sheet];
        return root;
    };
})();
