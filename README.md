# Corkboard Studio

Corkboard Studio is a CSS snippet for Obsidian that turns the window into a stationery desk: a wooden desk frame, cork boards for the sidebars, sticky notes for files and folders, and a ring notebook for the note you are reading.

It is made to go with [Corkboard Info Bar](https://github.com/kobito-tools/CorkboardInfoBar), a small Obsidian plugin that puts the current note, character count, vault stats and a clock in a bar across the top of the window. With this snippet on, that bar becomes wood.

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

- Obsidian 1.5.0 or later, on the desktop. It was made and tested on macOS (Obsidian 1.15.1).
- The snippet is meant to be used with Obsidian’s default theme. With another community theme turned on, the two are likely to clash.

## Install

There are two parts. You can use the snippet alone, but it is designed together with the plugin (see [Known limitations](#known-limitations)).

| Part | What it is | Where it comes from |
|---|---|---|
| `snippets/corkboard-studio.css` | The look itself (CSS snippet) | This repository. Goes into `.obsidian/snippets/` in your vault |
| Corkboard Info Bar | The info bar (community plugin) | Obsidian’s Community plugins, or the [CorkboardInfoBar](https://github.com/kobito-tools/CorkboardInfoBar) repository |

`.obsidian` is a hidden folder. In Finder, press `⌘⇧.` to show hidden files.

### Get the files

In Terminal, run:

```bash
git clone https://github.com/kobito-tools/CorkboardStudio.git
```

Or, on this page on GitHub, click **Code → Download ZIP** and double-click the zip to unpack it.

### The CSS snippet

1. Copy `snippets/corkboard-studio.css` into `.obsidian/snippets/` in your vault. Make the `snippets` folder if it is not there.
2. In Obsidian, open **Settings → Appearance**. Under **CSS snippets**, click the reload button, then turn on `corkboard-studio`.
3. In the same screen, set **Themes** to the default theme.

### The info bar plugin

1. In **Settings → Community plugins**, turn on community plugins if you have not already (Obsidian calls this turning off Restricted mode).
2. Click **Browse**, search for “Corkboard Info Bar”, then click **Install** and **Enable**.

To install it by hand instead, see the [CorkboardInfoBar](https://github.com/kobito-tools/CorkboardInfoBar) repository. The plugin works without this snippet too; then it uses Obsidian’s own colors.

To update the snippet later, replace `corkboard-studio.css` with the new one and reload the snippet. The plugin is updated from Community plugins.

To remove the snippet, turn it off in the settings and delete `corkboard-studio.css`.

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
| Appearance → Themes | Default. The snippet sets its own colors |
| Appearance → Show ribbon | On. The ribbon becomes the row of wooden blocks |
| Window frame style | Leave it at the default (hidden). The info bar leaves room for the macOS window buttons |
| Properties in document | “Hidden”, if you show properties in the right sidebar instead. The screenshots use this |

Things to know while you use it:

- Accent color: the snippet uses its own blue-gray (light) and sea green (dark) for links and buttons, so the accent color in Settings has no effect.
- Sticky-note colors are chosen by depth (folders) or by order (bookmarks). You cannot pick a color for a single folder.
- If you add your own snippet to change something, you may need `!important`, because the snippet uses it in many places.

## Corkboard Info Bar plugin

The plugin lives in its own repository, [CorkboardInfoBar](https://github.com/kobito-tools/CorkboardInfoBar). With this snippet on, its bar is drawn as wood, with a small kobito at the left end. It has five labels:

| Label | Shows |
|---|---|
| Current note | Note name, vault name and folder |
| Count | Characters (spaces and line breaks not counted) and lines. Shows “Reading view” when the note is not being edited |
| Vault | Number of notes, and how many were changed today |
| Last changed | When the current note was last changed |
| Clock | Today’s date and the time |

- Click a label to fold it. With this snippet, a folded label is a round brass pushpin. Click again to open it.
- Drag a label to change the order.
- The plugin only reads your notes. It does not change files and does not use the network.
- The labels are in English, and the plugin is desktop only.

For details, see the plugin’s README.

## Known limitations

- **Desktop only.** The layout is not made for Obsidian on iPhone, iPad or Android. The plugin does not load there either.
- **Tested on macOS only.** The left end of the info bar leaves room for the macOS window buttons. On Windows and Linux, spacing may look off.
- **The top 44 px are kept for the info bar.** Without the plugin, an empty wooden strip stays at the top of the window. The macOS window buttons sit in that strip.
- **Do not reorder the file list with CSS `order`.** Obsidian draws the file list with virtual scrolling (only the rows on screen exist). If a snippet moves rows with `order`, rows disappear or jump while you scroll. Use Obsidian’s sort menu or a plugin to change the order. The snippet itself does not use `order`.
- **Accent color and cursor are replaced.** The accent color setting has no effect, and the mouse pointer is a pencil everywhere except in text.
- **Many `!important` rules.** Your own snippets need `!important` to override some parts.
- **Only some views get the notebook.** Markdown, PDF and Bases are drawn as a ring notebook. Canvas, graph and other views keep Obsidian’s look on the desk.
- **Narrow windows.** Below 700 px wide, frames and margins get thinner.
- The snippet turns off its animations when macOS “Reduce motion” is on.
- It changes many of Obsidian’s internal class names. A new Obsidian version can break parts of it until the snippet is updated.

### Why a snippet and not a theme

Obsidian themes are installed from `.obsidian/themes/` and listed in the community theme directory. Corkboard Studio is shipped as a snippet for now because:

- Obsidian’s [theme guidelines](https://docs.obsidian.md/Themes/App+themes/Theme+guidelines) ask themes to avoid `!important`, and the snippet uses it a lot.
- The layout expects the companion plugin (the space at the top), and a theme cannot declare that it is desktop only.

A snippet also leaves your theme choice alone, so you can turn it on and off quickly.

## For developers

### Try the demo vault

[`demo-vault/`](demo-vault) is a small vault with made-up research notes, reading notes, a project plan and daily notes. Every name in it is fictional. It is the vault used for the screenshots.

To try it, copy the snippet into it, then open it with **Open folder as vault** in Obsidian’s vault switcher:

```bash
mkdir -p demo-vault/.obsidian/snippets
```

```bash
cp snippets/corkboard-studio.css demo-vault/.obsidian/snippets/
```

For the info bar, also put the plugin’s `main.js`, `manifest.json` and `styles.css` (from the [CorkboardInfoBar](https://github.com/kobito-tools/CorkboardInfoBar) releases) into `demo-vault/.obsidian/plugins/corkboard-info-bar/`.

The demo vault already turns on the snippet and the plugin. Obsidian asks whether to trust the vault’s author before it turns on the plugin.

### Layout of the snippet

`corkboard-studio.css` starts with a table of contents. Colors are set as variables (`--cc-*`) under `:root, .theme-light` and `.theme-dark`. Textures (wood, cork, rings, paper) are inline SVG, so nothing is loaded from the network.

Section 4 styles the info bar. The plugin’s own `styles.css` places the bar and gives it a plain look with zero-specificity selectors. This snippet only sets the size variables (`--cib-height`, `--cib-inset-start`, `--cib-inset-end`) and the wooden look on top.

### Issues

Bug reports and requests are welcome in [Issues](../../issues).

### License

Corkboard Studio is released under the [MIT License](LICENSE).

The software is provided “as is”, without warranty of any kind. The author is not liable for any damage arising from its use. See [LICENSE](LICENSE) for details.

Corkboard Studio is not affiliated with or endorsed by Obsidian.
