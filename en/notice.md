# Notices

This page collects the notices to read before configuring a game. Other pages only link here.

## Compatibility of SDHD 2.55 (CHUNITHM Mate Plus) and Later Versions

Published: 2026-12-15

SEGA made major changes to `amdaemon` in **SDHD 2.55 (CHUNITHM Mate Plus)**. Please note the following:

- **Card numbers of compatible cards**: In SDHD 2.55, the game locally rejects compatible cards whose number does not start with `0` or `3`. Unofficial cards starting with `1`, `2`, `4`, `5`, `6`, `7`, `8`, or `9` cannot be used. If you have such a card, you can try [writing it with HINATA Go](/en/go/features/write-card) to change its number to one that starts with `0`.
- **Which mode to use**: For now, SDHD 2.55 players should use **serial mode**, set up with [HINATA Client](/en/game-setting/sega/hinata-client/) or [manually](/en/game-setting/sega/manual/serial/). On segatools, **HINATA IO** may fail to scan `Amusement IC` cards. In serial mode, some servers may return a number starting with `0008` for `Amusement IC` cards.
- **sins is not affected by the scanning problem**: On [sins](https://github.com/nerimoe/sins), HINATA IO can scan `Amusement IC` cards. It does not present the card to the game as a MIFARE card, but passes the game's card reader commands directly to the reader. See [Use on sins](/en/io/sins).
- **Later versions and servers**: **SDEZ** and **SDDT** are expected to receive the same changes in the foreseeable future. We are working with some of the major servers on a solution, so that they can return the correct `Amusement IC` card number in any mode without connecting to SEGA's official AimeDB. For why a number starts with `0008`, see the [FAQ](/en/game-setting/sega/qa#sega-games).
