# 配置游戏

本页按游戏厂商列出刷卡的方式。选定一种后进入对应页面，按步骤完成配置。

第一次使用 HINATA 读卡器时，请先[连接并测试读卡器](/usage)。

::: warning
使用 SDHD 2.55（CHUNITHM）的玩家请先阅读[公告](/notice)。
:::

| 游戏 | 方式 | 读卡器 | 只用手机 |
| :--- | :--- | :--- | :--- |
| SEGA | [srs + HINATA IO](/io/srs) | ✓ | ✓ |
| SEGA | [segatools + HINATA IO](/io/segatools) | ✓ | ✓ |
| SEGA | [segatools 串口模式](/game-setting/sega/manual/serial/) | ✓ | ✗ |
| KONAMI | [读卡器的 CardIO](/game-setting/konami/) | ✓ | ✗ |
| KONAMI | [HINATA Go 发送到 SpiceAPI](/go/features/game-connection#spiceapi) | ✗ | ✓ |
| 太鼓之达人 | [TAL + HINATA IO](/game-setting/bandai-namco/#hinata-io-太鼓之达人) | ✓ | ✓ |
| Bandai Namco | [原生协议](/game-setting/bandai-namco/) | ✓ | ✗ |

- **读卡器**：用接在游戏电脑上的 HINATA 读卡器刷实体卡。
- **只用手机**：用手机上的 [HINATA Go](/go/) 把卡片发送到游戏，不需要读卡器。使用 HINATA IO 的方式都经[无线刷卡](/io/remote)，可以与读卡器同时使用。

## SEGA 游戏

先看游戏用什么启动：

- **srs**：使用 [srs + HINATA IO](/io/srs)。
- **segatools**：使用 HINATA IO 或串口模式。[HINATA Client](/game-setting/sega/hinata-client/) 是这两种方式的图形界面，可以代替手动修改文件。

### segatools 上两种方式的区别

| | HINATA IO | 串口模式 |
| :--- | :--- | :--- |
| 需要读卡器 | 否 | 是 |
| Windows 串口设置 | 不需要 | 需要让读卡器与游戏的 COM 口一致 |
| 游戏中插拔读卡器 | 支持 | 不支持 |
| 与刷卡键共存 | 可以 | 不可以 |
| `Amusement IC` 的卡号 | 直接从卡片读取 | 由服务器返回。未接入 AimeDB 的服务器会返回 `0008` 开头的错误卡号 |
| 读卡器没有连上时 | 游戏照常运行 | 游戏断开网络 |
| 用 `Amusement IC` 登录 SEGA 官服 | 不可以 | 可以 |

没有特殊需求时使用 HINATA IO。SDHD 2.55 的情况不同，见[公告](/notice)。

配置完成后可以[在游戏内测试读卡器](/game-setting/sega/in_game_test)。遇到问题见[常见问题](/game-setting/sega/qa)。
