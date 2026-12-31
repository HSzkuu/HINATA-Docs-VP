# FAQ

## Card Reader

### Q: The card reader is connected (its lights respond), but it does not read cards.
**A:**  
Check whether the card reader is right against the surface of an ADX panel, or whether there is metal under it.  
If so, raise it with a **non-metallic material** or move it elsewhere, then try again.

### Q: The card reader is missing a feature or has a bug.
**A:**  
Please send feature suggestions and bug reports to the support group, or message me directly.  
Confirmed software problems will be fixed as soon as possible.

## SEGA Games

::: warning
If you play SDHD 2.55 (CHUNITHM), read the [notice](/en/notice) first.
:::

### Q: The number of an official card in the game (starting with 0008) differs from the one printed on its back.
**A:**  
With the **official SEGA serial protocol**, the number you get for an `Amusement IC` card depends on whether the server implements AimeDB correctly.

- The official servers, and servers that implement AimeDB correctly (such as the Rin server), return the right number  
- Servers without proper AimeDB access return an incorrect number starting with `0008`

Solutions:
- Use a different server  
- Or use **HINATA IO** (see [Use on segatools](/en/io/segatools)). **SDHD 2.55 (CHUNITHM Mate Plus)** players should stay on serial mode for now, as HINATA IO on segatools may fail to scan `Amusement IC` cards, see the [notice](/en/notice)

With HINATA IO on [sins](/en/io/sins), the game also asks the server for the card number, so the result depends on the server as well.

### Q: The game could connect to the network before I used the card reader, but not after.
**A:**  
In serial mode, with the emulated card reader of sins or segatools turned off, the game disconnects from the network if it does not find a real card reader.  
Check that the card reader is connected, and that the port, mode, and other settings are correct.

### Q: My card is not accepted.
**A:**  
Check the message that the game shows:

#### 1. `筐体のデータが古いバージョンです` (The data of the cabinet is of an old version)

Check whether you have played a **later version** of the game before.  
You can also look at the dashboard of your server (the Rin server in this example):

![rin_ver](assets/rin_ver.png)

Make sure the game version matches the setting on the server. If necessary, change the version number to the matching version or a lower one.

#### 2. `このモードでは本バージョンのプレイデータが存在しない Aime は使用できません` (An Aime without play data for this version cannot be used in this mode)

Check whether **event mode** is on.  
New accounts cannot be registered in event mode.

In SDHD (CHUNITHM NEW and later), for example:

![event_mode](assets/event_mode.png)

Change **イベントモード (Event Mode)** to **通常モード (Normal Mode)**.

#### 3. `通信に失敗しました` (Communication failed)

Check the following:

- The game is connected to the network  
- The KeychipID is correct  

![keychip](assets/keychip.png)

To get your KeychipID, see the dashboard of your server. On the Rin server, for example:

![keychip_rin](assets/keychip_rin.png)

Also check that **the type of your card and the connection method** go together.

::: tip
Most compatible cards cannot be used with the **official AimeDB**.  
  
If your card is not accepted with **HINATA IO**, see:  
[Use HINATA IO on segatools](/en/io/segatools)
:::

### Q: The card reader does not respond on sins.
**A:**  
Look at the log of sins first. If it says that `hinata.dll` was not loaded, its version does not match sins, see [Matching Versions](/en/io/sins#matching-versions).

## Wireless Swipe

### Q: I sent a card, but nothing happens in the game.
**A:**  
Check the following:

- The relay and the room ID are exactly the same on the game PC and in HINATA Go  
- The password is the same on both sides, or not set on either  
- Both sides can reach the relay. The public relay `aime-ws.neri.moe` requires a network that can reach Cloudflare  
- The game is on a screen that waits for a card

For the setup, see [Wireless Swipe](/en/io/remote).
