# Configure SEGA Games Using HINATA Client (Recommended)

## Download HINATA Client

<Links
  :items="[
    {
      name: 'HINATA Client',
      link: 'https://gh-proxy.org/https://github.com/nerimoe/hinata_client-pub/releases/latest/download/hinata_client-win-setup.exe',
      linkText: 'Download Now'
    }
  ]"
/>

## Getting Started

After extraction, the following files should be present:

![hinata-client-files](assets/hinata-client-files.png)

Double-click `hinata_client.exe` to open HINATA Client.

## Configure Game

::: warning ⚠️ Notice for SDHD 2.55 (CHUNITHM Mate Plus) Players
Due to major changes SEGA made to `amdaemon` in SDHD 2.55:

- **Please choose Serial mode for now**: Using **HINATA IO (AimeIO)** may fail to scan `Amusement IC` cards; using Serial mode may cause some servers to scan `Amusement IC` card numbers as starting with `0008`.
- **Compatible card prefix requirement**: The game locally rejects compatible cards whose card number does not start with `0` or `3` (`1`, `2`, `4`–`9` cannot be used). You can try using [HINATA Go - Write to Card](/en/go/features/write-card) to rewrite the card number to start with `0`.
- **SDEZ** and **SDDT** are also expected to adopt this change in the future; see [SEGA FAQ](/en/game-setting/sega/qa) for full details and server-side coordination progress.
:::

1. Follow the prompt to drag and drop or manually select the folder. This folder must contain `segatools.ini`.

   Typically: The `bin` folder for CHUNITHM, and the `Package` or `AMDaemon` folder for maimai.

   ![hinata-client-folders-select](assets/hinata-client-folders-select.png)

2. Follow the prompt to select the working mode. Selecting a mode will display its pros and cons, along with [Optional Advanced Settings](advanced.md).
   
   If you have no special requirements, please choose `AimeIO mode` to ensure connection stability (SDHD 2.55 players should choose Serial mode for now; see the warning above).
   
   When using `AimeIO mode`, if you are not using `fufubot_segatools`, please check `Deploy supported segatools`. Otherwise, you will not be able to scan Banapass-compatible cards starting with card number `3`, including `Legacy Banapass` and `Hikari IC`.

   ![hinata-client-mode-select](assets/hinata-client-mode-select.png)

3. Click the `Apply Changes` button to finish the setup, then you can start using the card reader.
