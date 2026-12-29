# Settings & Firmware

This page explains how to change the settings of the HINATA card reader and how to update its firmware. You do not need these tools for everyday use.

| System | Change settings | Update firmware |
| :--- | :--- | :--- |
| Windows | HINATA Go on the web | [HINATA Client](#windows) |
| macOS, Linux, ChromeOS | HINATA Go on the web | [HINATA Go on the web](#other-systems) |
| Android | HINATA Go app | [HINATA Go app](#other-systems) |
| iPad with an M-series chip | HINATA Go app 2.13.0 or later | Use one of the systems above |

On an iPad, enable HINATA Go under Settings → Privacy & Security → Drivers before first use.

## Change Settings

### 1. Open HINATA Go

<div style="display: flex; flex-wrap: wrap; gap: 12px; align-items: center; margin: 16px 0;">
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

### 2. Connect the Card Reader

Connect the card reader with a data cable, then tap the device bar at the bottom of the screen to open its details page:

![hinata-device](assets/hinata-device.jpg)

### 3. Change the Settings

On the details page, you can check the status of the card reader and change settings such as the working mode and card reading limits:

![hinata-configuration](assets/hinata-configuration.jpg)

## Update the Firmware

Firmware updates bring new features and stability improvements.

### Windows

Browsers on Windows cannot update the firmware. Use HINATA Client instead.

1. Download HINATA Client from the [Download Center](/en/downloads#hinata-client), run the installer, and follow the prompts.
2. Connect the card reader and open HINATA Client.
3. Click **Firmware Update** in the sidebar and update from that page.

### Other Systems

This applies to macOS, Linux, ChromeOS, and Android. The card reader must have firmware version `2025040400` or later. On Linux, [set up the udev rule](/en/integration/hid-protocol/#_1-2-linux-udev-rule) first.

1. Connect the card reader as described in [Change Settings](#change-settings) and open its details page. A red dot on the device bar means that new firmware is available.
2. Open the **Firmware Update** page and choose an update channel. `Stable` is the release version, and `Canary` is the test version.
3. Tap **Install Firmware** and wait for the update to finish. Do not disconnect the card reader during the update.
4. After the update, HINATA Go reconnects to the card reader automatically.
