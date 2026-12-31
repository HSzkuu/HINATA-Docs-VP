# Configure Games

This page lists the ways to use cards in games, by game maker. Choose one and follow the steps on its page.

If this is your first time using a HINATA card reader, [connect and test it](/en/usage) first.

::: warning
If you play SDHD 2.55 (CHUNITHM), read the [notice](/en/notice) first.
:::

| Game | Method | Card reader | Phone only |
| :--- | :--- | :--- | :--- |
| SEGA | [sins + HINATA IO](/en/io/sins) | ✓ | ✓ |
| SEGA | [segatools + HINATA IO](/en/io/segatools) | ✓ | ✓ |
| SEGA | [Serial mode](/en/game-setting/sega/manual/serial/) | ✓ | ✗ |
| KONAMI | [CardIO of the card reader](/en/game-setting/konami/) | ✓ | ✗ |
| KONAMI | [HINATA Go to SpiceAPI](/en/go/features/game-connection#spiceapi) | ✗ | ✓ |
| Taiko no Tatsujin | [TAL + HINATA IO](/en/game-setting/bandai-namco/#hinata-io-taiko-no-tatsujin) | ✓ | ✓ |
| Bandai Namco | [Native protocol](/en/game-setting/bandai-namco/) | ✓ | ✗ |

- **Card reader**: tap physical cards on a HINATA card reader connected to the game PC.
- **Phone only**: send cards to the game with [HINATA Go](/en/go/) on your phone, without a card reader. The methods with HINATA IO use [wireless swipe](/en/io/remote), which can be used together with a card reader.

## SEGA Games

There are two methods:

- **HINATA IO**: `hinata.dll` on the game PC passes cards to the game. Depending on what starts your game, see [Use on sins](/en/io/sins) or [Use on segatools](/en/io/segatools).
- **Serial mode**: the game talks directly to the card reader over the official SEGA serial protocol, without sins, segatools, or HINATA IO in between. You only have to turn off the emulated card reader in sins or segatools, see [Serial Mode](/en/game-setting/sega/manual/serial/).

On segatools, [HINATA Client](/en/game-setting/sega/hinata-client/) can configure both methods in a graphical interface, so you do not have to edit files.

### sins or segatools

Both have the same goal: running SEGA games on a normal PC just as they are. HINATA IO supports both, and you only need one of them. If your game is on the [list of games sins supports](https://sins.neri.moe/games) (Chinese), we recommend sins:

- **Several inputs at the same time**: segatools takes one DLL for each input interface, so its own keyboard input no longer works once you set the DLL of a controller. On sins, the keyboard, arcade controllers, gamepads, and several card readers work together, and you can use the IO DLLs of segatools as they are.
- **No modified builds**: anything beyond the interfaces of segatools means changing its source code, which has led to many modified versions that cannot be combined. On sins, plugins can add or replace every part, and everyone uses the same `sins.exe`.
- **Easy to set up**: one `sins.exe` for all games. It writes the configuration, imports `segatools.ini`, and lets you change the settings in your browser.

Use segatools if your game is not on the list. sins has not reached 1.0 yet. For the full comparison, see [Why sins](https://sins.neri.moe/guide/why) (Chinese).

To play maimai DX on sins with a touchscreen, also install [AquaMai](https://github.com/MuNET-OSS/AquaMai) or its auto-updater [MuMod](https://github.com/MuNET-OSS/AquaMai/tree/HEAD/MuMod).

### How the Two Methods Differ

| | HINATA IO | Serial mode |
| :--- | :--- | :--- |
| Needs a card reader | No | Yes |
| Windows serial port setup | Not needed | The COM port of the reader must match that of the game |
| Plugging and unplugging the reader in-game | Supported | Not supported |
| Works together with the scan key | Yes | No |
| Card number of `Amusement IC` | Read directly from the card on segatools, returned by the server on sins | Returned by the server. Servers without AimeDB access return an incorrect number starting with `0008` |
| If the reader is not connected | The game runs normally | The game disconnects from the network |
| Logging in to official SEGA servers with `Amusement IC` | Yes on sins, no on segatools | Yes |

Use HINATA IO unless you have special requirements. SDHD 2.55 is different, see the [notice](/en/notice).

After the configuration, you can [test the card reader in-game](/en/game-setting/sega/in_game_test). For problems, see the [FAQ](/en/game-setting/sega/qa).
