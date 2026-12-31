# Connect to a Game

HINATA Go can send cards to games. Add an instance for the game first, then send cards to it.

| Instance type | Used for | Connection |
| :--- | :--- | :--- |
| HINATA IO | SEGA games and Taiko no Tatsujin on sins, segatools, or TAL | Through a relay |
| SpiceAPI | KONAMI games on spicetools | Direct, over TCP or WebSocket |

## HINATA IO

Install HINATA IO on the game PC, then connect it and HINATA Go to the same relay room. For the steps on both sides, see [Wireless Swipe](/en/io/remote). After that, [send a card to the game](#send-card-number-to-game) as described below.

## SpiceAPI

1. Run `spicecfg.exe`, find the SpiceAPI options, and set the port. The password can be left empty.
2. Add a SpiceAPI instance in HINATA Go. For TCP, write the address as `<PC IP>:<port>`, for example `192.168.0.114:1145`, without `http://`. You can also choose WebSocket. If you set a password, enter the same one.

There is no public relay for SpiceAPI. The phone and the PC must be on the same local network, or you need to forward the port yourself.

You can send the IDm of a FeliCa card, or an ISO15693 UID that starts with `E004`.

## Send Card Number to Game

### Normal Mode

After scanning a card in **Normal Mode** (Card Information Viewer screen), scroll down to find two buttons. Tap the **Send** button on the right, and select the target instance to send the card number to the game.

![save-send](assets/save-send.jpg)

![select-instance](assets/select-instance.jpg)

### Sender Mode

Switch to the **Sender Mode** tab in HINATA Go, and select the active game instance. In this mode, scanning a card via the device's built-in NFC or a connected external HINATA card reader will send the card number automatically and in real time to the selected instance without any manual steps.

![sender-mode](assets/sender-mode.jpg)
