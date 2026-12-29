# HINATA Client Advanced Settings

## Advanced Settings in AimeIO Mode

"AimeIO mode" in HINATA Client uses [HINATA IO](/en/io/). The options here correspond to its settings, which are explained in [Use on segatools](/en/io/segatools).

![aimeio-advanced](<assets/aimeio-advanced.png>)

### Remote Swiping Server Address (serverUrl)

Enables [wireless swipe](/en/io/remote). For the address to enter, see [Set Up the Game PC](/en/io/remote#step-1-set-up-the-game-pc). Then click **Apply Changes**.

### Third-party AimeIO DLL Multiplexing (dllMux)

If you need to simultaneously use **built-in card readers on some controllers or other card readers/services that use AimeIO**, you can add DLLs here.

How to do it:

1. Click **Add DLL**.
2. Select the DLL file to be loaded.

For example, you can mount:

* `MU3Input.dll`
* `amnet.dll`
* `mageki.dll`
* `yubideck.dll`

Once added, HINATA IO will **load these AimeIO devices simultaneously** at runtime.


## Advanced Settings in COM Serial Mode

![serial-advanced](<assets/serial-advanced.png>)

### Specify Game COM Port

Used to specify the **card reader port number used by the game**.

If you need to switch between playing multiple SEGA rhythm games (such as **maimai DX / ONGEKI / CHUNITHM**),
you can manually specify the COM port recognized by the game here, for example: `COM7`.

After clicking **Apply Changes**, the game will communicate with the card reader through this port.

::: tip
It is recommended to use ports that are not occupied by official devices, such as `COM5` ~ `COM9`.
:::
