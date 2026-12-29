# 无线刷卡

无线刷卡把 HINATA Go 里的卡片经中继送到游戏电脑上的 HINATA IO，游戏随即收到刷卡。整个过程不需要读卡器。

## 工作方式

HINATA Go 和 HINATA IO 连到同一个中继上的同一个房间。Go 把卡片发进房间，IO 从房间里取出并交给游戏。

Go 与 IO 之间没有局域网直连，两边都必须能访问中继。

| 项目 | 说明 |
| :--- | :--- |
| 公共中继 | `aime-ws.neri.moe` |
| 自建中继 | [nerimoe/aimeio-backend-ws](https://github.com/nerimoe/aimeio-backend-ws) |
| 房间 id | 自己取的一串字符，两边填同一个。取一个不易与他人重复的 |
| 密码 | 可选，两边填同一个 |

中继地址和密码默认都是空的。

## 第一步：设置游戏电脑

| 宿主 | 文件 | 中继地址 | 密码 |
| :--- | :--- | :--- | :--- |
| segatools | `segatools.ini` 的 `[aimeio]` | `serverUrl` | `remotePassword` |
| srs | `srs.toml` 的 `[hinata]` | `server_url` | `remote_password` |

中继地址写成 `wss://<中继>/<房间 id>`，也可以写成 http(s) 地址。

segatools 的例子：

```ini
[aimeio]
serverUrl=wss://aime-ws.neri.moe/<房间 id>
remotePassword=<密码>
```

srs 的例子：

```toml
[hinata]
server_url = "wss://aime-ws.neri.moe/<房间 id>"
remote_password = "<密码>"
```

其余设置见[在 segatools 上使用](/io/segatools)和[在 srs 上使用](/io/srs)。太鼓之达人（TAL）的写法见 [Bandai Namco](/game-setting/bandai-namco/)。

## 第二步：设置 HINATA Go

在 HINATA Go 中添加一个「HINATA IO」实例：

| 项目 | 填写 |
| :--- | :--- |
| 地址 | `https://<中继>/<同一个房间 id>` |
| 密码 | 与游戏电脑上相同；没有设置密码则留空 |

之后在 HINATA Go 中把卡片发送到这个实例，操作见[连接游戏](/go/features/game-connection)。

没有手机时，可以用网页 [AimeIO Sender](https://aime-portal.neri.moe/) 代替 HINATA Go：把网页上 URL 一栏的房间 id 改成同一个，输入 20 位 Access Code，点击 **Send**。

## 加密

设置了密码时，卡片在 Go 与 IO 之间端到端加密，算法为 AES-256-GCM，中继看不到卡片内容。

没有设置密码时，卡片不做端到端加密：到中继的连接本身是加密的（HTTPS、WSS），但中继能看到卡片内容。使用公共中继时建议设置密码。

## 可以发送的卡片

| 卡片 | 说明 |
| :--- | :--- |
| Aime | 20 位卡号，不以 `3` 开头 |
| Banapassport | 以 `3` 开头的卡号 |
| Amusement IC | |
| FeliCa | 发送 IDm |

卡片可以是 HINATA Go 卡包里保存的，也可以是手动输入的，这两种都不需要读卡器和手机 NFC。

## 发送到 KONAMI 游戏

HINATA Go 还可以把卡片发给 SpiceAPI。这条路线不经过 HINATA IO。

| 项目 | 说明 |
| :--- | :--- |
| 可以发送的卡片 | FeliCa 的 IDm，或以 `E004` 开头的 ISO15693 UID |
| 连接方式 | TCP，地址写成 `ip:端口`；或 WebSocket |

设置步骤见[连接游戏](/go/features/game-connection)。
