# Connect HINATA to Games

## SEGA Games

::: warning ⚠️ Compatibility Notice for SDHD 2.55 (CHUNITHM Mate Plus) and Future Versions
Due to major changes SEGA made to `amdaemon` in **SDHD 2.55 (CHUNITHM Mate Plus)**, please note the following issues:

- **Compatible card prefix restriction**: Under SDHD 2.55, the game locally rejects compatible cards whose card number does not start with `0` or `3` (meaning unofficial cards starting with `1`, `2`, `4`, `5`, `6`, `7`, `8`, or `9` cannot be used). If you have such cards, you can try using [HINATA Go - Write to Card](/en/go/features/write-card) to rewrite the card number so that it starts with `0`.
- **Card reading mode recommendation**: SDHD 2.55 players should use **Serial mode** for now (via [HINATA Client](/en/game-setting/sega/hinata-client/) or [Manual Serial Configuration](/en/game-setting/sega/manual/serial/)). Using **HINATA IO (AimeIO)** may fail to scan `Amusement IC` cards. However, using Serial mode may cause some servers to scan `Amusement IC` card numbers as starting with `0008`.
- **Future outlook & server coordination**: In the foreseeable future, **SDEZ** and **SDDT** are also expected to adopt the same changes. Solutions are currently being coordinated with several major servers so that in the future, regardless of the card reading mode used, those servers can return the correct `Amusement IC` card number without needing to connect to SEGA's official AimeDB. See [SEGA FAQ](/en/game-setting/sega/qa) for details.
:::

<HCard title="🚀 One-click SEGA Game Configuration" link="sega/hinata-client/" cols="1">
  Use HINATA Client to configure SEGA games.<br>
  Supports HINATA AimeIO and the official SEGA serial protocol.
</HCard>

<HCard title="🪝 Manual AimeIO Configuration" link="sega/manual/aimeio/" cols="2">
  Manually configure SEGA games with HINATA AimeIO.
</HCard>
<HCard title="🔌 Manual Serial Configuration" link="sega/manual/serial/" cols="2">
  Manually configure SEGA games with the official SEGA serial protocol.
</HCard>

## KONAMI Games

<HCard title="Connect KONAMI Games" link="konami/" cols="1">
  KONAMI games can also use the HINATA card reader.
</HCard>

## Bandai Namco Games

<HCard title="Connect Bandai Namco Games" link="bandai-namco/" cols="1">
  Connect Bandai Namco games using the native protocol, or use the HINATA plugin for Taiko no Tatsujin.
</HCard>
