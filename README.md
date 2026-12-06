# Corkboard Studio

Corkboard Studio is an Obsidian theme that turns the window into a stationery desk: a wooden desk frame, cork boards for the sidebars, sticky notes for files and folders, and a ring notebook for the note you are reading.

It pairs with [Corkboard Info Bar](https://github.com/kobito-tools/Corkboard-Obsidian-Plugin), a small Obsidian plugin that puts the current note, character count, vault stats and a clock in a bar across the top of the window. With this theme on, that bar becomes wood. Each one also works on its own.

Corkboard Studio is part of [kobito-tools](https://github.com/kobito-tools), a series of small Mac tools.

![Corkboard Studio in light mode](docs/images/overview-light.jpg)

![Corkboard Studio in dark mode](docs/images/overview-dark.jpg)

All screenshots were taken in the made-up vault in [`demo-vault/`](demo-vault). Obsidian’s own labels appear in Japanese because the app was set to Japanese.

## What it looks like

![Folders opening, then search and bookmarks](docs/images/demo.gif)

| Part | What it looks like |
|---|---|
| Desk | One wooden desk behind the whole window. Light oak in light mode, walnut in dark mode |
| Sidebars | Cork boards in a wooden frame |
| File list | Each folder and file is a sticky note. Folder colors change with depth: yellow, green, blue, red, then round again. Files are parchment. The selected note curls up at its right edge |
| Search results | Each file is a sheet taped to the cork, with its matches on small index cards |
| Bookmarks | Slim pastel sticky notes with a red ribbon. Items in a group keep the group’s color |
| Right sidebar | Properties, outline, backlinks and the other views sit on one taped notice sheet |
| Tabs | Metal nameplates on a wooden rail. The active tab is polished brass |
| Note | A ring notebook page with binding rings along the top, for Markdown, PDF and Bases |
| Buttons | Sidebar buttons are ball-pins: blue for tabs, green for actions, coral for the collapse toggle. Help and Settings are brass pushpins. The left ribbon is a row of wooden blocks |
| Other details | A pencil cursor, ruled filter boxes, kraft-paper toggles with a pushpin thumb |

### Parts of the screen

![Numbered parts of the screen](docs/images/anatomy.jpg)

| No. | Part |
|---|---|
| 1 | Info bar (Corkboard Info Bar plugin) |
| 2 | Left ribbon: wooden blocks |
| 3 | Ball-pin buttons |
| 4 | File list: sticky notes, colored by folder depth |
| 5 | Tab nameplates and the brass “+” badge |
| 6 | Ring notebook |
| 7 | Properties on a taped notice sheet |
| 8 | Cork board |
| 9 | Wooden desk |

### Close-ups

File list, light and dark. The folder colors follow the depth of the folder.

![File list in light and dark mode](docs/images/file-list.jpg)

Search results. Each file is pinned to the board as its own sheet.

![Search results in light and dark mode](docs/images/search.jpg)

| Bookmarks | Properties (right sidebar) |
|---|---|
| ![Bookmarks](docs/images/bookmarks.jpg) | ![Properties in light and dark mode](docs/images/properties.jpg) |

Tabs, light and dark.

![Tab nameplates](docs/images/tabs.jpg)

The ring notebook.

![Ring notebook](docs/images/notebook.jpg)

The info bar, light and dark.

![Info bar](docs/images/info-bar.jpg)

## Requirements

- Obsidian 1.5.0 or later. Made for the desktop and tested on macOS (Obsidian 1.15.1). On iPhone, iPad and Android it loads, but it is not designed for small screens (see [Known limitations](#known-limitations)).

## Install

There are two parts. Both are in Obsidian’s community lists, and each works without the other.

| Part | What it is | Needed? |
|---|---|---|
| Corkboard Studio | The look (community theme) | Yes |
| [Corkboard Info Bar](https://github.com/kobito-tools/Corkboard-Obsidian-Plugin) | The info bar at the top (community plugin) | Optional |

### The theme

1. In Obsidian, open **Settings → Appearance**.
2. Next to **Themes**, click **Manage**, search for “Corkboard Studio”, then click **Install and use**.

### The info bar plugin (optional)

1. In **Settings → Community plugins**, turn on community plugins if you have not already (Obsidian calls this turning off Restricted mode).
2. Click **Browse**, search for “Corkboard Info Bar”, then click **Install** and **Enable**.

| Theme | Plugin | Result |
|---|---|---|
| On | Off | The desk, cork boards and notebook. No bar, and no empty space at the top |
| Off | On | A plain bar in Obsidian’s own colors |
| On | On | A wooden bar with paper labels and brass pushpins |

Themes and plugins update from the same screens (**Manage** for the theme, **Check for updates** for the plugin). To remove the theme, choose another one in **Settings → Appearance → Themes**, then uninstall it under **Manage**.

### By hand

If you cannot use the community lists, install the theme by hand:

1. Download `theme.css` and `manifest.json` from the [latest release](../../releases/latest).
2. In your vault, make the folder `.obsidian/themes/Corkboard Studio/` and put the two files in it. The folder name must be exactly `Corkboard Studio`. `.obsidian` is a hidden folder; in Finder, press `⌘⇧.` to show it.
3. In **Settings → Appearance → Themes**, choose **Corkboard Studio**. If it is not in the list, restart Obsidian.

To install the plugin by hand, see the [Corkboard-Obsidian-Plugin](https://github.com/kobito-tools/Corkboard-Obsidian-Plugin) repository.

If you used an earlier version of Corkboard Studio as a CSS snippet, turn the snippet off and delete `corkboard-studio.css` from `.obsidian/snippets/` before you switch to the theme.

## Settings and use

### Light and dark

Both modes are built in. Switch with **Settings → Appearance → Base color scheme**. If you choose “Adapt to system”, the desk follows macOS.

| Mode | Desk | Cork | Paper |
|---|---|---|---|
| Light | Natural oak | Bright cork | White and parchment |
| Dark | Walnut | Dark cork | Dim paper with light ink |

### Settings that work well with it

| Setting | Suggestion |
|---|---|
| Appearance → Show ribbon | On. The ribbon becomes the row of wooden blocks |
| Window frame style | Leave it at the default (hidden). The info bar leaves room for the macOS window buttons |
| Properties in document | “Hidden”, if you show properties in the right sidebar instead. The screenshots use this |

Things to know while you use it:

- Your text font and font size in **Settings → Appearance** are used as usual. The theme’s default text font is the system font.
- Accent color: the theme uses its own blue-gray (light) and sea green (dark) for links and buttons, so the accent color in Settings has no effect.
- Sticky-note colors are chosen by depth (folders) or by order (bookmarks). You cannot pick a color for a single folder.
- To change something with your own CSS snippet, most parts can be overridden with plain selectors. A few rules still use `!important` (see [Known limitations](#known-limitations)).

## Corkboard Info Bar plugin

The plugin lives in its own repository, [Corkboard-Obsidian-Plugin](https://github.com/kobito-tools/Corkboard-Obsidian-Plugin). With this theme on, its bar is drawn as wood, with a small kobito at the left end. It has five labels:

| Label | Shows |
|---|---|
| Current note | Note name, vault name and folder |
| Count | Characters (spaces and line breaks not counted) and lines. Shows “Reading view” when the note is not being edited |
| Vault | Number of notes, and how many were changed today |
| Last changed | When the current note was last changed |
| Clock | Today’s date and the time |

- Click a label to fold it. With this theme, a folded label is a round brass pushpin. Click again to open it.
- Drag a label to change the order.
- The plugin only reads your notes. It does not change files and does not use the network.
- The labels are in English, and the plugin is desktop only.

For details, see the plugin’s README.

## Known limitations

- **Made for the desktop.** On iPhone, iPad and Android the theme loads and stays usable, but the layout is not designed for small screens. The plugin is desktop only.
- **Tested on macOS only.** The left end of the info bar leaves room for the macOS window buttons. On Windows and Linux, spacing may look off.
- **The info bar is 44 px high with this theme.** The space is kept only while the plugin is on. Without it, the window starts at the tabs as usual.
- **Do not reorder the file list with CSS `order`.** Obsidian draws the file list with virtual scrolling (only the rows on screen exist). If a CSS snippet moves rows with `order`, rows disappear or jump while you scroll. Use Obsidian’s sort menu or a plugin to change the order. The theme itself does not use `order`.
- **Accent color and cursor are replaced.** The accent color setting has no effect, and the mouse pointer is a pencil everywhere except in text.
- **A few `!important` rules remain.** 35 declarations keep the paper and wood looks against Obsidian’s own hover and selection styles, plus one for “Reduce motion”. To change those parts with your own snippet, you need `!important` too.
- **Only some views get the notebook.** Markdown, PDF and Bases are drawn as a ring notebook. Canvas, graph and other views keep Obsidian’s look on the desk.
- **Narrow windows.** Below 700 px wide, frames and margins get thinner.
- The theme turns off its animations when macOS “Reduce motion” is on.
- It changes many of Obsidian’s internal class names. A new Obsidian version can break parts of it until the theme is updated.

## For developers

### Try the demo vault

[`demo-vault/`](demo-vault) is a small vault with made-up research notes, reading notes, a project plan and daily notes. Every name in it is fictional. It is the vault used for the screenshots.

To try it, copy the theme into it, then open it with **Open folder as vault** in Obsidian’s vault switcher:

```bash
mkdir -p "demo-vault/.obsidian/themes/Corkboard Studio"
```

```bash
cp theme.css manifest.json "demo-vault/.obsidian/themes/Corkboard Studio/"
```

For the info bar, also put the plugin’s `main.js`, `manifest.json` and `styles.css` (from the [Corkboard-Obsidian-Plugin](https://github.com/kobito-tools/Corkboard-Obsidian-Plugin) releases) into `demo-vault/.obsidian/plugins/corkboard-info-bar/`.

The demo vault already selects the theme and turns on the plugin. Obsidian asks whether to trust the vault’s author before it turns on the plugin.

### Layout of the theme

`theme.css` starts with a table of contents. Colors are set as variables (`--cc-*`) under `:root, .theme-light` and `.theme-dark`. Textures (wood, cork, rings, paper) are inline SVG, so nothing is loaded from the network.

Section 4 styles the info bar. The plugin’s own `styles.css` places the bar and gives it a plain look with zero-specificity selectors. This theme only sets the size variables (`--cib-height`, `--cib-inset-start`, `--cib-inset-end`) and the wooden look on top, and only while the plugin is on (`body.corkboard-info-bar-active`).

### Issues

Bug reports and requests are welcome in [Issues](../../issues).

### License

Corkboard Studio is released under the [MIT License](LICENSE).

The software is provided “as is”, without warranty of any kind. The author is not liable for any damage arising from its use. See [LICENSE](LICENSE) for details.

Corkboard Studio is not affiliated with or endorsed by Obsidian.
