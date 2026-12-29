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

Run the downloaded `hinata_client-win-setup.exe`, follow the prompts to install it, then open HINATA Client.

## Configure Game

::: warning
If you play SDHD 2.55 (CHUNITHM), read the [notice](/en/notice) first.
:::

1. Follow the prompt to drag and drop or manually select the folder. This folder must contain `segatools.ini`.

   Typically: The `bin` folder for CHUNITHM, and the `Package` or `AMDaemon` folder for maimai.

   ![hinata-client-folders-select](assets/hinata-client-folders-select.png)

2. Follow the prompt to select the working mode. Selecting a mode will display its pros and cons, along with [Optional Advanced Settings](advanced.md).
   
   If you have no special requirements, please choose `AimeIO mode` (which is [HINATA IO](/en/io/)) to ensure connection stability (SDHD 2.55 players should choose Serial mode for now; see the warning above).
   
   When using `AimeIO mode`, if you are not using `fufubot_segatools`, please check `Deploy supported segatools`. Otherwise, you will not be able to scan Banapass-compatible cards starting with card number `3`, including `Legacy Banapass` and `Hikari IC`.

   ![hinata-client-mode-select](assets/hinata-client-mode-select.png)

3. Click the `Apply Changes` button to finish the setup, then you can start using the card reader.

## Next Steps

- [Test the card reader in-game](/en/game-setting/sega/in_game_test)
- Send cards from your phone: [Wireless Swipe](/en/io/remote)
- Troubleshooting: [FAQ](/en/game-setting/sega/qa)
