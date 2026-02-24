# owlbear-toggle-name

An [Owlbear Rodeo](https://www.owlbear.rodeo) a very basic extension to hide or reveal token names from players.

## Installation

In your Owlbear Rodeo profile, click **Add Extension** and use:

```
https://cbaconnier.github.io/owlbear-toggle-name/manifest.json
```

## Usage

Right-click any token on the **Character** layer as a GM:

- **Hide Name** — replaces the token's name with `???` for all players
- **Show Name** — restores the original name

The toggle button is only visible to the GM.

## Development

```bash
npm install
npm run dev
```

Then add the extension in your OBR profile with:
```
http://localhost:5173/manifest.json
```

## Build

```bash
npm run build
```

## License

GNU GPLv3
