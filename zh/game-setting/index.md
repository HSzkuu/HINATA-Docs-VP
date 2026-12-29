# 配置游戏

本页按厂商列出把卡片送进游戏的路线，选定一条后进入对应页面。

::: warning
使用 SDHD 2.55（CHUNITHM）的玩家请先阅读[公告](/notice)。
:::

| 厂商 | 路线 | 页面 |
| :--- | :--- | :--- |
| SEGA | srs + HINATA IO | [在 srs 上使用](/io/srs) |
| SEGA | segatools + HINATA IO | [在 segatools 上使用](/io/segatools) |
| SEGA | segatools 串口模式 | [串口模式](/game-setting/sega/manual/serial/)、[修改游戏的端口号](/game-setting/sega/manual/serial/com_port) |
| KONAMI | 读卡器的 CardIO | [KONAMI](/game-setting/konami/) |
| KONAMI | HINATA Go 发送到 SpiceAPI | [连接游戏](/go/features/game-connection) |
| Bandai Namco | 原生协议，或 HINATA IO（太鼓之达人） | [Bandai Namco](/game-setting/bandai-namco/) |

## SEGA 游戏

三条路线中，使用 HINATA IO 的两条不接读卡器也能用，串口模式需要读卡器。

[HINATA Client](/game-setting/sega/hinata-client/) 是两条 segatools 路线的图形界面，可以代替手动修改文件。

### 两条 segatools 路线的区别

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

配置完成后可以[在游戏内测试读卡器](/game-setting/sega/in_game_test)。遇到问题见 [SEGA 常见问题](/game-setting/sega/qa)。

## KONAMI 游戏

<HCard title="连接 KONAMI 游戏" link="konami/" cols="1">
  KONAMI 游戏也可以用 HINATA 读卡器
</HCard>

## Bandai Namco 游戏

<HCard title="连接 Bandai Namco 游戏" link="bandai-namco/" cols="1">
  使用原生协议连接 Bandai Namco 游戏，或使用 HINATA IO 连接《太鼓之达人》
</HCard>
