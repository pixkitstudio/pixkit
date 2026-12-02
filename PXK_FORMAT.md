# Pixkit .pxk Project Format

Pixkit saves projects as plain UTF-8 JSON files with a .pxk extension. Nothing is encrypted or locked behind a proprietary container. You can open any .pxk file in a text editor or read its contents with a short script in Python, Node.js, or Rust.

---

## File Structure

A saved .pxk file contains these top-level fields:

    {
      "format": "pixkit-workspace-package",
      "schemaVersion": 4,
      "appVersion": "1.0.0",
      "createdAt": "2026-12-02T12:00:00.000Z",
      "name": "Hero.pxk",
      "scene": { ... },
      "cels": { ... }
    }

- format: Always "pixkit-workspace-package" for saved .pxk files.
- schemaVersion: Current schema version is 4.
- appVersion: Pixkit version that wrote the file.
- createdAt: ISO-8601 UTC timestamp.
- name: Project filename.
- scene: Camera position/zoom, canvas objects (sprites, tilemaps, 3D models, references, notes, palettes, symbols, groups), layer trees, animation frames, tags, and palette data.
- cels: Dictionary mapping cel keys to Base64-encoded PCEL binary buffers.

---

## Binary PCEL Layout

Each entry in cels decodes to a 24-byte little-endian header, followed by the pixel payload, followed by a 4-byte CRC32 checksum:

- Bytes 0..4: ASCII magic header "PCEL" (0x50 0x43 0x45 0x4C)
- Bytes 4..6: Version (uint16 LE, currently 1)
- Bytes 6..8: Encoding (uint16 LE: 0 = Raw RGBA8888, 1 = Zlib DEFLATE)
- Bytes 8..12: offsetX (int32 LE)
- Bytes 12..16: offsetY (int32 LE)
- Bytes 16..20: width in pixels (uint32 LE)
- Bytes 20..24: height in pixels (uint32 LE)
- Bytes 24..N: Pixel payload (width * height * 4 bytes once decoded)
- Last 4 bytes: IEEE 802.3 CRC32 over bytes 0..N (uint32 LE)

Key naming inside cels:
- 2D sprite frame 0: objectId:layerId
- 2D sprite frame N: objectId:layerId:fN (linked cels reuse their target frame key)
- 3D model face texture: objectId:textureKey
- Tilemap tile: objectId:tile_tileId
- Asset library / reference image: __assets__:celKey / __references__:celKey

---

## Reading Pixel Data in Python

    import base64, json, struct, zlib

    with open("MySprite.pxk", "r", encoding="utf-8") as f:
        pkg = json.load(f)

    for key, b64 in pkg["cels"].items():
        raw = base64.b64decode(b64)
        assert raw[:4] == b"PCEL"
        version, encoding, ox, oy, w, h = struct.unpack("<HHiiII", raw[4:24])
        payload = raw[24:-4]
        rgba = zlib.decompress(payload) if encoding == 1 else payload
        assert len(rgba) == w * h * 4
        print(f"{key}: {w}x{h} px ({len(rgba)} RGBA bytes)")
