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
| sins | `sins.toml` 的 `[hinata]` | `server_url` | `remote_password` |
| TAL（太鼓之达人） | `hinata.ini` 的 `[hinata]` | `serverUrl` | `remotePassword` |

中继地址写成 `wss://<中继>/<房间 id>`，也可以写成 http(s) 地址。

segatools 的例子：

```ini
[aimeio]
serverUrl=wss://aime-ws.neri.moe/<房间 id>
remotePassword=<密码>
```

sins 的例子：

```toml
[hinata]
server_url = "wss://aime-ws.neri.moe/<房间 id>"
remote_password = "<密码>"
```

HINATA IO 的安装见[在 sins 上使用](/io/sins)、[在 segatools 上使用](/io/segatools)和[太鼓之达人](/game-setting/bandai-namco/#hinata-io-太鼓之达人)。使用 HINATA Client 时，在[高级设置](/game-setting/sega/hinata-client/advanced)中填写。

## 第二步：设置 HINATA Go

在 HINATA Go 中添加一个「HINATA IO」实例：

| 项目 | 填写 |
| :--- | :--- |
| 地址 | `https://<中继>/<同一个房间 id>` |
| 密码 | 与游戏电脑上相同；没有设置密码则留空 |

![instance](../go/features/assets/instance.jpg)

之后在 HINATA Go 中把卡片发送到这个实例，操作见[连接游戏](/go/features/game-connection)。

没有手机时，可以用网页 [AimeIO Sender](https://aime-portal.neri.moe/) 代替 HINATA Go：把网页上 URL 一栏的房间 id 改成同一个，输入 20 位 Access Code，点击 **Send**。

## 加密

设置了密码时，卡片在 Go 与 IO 之间端到端加密，算法为 AES-256-GCM，中继看不到卡片内容。

没有设置密码时，卡片不做端到端加密：到中继的连接本身是加密的（HTTPS、WSS），但中继能看到卡片内容。使用公共中继时建议设置密码。

## 可以发送的卡片

| 卡片 | 说明 |
| :--- | :--- |
| Aime、Banapassport | 见[卡号规则](/go/features/cards#卡号规则) |
| Amusement IC | |
| FeliCa | 发送 IDm |

卡片可以是 HINATA Go 卡包里保存的，也可以是手动输入的，这两种都不需要读卡器和手机 NFC。

KONAMI 游戏不经过 HINATA IO，见[发送到 SpiceAPI](/go/features/game-connection#spiceapi)。

## 下一步

- [在 HINATA Go 中发送卡片](/go/features/game-connection#发送卡号到游戏)
- 刷不上卡时见[常见问题](/game-setting/sega/qa#无线刷卡)
