<picture>
  <source media="(prefers-reduced-motion: reduce)" srcset="assets/nameplate-still.png">
  <img src="assets/nameplate.gif" alt="iAmChump. Open source and community builds." width="1060">
</picture>

## Hey, I’m iAmChump

I make free, open-source projects for the communities I’m part of. I’m into **PlayStation homebrew and console modding**, and I also build **Windows apps and web tools**. A lot of my projects start with something I wanted to use myself and turn into something worth sharing.

<p align="center">
  <a href="https://iamchump.github.io/NullGlyph/"><picture><source media="(prefers-reduced-motion: reduce)" srcset="assets/explore.png"><img src="assets/explore.gif" alt="Explore NullGlyph" width="223"></picture></a>
  <a href="https://github.com/iAmChump/NullGlyph/releases/latest"><img src="assets/download.png" alt="Download NullGlyph for Windows" width="223"></a>
  <a href="https://github.com/iAmChump?tab=repositories"><img src="assets/repositories.png" alt="Browse repositories" width="223"></a>
</p>

## Neon Debugger

**Play on this profile.** The scene’s flashlight went from off to on. Its address should change, while the lift and vault controls stayed untouched. Which address tracks the flashlight?

| Address | Before | After |
| :-- | --: | --: |
| `0x10B0` | 12 | 12 |
| `0x10C0` | 24 | 31 |
| `0x10D0` | 8 | 8 |

<details>
<summary>Verify 0x10B0</summary>

**Steady.** Its value was 12 in both snapshots. Try the address whose value moved.

</details>
<details>
<summary>Verify 0x10C0</summary>

**Case closed.** The value moved from 24 to 31 when the flashlight changed.

</details>
<details>
<summary>Verify 0x10D0</summary>

**Steady.** Its value stayed at 8. That rules it out.

</details>

**[Play the full Neon Debugger →](https://iamchump.github.io/iAmChump/)** Toggle the scene controls, narrow down the candidates, and race the clock. The game uses simulated memory in your browser.

## Featured project

<a href="https://iamchump.github.io/NullGlyph/">
  <img src="assets/nullglyph-card.png" alt="NullGlyph, a Windows icon, emoji, and sticker picker. Visit the project site." width="1060">
</a>

**NullGlyph** is a compact Windows picker for SVG icons, emoji, stickers, and GIFs. Browse the library offline, copy a glyph into your work, or export it with credits. [Browse the source](https://github.com/iAmChump/NullGlyph)
