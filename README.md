# Corkboard Studio

Corkboard Studio is an Obsidian theme that turns the window into a stationery desk: a wooden desk frame, cork boards for the sidebars, sticky notes for files and folders, and a ring notebook for the note you are reading.

Corkboard Studio is part of [kobito-tools](https://github.com/kobito-tools), a series of small Mac tools.

![Corkboard Studio in light mode](docs/images/overview-light.jpg)

![Corkboard Studio in dark mode](docs/images/overview-dark.jpg)

All screenshots were taken in a small vault of made-up notes, with Obsidian set to English.

## Features

![Folders opening, then search and bookmarks](docs/images/demo.gif)

| Part | Look |
|---|---|
| Desk and sidebars | A wooden desk with cork boards in wooden frames. Light oak in light mode, walnut in dark mode |
| File list | Sticky notes. Folder colors change with depth; the open note curls up at its edge |
| Search and bookmarks | Search results are sheets taped to the cork. Bookmarks are pastel sticky notes |
| Tabs | Metal nameplates on a wooden rail. The active tab is brass |
| Note | A ring notebook page |
| Buttons | Ball-pins and brass pushpins. The left ribbon is a row of wooden blocks |

## Requirements

- Obsidian 1.5.0 or later, on the desktop.

## Install

### The theme

1. In Obsidian, open **Settings → Appearance**.
2. Next to **Themes**, click **Manage**, search for “Corkboard Studio”, then click **Install and use**.

### The info bar plugin (optional)

With the [Corkboard Studio Info Bar](https://github.com/kobito-tools/Corkboard-Obsidian-Plugin) plugin, a bar across the top of the window shows the current note, its character count, vault stats and a clock. With this theme on, the bar is drawn as wood. The theme and the plugin each work on their own.

1. In **Settings → Community plugins**, turn on community plugins if you have not already.
2. Click **Browse**, search for “Corkboard Studio Info Bar”, then click **Install** and **Enable**.

### By hand

1. Download `theme.css` and `manifest.json` from the [latest release](../../releases/latest).
2. In your vault, make the folder `.obsidian/themes/Corkboard Studio/` and put the two files in it. The folder name must be exactly `Corkboard Studio`. `.obsidian` is a hidden folder; in Finder, press `⌘⇧.` to show it.
3. In **Settings → Appearance → Themes**, choose **Corkboard Studio**. If it is not in the list, restart Obsidian.

To install the plugin by hand, see the [plugin’s README](https://github.com/kobito-tools/Corkboard-Obsidian-Plugin#by-hand).

## Use

- Light and dark mode are both built in. Switch with **Settings → Appearance → Base color scheme**.
- Turn on **Settings → Appearance → Show ribbon** to see the row of wooden blocks.
- Your text font and font size settings are used as usual.
- Folder colors follow the folder depth, and bookmark colors follow their order. You cannot pick a color for a single folder.

## Known limitations

- **Made for the desktop and tested on macOS only.** On phones and tablets it loads, but the layout is not designed for small screens.
- **Accent color and cursor are replaced.** The accent color setting has no effect, and the pointer is a pencil everywhere except in text.
- **Only some views get the notebook.** Markdown, PDF and Bases are drawn as a ring notebook. Canvas, graph and other views keep Obsidian’s look.
- **Obsidian updates can break parts of the look** until the theme is updated.

## Issues

Bug reports and requests are welcome in [Issues](../../issues).

## License

Corkboard Studio is released under the [MIT License](LICENSE).

The software is provided “as is”, without warranty of any kind. The author is not liable for any damage arising from its use. See [LICENSE](LICENSE) for details.

Corkboard Studio is not affiliated with or endorsed by Obsidian.
