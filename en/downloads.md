# Download Center

Here you can find all the download links and web tools included in this documentation. If you are not sure which one you need, see [Configure Games](/en/game-setting/) first.

## HINATA Client

HINATA Client is a Windows desktop tool that helps deploy HINATA IO or serial configurations quickly. See [Configure SEGA Games Using HINATA Client](/en/game-setting/sega/hinata-client/) for detailed instructions.

<Links
  :grid="2"
  :items="[
    {
      name: 'HINATA Client Mainland China Download',
      link: 'https://gh-proxy.org/https://github.com/nerimoe/hinata_client-pub/releases/latest/download/hinata_client-win-setup.exe',
      linkText: 'Download Now'
    },
    {
      name: 'HINATA Client Global Download',
      link: 'https://github.com/nerimoe/hinata_client-pub/releases/latest/download/hinata_client-win-setup.exe',
      linkText: 'Download Now'
    }
  ]"
/>

## HINATA Go

HINATA Go is a cross-platform NFC card tool for viewing and managing cards, writing to cards, emulating cards, using card reader mode, and managing HINATA devices. See [HINATA Go documentation](/en/go/) for details.

<div style="display: flex; flex-wrap: wrap; gap: 12px; align-items: center; margin: 16px 0;">
  <a href="https://apps.apple.com/app/id6760301105" target="_blank" rel="noopener noreferrer">
    <img src="https://developer.apple.com/assets/elements/badges/download-on-the-app-store.svg" alt="Download on the App Store" style="height: 40px;" class="no-zoom" />
  </a>
  <a href="https://play.google.com/store/apps/details?id=moe.neri.hinatago&hl=zh" target="_blank" rel="noopener noreferrer">
    <img src="/assets/get-it-on-google-play.svg" alt="Get it on Google Play" style="height: 40px;" class="no-zoom" />
  </a>
  <a href="https://github.com/Project-HINATA/hinata_go/releases/latest" target="_blank" rel="noopener noreferrer">
    <img src="/assets/download-on-android.svg" alt="Download APK for Android" style="height: 40px;" class="no-zoom" />
  </a>
  <a href="https://go.neri.moe" target="_blank" rel="noopener noreferrer">
    <img src="/assets/open-on-web.svg" alt="Launch App on Web Browser" style="height: 40px;" class="no-zoom" />
  </a>
</div>

## HINATA IO

HINATA IO is `hinata.dll` for the game PC. The same file is a plugin for sins, an `aimeio` DLL for segatools, and can be loaded by TAL for Taiko no Tatsujin. For how to use it, see the [HINATA IO overview](/en/io/). For Taiko no Tatsujin, see the [Bandai Namco game configuration guide](/en/game-setting/bandai-namco/) for where to put it and how to configure it.

<Links
  :grid="2"
  :items="[
    {
      name: 'hinata.dll Mainland China Download',
      desc: 'HINATA IO (64-bit)',
      link: 'https://gitee.com/nerimoe/hinata-pub/raw/master/hinata.dll',
      linkText: 'Download Now'
    },
    {
      name: 'hinata.dll Global Download',
      desc: 'HINATA IO (64-bit)',
      link: 'https://github.com/Project-HINATA/hinata-neo-pub/releases/latest/download/hinata.dll',
      linkText: 'Download Now'
    }
  ]"
/>

For the 32-bit version and earlier versions, see [Releases](https://github.com/Project-HINATA/hinata-neo-pub/releases).

## Files and Links for SEGA Games

### Supported Segatools (banafix)

If you are not using `fufubot_segatools`, download supported Segatools here to support some Banapass-compatible cards. See [Use HINATA IO on segatools](/en/io/segatools) for usage instructions.

<Links
  :items="[
    {
      name: 'Project-HINATA/segatools-banafix',
      link: 'https://github.com/Project-HINATA/segatools-banafix/releases',
      linkText: 'Open Releases'
    }
  ]"
/>

### Wireless Swipe Web Page

AimeIO Sender is a web page for wireless swipe with HINATA IO: enter an Access Code on the page to swipe a card. See [Wireless Swipe](/en/io/remote) for details.

<Links
  :items="[
    {
      name: 'AimeIO Sender',
      link: 'https://aime-portal.neri.moe/',
      linkText: 'Click to Visit'
    }
  ]"
/>

## libhinata-rs

libhinata-rs is a Rust library for communicating with HINATA and HINATA Lite. See the [libhinata-rs usage guide](/en/integration/rustlib/) for details.

<Links
  :items="[
    {
      name: 'libhinata-rs Repository',
      link: 'https://github.com/nerimoe/hinata-rs',
      linkText: 'Click to Visit'
    }
  ]"
/>
