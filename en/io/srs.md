# Use on srs

This page explains how to install HINATA IO in [srs](https://github.com/nerimoe/srs) and which settings it has there. srs takes the place of segatools, and HINATA IO is a native plugin of it.

## Requirements

| Item | Requirement |
| :--- | :--- |
| HINATA IO | The 64-bit `hinata.dll`. Only 64-bit works on srs |
| srs version | Must match the version of HINATA IO, see [Matching Versions](#matching-versions) |
| Card reader | Optional |

## Installation

1. Download the 64-bit `hinata.dll` from [Releases](https://github.com/Project-HINATA/hinata-neo-pub/releases).
2. Put it into the `srs_plugins` folder next to `srs.exe`.
3. If you installed `hinata_srs.dll` before, delete it. `hinata.dll` replaces it.
4. Start srs. The plugin is named `hinata` and is listed under "Card readers".

From then on, srs keeps `hinata.dll` up to date. You do not need to replace it manually.

## Matching Versions

The plugin interface of srs is still changing, so `hinata.dll` must match srs. If it does not, srs does not load it and writes the reason to its log. The game still starts, but the card reader does not work.

| HINATA IO | srs required |
| :--- | :--- |
| 1.2.10, 1.2.11 | 0.5.0 |
| 1.2.9 | 0.4.2 |
| 1.2.8 | 0.4.1 |

srs 0.5.0 updates 1.2.9 to the new version automatically, which takes effect at the next start. Version 1.2.8 and earlier must be replaced manually once.

## With and Without a Card Reader

| Situation | Behavior |
| :--- | :--- |
| Card reader connected | The plugin answers the game's card reader commands directly with the reader, shows the game's lights on it, and can read China T-Union cards |
| No card reader | Cards that arrive over the network are placed on the card reader that srs emulates |

Both sources can be used together: cards that arrive over the network still work while a card reader is connected. If there is a card on both, the one on the card reader takes priority.

Card readers can be plugged in and unplugged while srs runs, and several can be connected at once.

To send cards over the network, see [Wireless Swipe](/en/io/remote).

## Settings

The settings are in the `[hinata]` section of `srs.toml`. You can also change them on the settings page of srs, which shows the names in the table below. On srs, HINATA IO does not read any ini file.

| Key | Name on the settings page | Default | Description |
| :--- | :--- | :--- | :--- |
| `lights` | Lights | `true` | Shows the lights of the game's card reader on the HINATA reader |
| `prefetch` | Read ahead | `true` | While the game waits to detect a card, reads the card's fixed contents in advance and caches them until the card is removed, which speeds up reading |
| `log_level` | Log level | `info` | `error`, `warn`, `info`, `debug`, or `trace` |
| `report_url` | Report URL | Empty, nothing is reported | Reports the card to this address when the game reads one |
| `brightness` | Brightness | `255` | Brightness of the card reader lights, 0 to 255 |
| `tunion` | T-Union cards | `false` | Reads China T-Union cards, which the game sees as Aime cards |
| `server_url` | Platform URL | Empty, no connection | The address to connect to for cards over the network, that is, the relay address for wireless swipe |
| `remote_password` | Remote password | Empty | The password for wireless swipe, used for end-to-end encryption |
| `cabinet_monitor` | Cabinet monitor | `false` | Reports the coins and credits of the cabinet, and whether the game runs, to the connected platform |
| `cabinet_sysfile` | sysfile.dat | Empty, `sysfile.dat` in the amfs folder of srs | The `sysfile.dat` that the cabinet monitor reads |

Changes take effect immediately, except for the following:

- `prefetch` takes effect after restarting srs.
- `cabinet_sysfile` takes effect after restarting the game.
- Removing a setting to return to its default takes effect after restarting srs.

The value of `remote_password` is not shown on the settings page. HINATA IO logs to the log of srs and does not create a separate `hinata.log`.

Example:

```toml
[hinata]
lights = true
brightness = 255
server_url = "wss://aime-ws.neri.moe/<room ID>"
remote_password = ""
```

## Features Provided by srs

On segatools, HINATA IO provides the following. On srs, they are part of srs itself, so configure them there:

- Card number files and the scan key
- Chaining other IO DLLs
- Updates, including those of `hinata.dll`

## Next Steps

- [Test the card reader in-game](/en/game-setting/sega/in_game_test)
- Send cards from your phone: [Wireless Swipe](/en/io/remote)
- Troubleshooting: [FAQ](/en/game-setting/sega/qa)
