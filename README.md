<div align="center">

# Pixkit

### Infinite Pixel Art, Sprite Animation, Tilemap, Quick VFX & 3D Voxel Workspace

**Create sprites, frame-by-frame animations, autotiled maps, procedural VFX, and painted 3D voxel models side by side on a single infinite canvas.**

[![Platform](https://img.shields.io/badge/Platform-Windows%2010%2F11%20(64--bit)-35352F?style=flat-square)](https://github.com/pixkitstudio/pixkit/releases)
[![Release](https://img.shields.io/github/v/release/pixkitstudio/pixkit?style=flat-square&color=6E967A)](https://github.com/pixkitstudio/pixkit/releases)
[![License](https://img.shields.io/badge/License-Freeware%20(Proprietary)-A18A68?style=flat-square)](LICENSE)
[![Website](https://img.shields.io/badge/Website-pixkit.co-6E8898?style=flat-square)](https://pixkit.co/)

[Download for Windows](https://github.com/pixkitstudio/pixkit/releases) · [Official Website](https://pixkit.co/) · [Report an Issue](https://github.com/pixkitstudio/pixkit/issues)

</div>

---

## What Is Pixkit?

Most pixel art tools force your project into isolated single-canvas tabs—pushing moodboards to a reference app, maps to a tile editor, and props to a separate 3D utility.

**Pixkit** brings the entire 2D and hybrid 2.5D/3D game-art workflow onto **one unbounded infinite canvas (`5%–6400%` zoom)** with crisp Nearest-Neighbor rendering. Keep your character sheets, walk cycles, autotiled levels, reference images, sticky notes, palettes, reusable symbols, and painted voxel props in view at the same time.

- **Fast & Lightweight Desktop App:** Built with Tauri 2 + Rust + Canvas 2D / WebGL2 (`~2.3 MiB` compact Windows installer).
- **Offline-First & Private:** Works 100% locally with no mandatory account or cloud lock-in; optional telemetry is disabled by default.
- **Crash-Safe Saving:** Uses native `.pxk` packages, atomic file commits, and write-ahead log (WAL) session recovery.

---

## Core Capabilities

### Infinite Canvas & Multi-Object Workspace
- Work simultaneously across **9 canvas object types**: `Pixel Art`, `Tilemap`, `3D Model`, `Reference Image`, `Palette Pin`, `Sticky Note`, `Text Note`, `Symbol Instance`, and `Group`.
- **Interactive Split View** lets you paint single-pixel detail at high magnification in one pane while watching the full composition live in the other (plus an independent **Preview Window (`F9`)**).
- **Smart Alignment Guides**, configurable `Snap to Grid`, **Custom N×M Pixel Guides**, and seamless **3×3 Tiled Wrap Preview**.
- **Multiple Document Tabs** with independent cameras, histories, and crash recovery.

### Pixel-Exact Drawing & Layer Pipeline
- **Precision Tools:** Pencil, Eraser, Line (pixel-art angle snapping & `Shift+Click` straight-line continuation), Quadratic/Cubic Bézier Pixel Curves, 2D & Isometric Shapes, Scanline Flood Fill (`4-way`/`8-way`, contiguous/global), Linear/Radial Dithered Gradients, Hue-Preserving Palette Ramp Shading, Eyedropper, Pixel Text (`3×5` / `5×7`), and Marquee / Lasso / Polygonal Lasso / Magic Wand Selections.
- **Pixel-Perfect & Symmetry:** L-corner filtering on Pencil and 1px Eraser, configurable right-click actions (`Secondary Color`, `Erase`, `Eyedropper`, `Context Menu`), horizontal/vertical/quad symmetry, `2..16`-fold draggable radial mandala symmetry, and 5 isometric mirror axes.
- **Transformations & Brushes:** 9-handle on-canvas **Free Transform Gizmo** (`Nearest`, `Scale2x`, `RotSprite`), selection `Expand +1` / `Contract -1` / `Border` / `Smooth` / `Feather`, `1px`/`8px` keyboard nudging, 11 dithering patterns, and custom capture-able brush presets (`Ctrl+B`, `Alt+1..9` hotkeys).
- **19 Blend Modes & Clipping:** Full Aseprite-compatible blend mode parity, layer groups, opacity, alpha lock, and `source-atop` clipping masks.
- **Smart Assistance & Retro Guardrails:** Directional **Smart Shading**, 6-mode **Smart Outline**, **Pixel Polish** (jaggie/banding cleanup), **Indexed Color Mode** (`8-bit`) with live palette remapping, and **Hardware Constraint Profiles** (`NES`, `Game Boy DMG`, `SNES 4bpp`, `PICO-8`, `TIC-80`).

### Animation Timeline & Retro Audio Cues
- Organize frames with drag-reorderable timelines, custom frame durations, **Linked Cels**, draggable color-coded **Frame Tags** (`Forward`, `Reverse`, `Ping-Pong`), and **Onion Skinning** with a pinnable key reference frame.
- **60 FPS Palette Cycling** channels for water, fire, and retro UI shimmer without duplicating frames.
- **Built-In Retro Audio Cues:** Zero-dependency Web Audio SFX markers (`footstep`, `hit`, `jump`, `coin`, `laser`, `blip`) attached directly to frames.

### 2D & Isometric Tilemaps + Modular Symbols
- Paint multi-layer **Orthogonal** and **Diamond 2:1 Isometric** tilemaps with D4 tile transforms (`Flip H`, `Flip V`, `Rotate 90°`), depth sorting, layer elevation offsets, multi-tile stamps, and **16-tile**, **47-tile blob**, and **Wang (`corner`/`edge`/`mixed`)** terrain autotiling.
- Extract, split, and deduplicate tilesets directly from sprites or external PNG sprite sheets, and maintain **two-way live sync** between source sprites and tilemaps.
- Round-trip **Tiled (`.tmx`, `.tsx`, `.tmj`)** and **LDtk (`.ldtk`)** maps.
- Build **Reusable Symbols** (`.pxsym`) with nested hierarchy protection (up to 16 levels), non-destructive palette/tint/playback overrides, and a **Modular Symbol Studio**.

### 3D Voxel Studio & Quick VFX
- **Direct-Paint 3D Box & Voxel Studio:** Sculpt primitives, paint textures straight onto 3D faces with WebGL2 rendering (and automatic CPU fallback), orbit/pan in full-page 3D stage mode, export `.obj` / `.gltf 2.0`, or bake **8-direction / 2.5D Turntable sprite sheets**.
- **Quick VFX Studio:** Generate deterministic seeded animations across **8 procedural generators** and **76 presets** (explosions, fire, smoke, slashes, lightning, magic bursts, impacts) with two non-destructive editable layers.

### Safe Scripting, Aseprite Interop & Export Pipeline
- **Zero-Eval JS Plugin & Script Studio (`Ctrl+Shift+P`):** Automate multi-frame and multi-layer workflows using a sandboxed AST JavaScript engine (`p.*` API, execution timeout guard, single-step undo) and 10 built-in plugins.
- **3-Stage Aseprite Import & Export:** Inspect `.ase`/`.aseprite` compatibility before importing, run dry-run validation, and export back to Aseprite with frame tags, slices, blend modes, linked cels, and per-frame baked `clippingMask` layers.
- **Engine-Ready Outputs & Headless CLI:** Export `1x–16x` Nearest-Neighbor PNGs, Indexed PNGs, Sprite Sheets + JSON (`Generic`, `Godot .tres`, `Unity`, `Phaser`), GIF89a, APNG, crisp SVG, presentation cards, and `itch.io` asset packs via Butler CLI—plus automation via the headless `pixkit-cli` tool.

---

## Download & Getting Started (Windows)

1. Visit the [GitHub Releases](https://github.com/pixkitstudio/pixkit/releases) page (or [pixkit.co](https://pixkit.co/)) and download the latest `Pixkit_<version>_x64-setup.exe` installer along with its `.sha256` checksum file.
2. *(Optional)* Verify the installer checksum locally in PowerShell:
   ```powershell
   Get-FileHash .\Pixkit_<version>_x64-setup.exe -Algorithm SHA256
   ```
3. Run the installer (installs cleanly for the current Windows user with `.pxk` file association).
   > **SmartScreen Note:** Because current freeware releases are unsigned, Windows Defender SmartScreen may display a prompt on first launch. After verifying the SHA-256 checksum from GitHub Releases, click **More info → Run anyway**.
4. Create a new workspace or drag and drop `.pxk`, `.aseprite`, `.ase`, `.png`, `.bmp`, `.tmx`, `.tmj`, or `.ldtk` files directly onto the canvas.

---

## Keyboard & Workflow Highlights

| Action | Shortcut (Default) |
|---|---|
| Move / Transform / Selection | `V` / `M` (`Ctrl/Shift+Arrow`: 1px nudge, `Ctrl+Shift+Arrow`: 8px) |
| Pencil / Eraser | `B` / `E` (`Shift+Click` draws straight line from last stroke) |
| Line / Curve / Shape | `L` / `Shift+L` / `U` |
| Flood Fill / Shading / Gradient | `G` / `J` / `Shift+G` |
| Eyedropper / Quick Pick | `I` (`Alt+Click` temporary pick, or configure Right-Click in Preferences) |
| Preview Window / Focus Mode | `F9` / `Tab` |
| Command Palette / Preferences | `Ctrl+K` / `Ctrl+,` |
| Customizable Keymap Profiles | `Default`, `Aseprite`, and `Photoshop` presets |

---

## System Specifications

| Specification | Details |
|---|---|
| **Operating System** | Windows 10 / Windows 11 (64-bit) |
| **Desktop Architecture** | Tauri 2 + Rust backend (`~2.3 MiB` NSIS installer) |
| **Themes & Accessibility** | Warm Minimal (Light) & Warm Obsidian (Dark), customizable canvas backdrop & checkerboard, tablet/stylus pressure & tilt support |
| **Project Format** | `.pxk` portable project packages + automatic local WAL crash recovery |
| **Supported Interop** | `.ase` / `.aseprite`, `.png`, `.bmp`, `.gif`, `.apng`, `.svg`, `.tmx`, `.tsx`, `.tmj`, `.ldtk`, `.obj`, `.gltf`, `.gpl`, `.pal`, `.hex`, `.pxsym`, `.pxbrush` |

---

## License

**Pixkit** is distributed as **Proprietary Freeware** — free to download and use for personal, educational, and commercial creative work at zero cost.

- You retain **100% ownership** of all sprites, animations, tilemaps, 3D models, and exported assets you create with Pixkit.
- Source code and application binaries are closed-source and may not be redistributed, resold, or reverse-engineered. See [`LICENSE`](LICENSE) and [`THIRD_PARTY_NOTICES.txt`](THIRD_PARTY_NOTICES.txt) for full details.

---

## Links & Support

- **Website:** [https://pixkit.co](https://pixkit.co/)
- **Releases & Downloads:** [https://github.com/pixkitstudio/pixkit/releases](https://github.com/pixkitstudio/pixkit/releases)
- **Bug Reports & Feature Feedback:** [https://github.com/pixkitstudio/pixkit/issues](https://github.com/pixkitstudio/pixkit/issues)
