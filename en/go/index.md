# HINATA Go

<Links
  :items="[
    {
      name: 'HINATA Go Repository',
      link: 'https://github.com/Project-HINATA/hinata_go',
      linkText: 'Click to Visit'
    }
  ]"
/>

## What is HINATA Go?

HINATA Go is a multi-platform NFC card tool and wireless arcade card reader (works standalone with your phone, no physical reader required) that supports card information viewing and card reader emulation:
* **Card Information Viewer**: Scan cards via built-in NFC or a connected HINATA Card Reader to check balances and transaction histories for transit cards (Japanese transit cards, China T-Union), or retrieve real Access Codes and card data for arcade/amusement cards. (Note: due to Apple CoreNFC restrictions, iOS cannot read MIFARE Classic / M1 cards such as legacy Aime or legacy Banapassport.)
* **Card Reader Mode**: Configure and select a game instance to automatically send swiped card data to target games, supporting `sins`, `segatools`, and `TAL` (all through [HINATA IO](/en/io/)), and `spicetools` (SpiceAPI).
* **Card Management**: Organize your cards using folders, keep track of swipe history, and import or export card data.
* **Card Writing**: Write Aime / Banapass Access Codes to MIFARE Classic 1K cards with rewritable or permanently read-only modes.
* **Card Emulation**: With a HINATA reader connected, let the reader act as a saved NDEF dataset, FeliCa card, Amusement IC, or MIFARE Classic 1K card for a phone or another reader.
* **Hardware Management**: Connect to a physical HINATA card reader to [configure settings and perform OTA firmware updates](/en/configuration).

## What You Need

| Feature | App only | Phone NFC | HINATA card reader |
| :--- | :--- | :--- | :--- |
| Saving cards, entering card numbers, import and export | ✓ | | |
| [Sending a saved or entered card to a game](/en/go/features/game-connection) | ✓ | | |
| [Reading card information](/en/go/features/read-card-info) | | ✓ | ✓ |
| [Writing blank MIFARE Classic cards](/en/go/features/write-card) | | Android only | ✓ |
| [Emulating a card](/en/go/features/emulate-card) | | | ✓ |
| [Changing reader settings, updating firmware](/en/configuration) | | | ✓ |

Any one of the options marked "✓" is enough.

| Device | Can connect a card reader |
| :--- | :--- |
| Android | Yes, over USB-OTG |
| Browser on a computer (go.neri.moe) | Yes |
| iPad with an M-series chip | Yes, with HINATA Go 2.13.0 or later |
| iPhone | No |

The NFC of an iPhone cannot read MIFARE Classic, so it cannot read legacy Aime or Banapassport cards or write blank cards. You can enter the numbers of these cards manually and send them.

## OpenSource
<Links
  :items="[
    {
      name: 'Github',
      link: 'https://github.com/Project-HINATA/hinata_go',
      linkText: 'Project-HINATA/hinata_go'
    }
  ]"
/>

## Downloads & Access

<div style="display: flex; flex-wrap: wrap; gap: 12px; align-items: center; margin: 16px 0;">
  <a href="https://apps.apple.com/app/id6760301105" target="_blank" rel="noopener noreferrer">
    <img src="https://developer.apple.com/assets/elements/badges/download-on-the-app-store.svg" alt="Download on the App Store" style="height: 40px;" />
  </a>
  <a href="https://play.google.com/store/apps/details?id=moe.neri.hinatago&hl=zh" target="_blank" rel="noopener noreferrer">
    <img src="/assets/get-it-on-google-play.svg" alt="Get it on Google Play" style="height: 40px;" />
  </a>
  <a href="https://github.com/Project-HINATA/hinata_go/releases/latest" target="_blank" rel="noopener noreferrer">
    <img src="/assets/download-on-android.svg" alt="Download APK for Android" style="height: 40px;" />
  </a>
  <a href="https://go.neri.moe" target="_blank" rel="noopener noreferrer">
    <img src="/assets/open-on-web.svg" alt="Launch App on Web Browser" style="height: 40px;" />
  </a>
</div>

## Interface

![hinata-go-ui](assets/ui.jpg)

## Features

<Links
  :items="[
    {
      name: 'Card Information Viewer',
      link: 'features/read-card-info',
    }
  ]"
/>
<Links
  :items="[
    {
      name: 'Connect to a Game',
      link: 'features/game-connection',
    }
  ]"
/>
<Links
  :items="[
    {
      name: 'Card Management',
      link: 'features/cards',
    }
  ]"
/>
<Links
  :items="[
    {
      name: 'Write to Card',
      link: 'features/write-card',
    }
  ]"
/>
<Links
  :items="[
    {
      name: 'Emulate a Card',
      link: 'features/emulate-card',
    }
  ]"
/>
<Links
  :items="[
    {
      name: 'Configure & Update HINATA Card Reader',
      link: '/en/configuration',
    }
  ]"
/>
