# @oddevan/astro-obsidian-toolkit

## `1.0.0`: Initial Release

- `obsidianFilter`: Satteri plugin for Obsidian-style wikilinks
- `obsidianTitle`: Astro function for getting title from filename

## `1.0.1`

- Fix npm packaging and actually include the `dist` files, not the `src` files.

## `1.1.0`

- `obsidianFilterWithCallback`: Function that accepts a callback function to filter the final URL. Allows fix for web
  hosts that automatically add trailing slashes.
- `obsidianFilter` is now aliased to `obsidianFilterWithCallback(url => url)`.

## `1.1.1`

- Fix exporting of `obsidianFilterWithCallback` and `type obsidianFilterCallback`.
