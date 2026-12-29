# HINATA Client 高级设置

## AimeIO 模式下的高级设置

HINATA Client 中的「AimeIO 模式」即使用 [HINATA IO](/io/)。这里的各项对应 HINATA IO 的设置，含义见[在 segatools 上使用](/io/segatools)。

![aimeio-advanced](<assets/aimeio-advanced.png>)

### 远程刷卡服务器地址（serverUrl）

用于启用[无线刷卡](/io/remote)：没有读卡器或没有实体卡时，从 HINATA Go 或网页把卡号发送到游戏。

1. 在 **远程刷卡服务器地址 (serverUrl)** 输入 `wss://aime-ws.neri.moe/REPLACEME`，并把 `REPLACEME` 改成自己取的一串英文，例如 `wss://aime-ws.neri.moe/cerisebouquet`。取一个不易与他人重复的。
2. 点击 **应用更改**。

发送卡片的方法见[无线刷卡](/io/remote#第二步-设置-hinata-go)。

### 第三方 AimeIO DLL 挂载（dllMux）

如果需要同时使用 **部分手台自带读卡器或其他使用 AimeIO 的读卡器 / 服务**，可以在这里添加 DLL。

操作方法：

1. 点击 **添加 DLL**
2. 选择需要加载的 DLL 文件

例如可以挂载：

* `MU3Input.dll`
* `amnet.dll`
* `mageki.dll`
* `yubideck.dll`

添加后 HINATA IO 会在运行时 **同时加载这些 AimeIO 设备**。


## COM 串口模式下的高级设置

![serial-advanced](<assets/serial-advanced.png>)

### 指定游戏 COM 端口

用于指定 **游戏使用的读卡器端口号**。

如果你需要在多个 SEGA 音游之间切换游玩（如 **maimai DX / ONGEKI / CHUNITHM**），
可以在此处手动指定游戏识别的 COM 端口，例如：`COM7`

点击 **应用更改** 后，游戏将通过该端口与读卡器通信。

::: tip
建议使用未被官方设备占用的端口，例如 `COM5` ~ `COM9`。
:::

