# 连接游戏

HINATA Go 可以把卡片发送到游戏。先为游戏添加一个实例（Instance），再把卡片发给它。

| 实例类型 | 用于 | 连接方式 |
| :--- | :--- | :--- |
| HINATA IO | srs、segatools、TAL 上的 SEGA 游戏与《太鼓之达人》 | 经中继 |
| SpiceAPI | spicetools 上的 KONAMI 游戏 | 直接连接，TCP 或 WebSocket |

## HINATA IO

游戏电脑上需要先装好 HINATA IO，并设置中继地址：

| 游戏的运行方式 | 安装与设置 |
| :--- | :--- |
| srs | [在 srs 上使用](/io/srs) |
| segatools | [在 segatools 上使用](/io/segatools)，或使用 [HINATA Client](/game-setting/sega/hinata-client/) 的图形界面 |
| TAL | [Bandai Namco](/game-setting/bandai-namco/) |

中继地址、房间 id 和密码的写法见[无线刷卡](/io/remote)。以公共中继 `aime-ws.neri.moe` 为例，它需要能够访问 Cloudflare 的网络环境。

1. 在游戏电脑上，把中继地址设为 `wss://aime-ws.neri.moe/<房间 id>`。房间 id 是自己取的一串英文，取一个不易与他人重复的。
2. 安装并打开 [HINATA Go](/go/#下载与访问)。
3. 添加一个实例，名称自定，URL 填 `https://aime-ws.neri.moe/<同一个房间 id>`。游戏电脑上设置了密码时，这里填相同的密码。

   ![instance](assets/instance.jpg)

4. 启动游戏，按下文把卡片发送到这个实例。

## SpiceAPI

1. 打开 `spicecfg.exe`，找到 SpiceAPI 的配置项，设置端口。密码可以留空。
2. 在 HINATA Go 中添加一个 SpiceAPI 实例。用 TCP 连接时地址写成 `<电脑 IP>:<端口>`，例如 `192.168.0.114:1145`，不带 `http://`；也可以选择 WebSocket。设置了密码时填写相同的密码。

SpiceAPI 没有公共中继，手机与电脑需要在同一个局域网内，或自行转发端口。

可以发送的卡片是 FeliCa 的 IDm，或以 `E004` 开头的 ISO15693 UID。

## 发送卡号到游戏

### Normal 模式

在 Normal 模式（卡片信息查看页）下刷卡后，向下滚动可以看到两个按钮。点击右侧的 **发送** 按钮，选择目标游戏实例即可将卡号发送至游戏。

![save-send](assets/save-send.png)

![select-instance](assets/select-instance.jpg)

### Sender 模式

切换到 HINATA Go 内的 **Sender 模式** 页面，选择活跃的游戏实例。在此模式下，通过设备内置 NFC 或外接 HINATA 读卡器刷卡，卡号将会自动实时传输到当前选中的实例中，无需任何手动操作。

![sender-mode](assets/sender-mode.jpg)