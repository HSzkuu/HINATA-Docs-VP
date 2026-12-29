# Use on segatools

This page explains how to have segatools load HINATA IO as its `aimeio` DLL, and lists all of its settings. If you prefer not to edit files, [HINATA Client](/en/game-setting/sega/hinata-client/) can do the same configuration for you.

::: warning
If you play SDHD 2.55 (CHUNITHM), read the [notice](/en/notice) first.
:::

## Requirements

| Item | Requirement |
| :--- | :--- |
| HINATA IO | `hinata.dll` for 64-bit games, `hinata-i686-pc-windows-gnu-<version>.dll` for 32-bit games |
| segatools | A version that supports `aimeio` |
| Card reader | Optional, see [What Works Without a Card Reader](/en/io/#what-works-without-a-card-reader) |

If you are not using `fufubot_segatools`, download supported segatools from [Project-HINATA/segatools-banafix](https://github.com/Project-HINATA/segatools-banafix/releases) and replace the corresponding `xxxhook.dll` of the game. Otherwise, Banapassport-compatible cards whose number starts with `3` cannot be scanned, including legacy Banapass and Hikari IC.

The game must already be able to connect to the network: it shows a green globe icon after it starts.

If you changed AMDaemon's card reader port as described in [Change the Game's Port Number](/en/game-setting/sega/manual/serial/com_port), restore it first.

## Installation

1. Download the DLL from [Releases](https://github.com/Project-HINATA/hinata-neo-pub/releases) and put it into the game folder, next to `amdaemon.exe`, `inject.exe`, and `segatools.ini`.
2. In `segatools.ini`, enable the card reader hook and point `aimeio` to the DLL:

   ```ini
   [aime]
   enable=1

   [aimeio]
   path=hinata.dll
   ```

   For the 32-bit DLL, set `path` to its file name.

3. Start the game.

If only the Enter key scans a card, and the card reader has no lights and does not read cards, your segatools does not support `aimeio`. Use a different build of segatools.

## Limitations of segatools

The following are caused by segatools itself, and HINATA IO cannot fix them:

- You cannot log in to official SEGA servers (SDGA, SDGS, etc.) with an `Amusement IC` card. Local and private servers are not affected.
- Only some builds of segatools can read Banapassport-compatible cards whose number starts with `3`, see [Requirements](#requirements). These cards have no Amusement IC logo, and the text on the back is in English, Korean, or Chinese.
- Some builds of segatools have incomplete FeliCa support. If FeliCa cards other than `Amusement IC`, such as `Hime`, cause problems, use a different build of segatools or [serial mode](/en/game-setting/sega/manual/serial/).

## Order of Card Sources

HINATA IO asks the card sources in this order:

1. Card number files and the scan key
2. A HINATA card reader connected over USB
3. [Wireless swipe](/en/io/remote) (relay)
4. Other `aimeio` DLLs chained with `dllMux`

## Where the Settings Are

HINATA IO looks for these files in order:

1. `hinata.ini` in the current directory
2. The file that the environment variable `SEGATOOLS_CONFIG_PATH` points to
3. `segatools.ini` in the current directory

The settings go into the `[aimeio]` and `[aime]` sections. If there is also a `[hinata]` section, its keys take priority over the same keys in `[aimeio]`.

## Keys of `[aimeio]`

| Key | Default | Description |
| :--- | :--- | :--- |
| `logLevel` | `info` | Log level |
| `reportUrl` | Empty | The address to report cards to. It receives a POST when a card is scanned and a DELETE when it is removed |
| `autoUpdate` | `1` | Updates `hinata.dll` automatically |
| `updateMirror` | Empty | Mirror for updates: a prefix that is put in front of the download address, such as `https://ghproxy.net/` |
| `brightness` | `255` | Brightness of the card reader lights |
| `tunion` | `0` | Reads China T-Union cards |
| `serverUrl` | Empty | Relay address for wireless swipe, see [Wireless Swipe](/en/io/remote) |
| `remotePassword` | Empty | Password for wireless swipe |
| `dllMux` | Empty | Paths of other `aimeio` DLLs to chain, separated by <code>&#124;</code> |
| `cabinetMonitor` | `0` | Cabinet monitor: while connected to a platform, reports the coins and credits that amdaemon keeps in `sysfile.dat`, and whether amdaemon and the game are running |
| `cabinetSysfile` | `sysfile.dat` in the `amfs` folder of `[vfs]` | The sysfile that the cabinet monitor uses |
| `cabinetPollMs` | `500` | How often the cabinet monitor polls, in milliseconds |
| `cabinetGameWindow` | `Sinmai` | The game window that the cabinet monitor looks for |

There is also `deviceToken`, which is for connecting to a venue management platform and has nothing to do with pairing a phone.

How to write `dllMux`:

```ini
[aimeio]
dllMux=MU3Input.dll|amnet.dll
```

This works for the built-in card readers of some controllers, and for programs that provide an `aimeio` DLL, such as `mageki` and `yubideck`.

## Keys of `[aime]`

| Key | Default | Description |
| :--- | :--- | :--- |
| `aimePath` | `DEVICE\aime.txt` | Aime card number file |
| `felicaPath` | `DEVICE\felica.txt` | FeliCa card number file |
| `scan` | `0x0D` (Enter) | The scan key, as a Windows virtual-key code, written as in segatools |
| `aimeGen` | `1` | Generates the Aime card number file if it does not exist |
| `felicaGen` | `0` | Generates the FeliCa card number file if it does not exist |

## Log

HINATA IO writes its log to `hinata.log` in the working directory of the game, and starts it anew each time. Set `logLevel` to `debug` when troubleshooting.

## Next Steps

- [Test the card reader in-game](/en/game-setting/sega/in_game_test)
- Send cards from your phone: [Wireless Swipe](/en/io/remote)
- Troubleshooting: [FAQ](/en/game-setting/sega/qa)
