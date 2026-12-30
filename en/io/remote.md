# Wireless Swipe

Wireless swipe sends a card from HINATA Go through a relay to HINATA IO on the game PC, and the game sees it as a scanned card. No card reader is needed.

## How It Works

HINATA Go and HINATA IO connect to the same room on the same relay. Go sends the card into the room, and IO takes it from there and passes it to the game.

There is no direct connection between Go and IO over the local network. Both must be able to reach the relay.

| Item | Description |
| :--- | :--- |
| Public relay | `aime-ws.neri.moe` |
| Self-hosted relay | [nerimoe/aimeio-backend-ws](https://github.com/nerimoe/aimeio-backend-ws) |
| Room ID | A string of your choice, the same on both sides. Pick one that others are unlikely to use |
| Password | Optional, the same on both sides |

The relay address and the password are empty by default.

## Step 1: Set Up the Game PC

| Host | File | Relay address | Password |
| :--- | :--- | :--- | :--- |
| segatools | `[aimeio]` in `segatools.ini` | `serverUrl` | `remotePassword` |
| sins | `[hinata]` in `sins.toml` | `server_url` | `remote_password` |
| TAL (Taiko no Tatsujin) | `[hinata]` in `hinata.ini` | `serverUrl` | `remotePassword` |

Write the relay address as `wss://<relay>/<room ID>`. An http(s) address works too.

Example for segatools:

```ini
[aimeio]
serverUrl=wss://aime-ws.neri.moe/<room ID>
remotePassword=<password>
```

Example for sins:

```toml
[hinata]
server_url = "wss://aime-ws.neri.moe/<room ID>"
remote_password = "<password>"
```

To install HINATA IO, see [Use on sins](/en/io/sins), [Use on segatools](/en/io/segatools), or [Taiko no Tatsujin](/en/game-setting/bandai-namco/#hinata-io-taiko-no-tatsujin). In HINATA Client, enter the address in the [advanced settings](/en/game-setting/sega/hinata-client/advanced).

## Step 2: Set Up HINATA Go

Add a "HINATA IO" instance in HINATA Go:

| Item | Value |
| :--- | :--- |
| Address | `https://<relay>/<same room ID>` |
| Password | The same as on the game PC. Leave it empty if you did not set one |

![instance](../go/features/assets/instance.jpg)

Then send a card to this instance in HINATA Go, see [Connect to a Game](/en/go/features/game-connection).

If you do not have a phone, you can use the [AimeIO Sender](https://aime-portal.neri.moe/) web page in place of HINATA Go: change the room ID in its URL field to yours, enter a 20-digit Access Code, and click **Send**.

## Encryption

With a password, cards are encrypted end to end between Go and IO with AES-256-GCM, and the relay cannot see them.

Without a password, there is no end-to-end encryption: the connections to the relay are encrypted (HTTPS, WSS), but the relay can see the card. We recommend setting a password when using the public relay.

## Supported Cards

| Card | Description |
| :--- | :--- |
| Aime, Banapassport | See [Card Number Rules](/en/go/features/cards#card-number-rules) |
| Amusement IC | |
| FeliCa | Sends the IDm |

You can send cards saved in HINATA Go or enter them manually. Neither needs a card reader or phone NFC.

KONAMI games do not use HINATA IO, see [SpiceAPI](/en/go/features/game-connection#spiceapi).

## Next Steps

- [Send cards from HINATA Go](/en/go/features/game-connection#send-card-number-to-game)
- If the card does not reach the game, see the [FAQ](/en/game-setting/sega/qa#wireless-swipe)
