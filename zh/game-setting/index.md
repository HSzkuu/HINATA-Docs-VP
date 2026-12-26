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

配置完成后可以[在游戏内测试读卡器](/game-setting/sega/in_game_test)。遇到问题见 [SEGA 常见问题](/game-setting/sega/qa)。

## KONAMI 游戏

<HCard title="连接 KONAMI 游戏" link="konami/" cols="1">
  KONAMI 游戏也可以用 HINATA 读卡器
</HCard>

## Bandai Namco 游戏

<HCard title="连接 Bandai Namco 游戏" link="bandai-namco/" cols="1">
  使用原生协议连接 Bandai Namco 游戏，或使用 HINATA IO 连接《太鼓之达人》
</HCard>
