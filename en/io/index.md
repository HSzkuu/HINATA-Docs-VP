# HINATA IO

HINATA IO is a DLL (`hinata.dll`) for the game PC that passes cards to the game. Cards can come from a HINATA card reader connected over USB, or from HINATA Go by [wireless swipe](/en/io/remote). It also works without a card reader.

For the changes in each version, see [What's New](/en/whats-new).

## Three Hosts

HINATA IO is a single DLL. It tells its host by the program that calls it, so you do not need a different file for each host.

| Host | Loaded as | Architecture | Page |
| :--- | :--- | :--- | :--- |
| sins | Native plugin | 64-bit only | [Use on sins](/en/io/sins) |
| segatools | `aimeio` DLL | 64-bit or 32-bit | [Use on segatools](/en/io/segatools) |
| TAL (Taiko no Tatsujin) | Card reader DLL | 64-bit | [Bandai Namco](/en/game-setting/bandai-namco/) |

[sins](https://github.com/nerimoe/sins) is an alternative to segatools. Use one or the other.

## Download

Releases are published at [Project-HINATA/hinata-neo-pub](https://github.com/Project-HINATA/hinata-neo-pub/releases).

| File | Description |
| :--- | :--- |
| `hinata.dll` | 64-bit |
| `hinata-x86_64-pc-windows-gnu-<version>.dll` | 64-bit, identical to `hinata.dll` |
| `hinata-i686-pc-windows-gnu-<version>.dll` | 32-bit |

For other download links, see the [Download Center](/en/downloads).

## What Works Without a Card Reader

On segatools:

| No card reader needed | Card reader needed |
| :--- | :--- |
| Card number files and the scan key | Reading cards over USB |
| Wireless swipe | Card reader lights |
| `dllMux` (chaining other `aimeio` DLLs) | Hot-plugging and multiple readers |
| `reportUrl` (reporting cards) | |
| Automatic updates | |
| Cabinet monitor | |

On sins, cards that arrive over the network are placed on the card reader that sins emulates.

HINATA IO does not check for a minimum card reader firmware version.

## Features by Host

| Feature | sins | segatools | TAL |
| :--- | :--- | :--- | :--- |
| Reading cards over USB | ✓ | ✓ | ✓ |
| Wireless swipe | ✓ | ✓ | ✓ |
| Card number files and the scan key | Provided by sins | ✓ | ✗ |
| Chaining other IO DLLs | Provided by sins | ✓ (`dllMux`) | ✗ |
| Updating `hinata.dll` | Provided by sins | ✓ (`autoUpdate`) | ✓ (`autoUpdate`) |
| Showing the game's lights on the reader | ✓ | ✓ | ✗ |
| China T-Union cards | ✓ | ✓ | ✓ |
| Reporting cards | ✓ | ✓ | ✓ |
| Cabinet monitor | ✓ | ✓ | ✗ |
| Hot-plugging and multiple readers | ✓ | ✓ | ✓ |
| Where the settings are | `[hinata]` in `sins.toml` | `hinata.ini` or `segatools.ini` | `hinata.ini` |

"✓" means available, "✗" means not available, and "Provided by sins" means that sins has this feature itself.

The cabinet monitor reads amdaemon's `sysfile.dat`. It does not start for games without this file, such as Taiko no Tatsujin.
