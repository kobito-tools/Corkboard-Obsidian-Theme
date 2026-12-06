const { Plugin, debounce, setIcon } = require("obsidian");

const DEFAULT_ORDER = ["context", "count", "vault", "modified", "clock"];
const COPY = {
  context: "Current note and location",
  count: "Character and line count",
  vault: "Vault notes and today's updates",
  modified: "Current note last modified",
  clock: "Current date and time",
  hint: "Click to collapse; drag to reorder",
  reading: "Reading view",
  noUpdate: "No update information"
};
const WIDGETS = {
  context: ["file-text", COPY.context],
  count: ["text-cursor-input", COPY.count],
  vault: ["library", COPY.vault],
  modified: ["history", COPY.modified],
  clock: ["clock-3", COPY.clock]
};
const NUMBER_FORMAT = new Intl.NumberFormat("en-US");
const COUNT_DELAY_MS = 250;
const REFRESH_INTERVAL_MS = 30_000;
const SURROGATE_PAIR = /[\uD800-\uDBFF][\uDC00-\uDFFF]/g;

// Bundled so the plugin works from any install location.
const KOBITO_SVG = [
  '<svg xmlns="http://www.w3.org/2000/svg" width="64" height="64" viewBox="0 0 64 64">',
  '<g stroke="#3B4441" stroke-linecap="round" stroke-linejoin="round">',
  '<path d="M24 50l-2 7M36 50l3 7" fill="none" stroke-width="2.2"/>',
  '<path d="M13 35c0-15 7-24 19-24 11 0 18 8 18 22 0 14-8 21-19 21-11 0-18-7-18-19Z" fill="#E6E3D9" stroke-width="2.2"/>',
  '<path d="M20 23c7-5 16-5 23 0v14c-7 5-16 5-23 0Z" fill="#F6F7F2" stroke-width="1.8"/>',
  '<circle cx="28" cy="29" r="1.7" fill="#3B4441" stroke="none"/>',
  '<circle cx="36" cy="29" r="1.7" fill="#3B4441" stroke="none"/>',
  '<path d="M29 34c2 2 5 2 7 0" fill="none" stroke-width="1.5"/>',
  '<g transform="rotate(-38 44 18)">',
  '<path d="M43 7h3v17h-3z" fill="#E4B95E" stroke-width="1.2"/>',
  '<path d="m43 7 1.5-4L46 7Z" fill="#EAD8B8" stroke-width="1.1"/>',
  '<path d="M43 22h3v3h-3z" fill="#E9A8AC" stroke-width="1.1"/>',
  '</g>',
  '<path d="M28 41q8-3 16 0v14q-8-3-16 0Z" fill="#F7F1E3" stroke-width="1.7"/>',
  '<path d="M28 41q-6-3-12 0v14q6-3 12 0Z" fill="#FFFDF7" stroke-width="1.7"/>',
  '<path d="M28 41v14" fill="none" stroke-width="1.4"/>',
  '<path d="M19 45h6M19 49h5M32 45h8M32 49h6" fill="none" stroke="#4F6C84" stroke-width="1.2"/>',
  '<path d="M17 46q-5-1-7-5M43 46q6-1 8-6" fill="none" stroke-width="2.1"/>',
  '<path d="M38 40v8l2-2 2 2v-8" fill="#8197BC" stroke-width="1.1"/>',
  '</g>',
  '</svg>'
].join("");
const KOBITO_SRC = `data:image/svg+xml,${encodeURIComponent(KOBITO_SVG)}`;

module.exports = class CorkboardInfoBar extends Plugin {
  async onload() {
    const saved = (await this.loadData()) || {};
    this.state = {
      order: this.validOrder(saved.order),
      collapsed: saved.collapsed || {}
    };

    this.bar = document.createElement("div");
    this.bar.className = "corkboard-info-bar";

    const kobito = document.createElement("img");
    kobito.className = "corkboard-info-kobito";
    kobito.alt = "";
    kobito.setAttribute("aria-hidden", "true");
    kobito.src = KOBITO_SRC;
    this.bar.appendChild(kobito);

    this.widgets = document.createElement("div");
    this.widgets.className = "corkboard-info-widgets";
    this.bar.appendChild(this.widgets);
    document.body.appendChild(this.bar);

    for (const id of this.state.order) {
      const [icon, title] = WIDGETS[id];
      this.createWidget(id, icon, title);
    }

    // Typing only affects the count; recount at most once per delay.
    this.scheduleCount = debounce(() => this.updateCount(), COUNT_DELAY_MS, false);

    const update = () => this.updateAll();
    this.registerEvent(this.app.workspace.on("file-open", update));
    this.registerEvent(this.app.workspace.on("active-leaf-change", update));
    this.registerEvent(this.app.workspace.on("editor-change", this.scheduleCount));
    this.registerEvent(this.app.vault.on("create", update));
    this.registerEvent(this.app.vault.on("delete", update));
    this.registerEvent(this.app.vault.on("modify", update));
    this.registerInterval(window.setInterval(update, REFRESH_INTERVAL_MS));
    this.updateAll();
  }

  validOrder(order) {
    if (!Array.isArray(order)) return [...DEFAULT_ORDER];
    const known = order.filter((id) => DEFAULT_ORDER.includes(id));
    return [...new Set([...known, ...DEFAULT_ORDER])];
  }

  createWidget(id, icon, title) {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "corkboard-info-widget";
    button.dataset.id = id;
    button.draggable = true;
    button.title = `${title} (${COPY.hint})`;
    button.setAttribute("aria-label", button.title);
    button.classList.toggle("is-collapsed", Boolean(this.state.collapsed[id]));

    const iconElement = document.createElement("span");
    iconElement.className = "corkboard-info-widget-icon";
    setIcon(iconElement, icon);
    button.appendChild(iconElement);

    const label = document.createElement("span");
    label.className = "corkboard-info-widget-label";
    button.appendChild(label);
    this.widgets.appendChild(button);

    button.addEventListener("click", () => {
      if (this.dragging) return;
      button.classList.toggle("is-collapsed");
      this.state.collapsed[id] = button.classList.contains("is-collapsed");
      this.saveData(this.state);
    });
    button.addEventListener("dragstart", (event) => {
      this.dragging = button;
      button.classList.add("is-dragging");
      event.dataTransfer.effectAllowed = "move";
      event.dataTransfer.setData("text/plain", id);
    });
    button.addEventListener("dragover", (event) => {
      event.preventDefault();
      if (!this.dragging || this.dragging === button) return;
      const rect = button.getBoundingClientRect();
      this.widgets.insertBefore(this.dragging, event.clientX < rect.left + rect.width / 2 ? button : button.nextSibling);
    });
    button.addEventListener("drop", (event) => event.preventDefault());
    button.addEventListener("dragend", () => {
      button.classList.remove("is-dragging");
      this.dragging = null;
      this.state.order = [...this.widgets.querySelectorAll(".corkboard-info-widget")].map((item) => item.dataset.id);
      this.saveData(this.state);
    });
  }

  label(id, value) {
    const element = this.widgets?.querySelector(`[data-id="${id}"] .corkboard-info-widget-label`);
    if (element && element.textContent !== value) element.textContent = value;
  }

  number(value) {
    return NUMBER_FORMAT.format(value);
  }

  timestamp(value) {
    const date = new Date(value);
    const pad = (part) => String(part).padStart(2, "0");
    return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())} ${pad(date.getHours())}:${pad(date.getMinutes())}`;
  }

  // Non-whitespace characters, counting each surrogate pair once.
  countCharacters(text) {
    const compact = text.replace(/\s/g, "");
    return compact.length - (compact.match(SURROGATE_PAIR)?.length ?? 0);
  }

  updateCount() {
    if (!this.widgets) return;
    const editor = this.app.workspace.activeEditor?.editor;
    if (!editor) {
      this.label("count", COPY.reading);
      return;
    }
    const characters = this.countCharacters(editor.getValue());
    this.label("count", `${this.number(characters)} chars  ·  ${this.number(editor.lineCount())} lines`);
  }

  updateAll() {
    if (!this.widgets) return;
    this.scheduleCount?.cancel();

    const file = this.app.workspace.getActiveFile();
    const vault = this.app.vault.getName();
    const parent = file?.parent?.path;
    this.label("context", file ? `${file.basename}  ·  ${vault}${parent ? ` / ${parent}` : ""}` : vault);

    this.updateCount();

    const notes = this.app.vault.getMarkdownFiles();
    const now = new Date();
    const today = notes.filter((note) => {
      const modified = new Date(note.stat.mtime);
      return modified.getFullYear() === now.getFullYear()
        && modified.getMonth() === now.getMonth()
        && modified.getDate() === now.getDate();
    }).length;
    this.label("vault", `${this.number(notes.length)} notes  ·  ${this.number(today)} updated today`);

    this.label("modified", file
      ? `Updated ${this.timestamp(file.stat.mtime)}`
      : COPY.noUpdate);
    this.label("clock", this.timestamp(now));
  }

  onunload() {
    this.scheduleCount?.cancel();
    this.bar?.remove();
  }
};
