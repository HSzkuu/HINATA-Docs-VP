# Frequently Asked Questions (SEGA)
---

**Q: Compatible cards are rejected or Amusement IC cards cannot be scanned in SDHD 2.55 (CHUNITHM Mate Plus)?**  
**A:** Because SEGA made major changes to `amdaemon` in **SDHD 2.55 (CHUNITHM Mate Plus)**, the following issues occur:

- **Compatible cards not starting with `0` or `3` are rejected**: Under SDHD 2.55, the game locally rejects compatible cards whose card number does not start with `0` or `3` (meaning unofficial cards starting with `1`, `2`, `4`, `5`, `6`, `7`, `8`, or `9` cannot be used). If you have such cards, you can try using [HINATA Go - Write to Card](/en/go/features/write-card) to rewrite the card number so that it starts with `0`.
- **Reading mode & `0008` prefix issue**: SDHD 2.55 players should use **Serial mode** for now ([HINATA Client](hinata-client/index.md) or [Manual Serial Configuration](manual/serial/index.md)). Using **HINATA IO (AimeIO)** may fail to scan `Amusement IC` cards; however, using Serial mode may cause some servers to scan `Amusement IC` card numbers as starting with `0008`.
- **Future versions & server coordination**: In the foreseeable future, **SDEZ** and **SDDT** are also expected to adopt the same changes. Solutions are currently being coordinated with several major servers so that in the future, regardless of the card reading mode used, those servers can return the correct `Amusement IC` card number without needing to connect to SEGA's official AimeDB.

---

**Q: Why was my game able to connect to the network before using the card reader, but can't connect after using it?**  
**A:** After disabling the simulated card reader in Segatools, the game will directly disconnect from the network if it does not detect a card reader. So please check if the card reader's connection and configuration are correct.

---

**Q: I have confirmed that the card reader is connected (the lights are controlled normally), but I cannot swipe the card.**  
**A:** Is it attached to the surface of an ADX, or is there metal under the card reader? If so, please raise it with a non-metallic material or move it elsewhere.

---

**Q: The card number swiped from the official card in the game (starting with 0008) is different from the one printed on the back.**  
**A:** If you use the official protocol, the card number you get when swiping an `Amusement IC` card will depend on the server. If the AimeDB server is implemented correctly, it will work (Rin server, official AimeDB). The solution is to change the server, or use the **new AimeIO**.

*(Note: **SDHD 2.55 (CHUNITHM Mate Plus)** players should stay on Serial mode for now, as HINATA IO (AimeIO) may fail to scan `Amusement IC` cards — see the SDHD 2.55 FAQ entry at the top of this page.)*

---

**Q: What if the card reader has too few features / has bugs?**  
**A:** For feature suggestions or bugs, please directly raise them in the after-sales group or private message me. Software bugs will be fixed as soon as possible after verification.

---

**Q: What if I can't swipe my card?**  
**A:** Please pay attention to the game's prompt message:
1. **筐体のデータが古いバージョンです (The cabinet's data is an old version)**:  

    Please confirm if you have played a higher version of the game before. You can also check the server dashboard interface (e.g., Rin server):

    ![rin_ver](assets/rin_ver.png)

    Please make sure the game version corresponds, or you can modify the version number to the corresponding game version or lower.

2. **このモードでは本バージョンのプレイデータが存在しない Aime は使用できません (Aime cards without play data for this version cannot be used in this mode)**:  

    Please confirm if you have enabled tournament mode. New accounts cannot be registered in tournament mode.  
    Taking SDHD (after CHUNITHM NEW) as an example:

    ![event_mode](assets/event_mode.png)

    Please change **イベントモード (Event Mode)** here to **通常モード (Normal Mode)**.

3. **通信に失敗しました (Communication failed)**:  

    Please confirm that you are properly connected to the network and have correctly filled in the KeychipID:

    ![keychip](assets/keychip.png)

    To obtain and use the KeychipID, please check the server dashboard interface yourself. Here is an example from the Rin server:  

    ![keychip_rin](assets/keychip_rin.png)

    For other issues, please check **the card you are using and the connection method**:  

    Most compatible cards cannot be swiped when using the **official AimeDB**.  
    [See here if you can't swipe your card with the AimeIO connection method](manual/aimeio/index.md#notes)

---
