# 配置游戏

本页按游戏厂商列出刷卡的方式。选定一种后进入对应页面，按步骤完成配置。

第一次使用 HINATA 读卡器时，请先[连接并测试读卡器](/usage)。

::: warning
使用 SDHD 2.55（CHUNITHM）的玩家请先阅读[公告](/notice)。
:::

| 游戏 | 方式 | 读卡器 | 只用手机 |
| :--- | :--- | :--- | :--- |
| SEGA | [sins + HINATA IO](/io/sins) | ✓ | ✓ |
| SEGA | [segatools + HINATA IO](/io/segatools) | ✓ | ✓ |
| SEGA | [串口模式](/game-setting/sega/manual/serial/) | ✓ | ✗ |
| KONAMI | [读卡器的 CardIO](/game-setting/konami/) | ✓ | ✗ |
| KONAMI | [HINATA Go 发送到 SpiceAPI](/go/features/game-connection#spiceapi) | ✗ | ✓ |
| 太鼓之达人 | [TAL + HINATA IO](/game-setting/bandai-namco/#hinata-io-太鼓之达人) | ✓ | ✓ |
| Bandai Namco | [原生协议](/game-setting/bandai-namco/) | ✓ | ✗ |

- **读卡器**：用接在游戏电脑上的 HINATA 读卡器刷实体卡。
- **只用手机**：用手机上的 [HINATA Go](/go/) 把卡片发送到游戏，不需要读卡器。使用 HINATA IO 的方式都经[无线刷卡](/io/remote)，可以与读卡器同时使用。

## SEGA 游戏

有两种方式：

- **HINATA IO**：由装在游戏电脑上的 `hinata.dll` 把卡片交给游戏。按游戏用什么启动，选择[在 sins 上使用](/io/sins)或[在 segatools 上使用](/io/segatools)。
- **串口模式**：游戏通过 SEGA 官方串口协议直接与读卡器通信，不经过 sins、segatools 或 HINATA IO。只需要在 sins 或 segatools 中关闭模拟的读卡器，见[串口模式](/game-setting/sega/manual/serial/)。

使用 segatools 时，可以用 [HINATA Client](/game-setting/sega/hinata-client/) 的图形界面完成这两种方式的配置，代替手动修改文件。

### 选 sins 还是 segatools

两者的目标相同：让 SEGA 游戏在普通电脑上原样运行。HINATA IO 都支持，选其一即可。游戏在 [sins 的支持列表](https://sins.neri.moe/games)中时，推荐 sins：

- **多种输入可以共存**：segatools 的每种输入接口只能指定一个 DLL，换上手台的 DLL 后，自带的键盘输入就不再可用。sins 上键盘、手台、手柄和多个读卡器可以同时使用，segatools 的 IO DLL 也能直接放进去。
- **扩展不需要修改版**：segatools 接口之外的功能只能改它的源码，因此出现了许多互不兼容的修改版。sins 的每一部分都可以由插件增加或替换，所有人用同一个 `sins.exe`。
- **配置简单**：一个 `sins.exe` 适用于所有游戏，自动写好配置并导入 `segatools.ini`，之后在浏览器中修改。

游戏不在列表中时，使用 segatools。sins 尚未发布 1.0，完整的对比见[为什么用 sins](https://sins.neri.moe/guide/why)。

在 sins 上用触摸屏游玩 maimai DX 时，需要另外安装 AquaMai 或 MuMod，见 [maimai DX 的触摸](https://sins.neri.moe/games#maimai-dx-的触摸)。

### 两种方式的区别

| | HINATA IO | 串口模式 |
| :--- | :--- | :--- |
| 需要读卡器 | 否 | 是 |
| Windows 串口设置 | 不需要 | 需要让读卡器与游戏的 COM 口一致 |
| 游戏中插拔读卡器 | 支持 | 不支持 |
| 与刷卡键共存 | 可以 | 不可以 |
| `Amusement IC` 的卡号 | segatools 上直接从卡片读取，sins 上由服务器返回 | 由服务器返回。未接入 AimeDB 的服务器会返回 `0008` 开头的错误卡号 |
| 读卡器没有连上时 | 游戏照常运行 | 游戏断开网络 |
| 用 `Amusement IC` 登录 SEGA 官服 | sins 上可以，segatools 上不可以 | 可以 |

没有特殊需求时使用 HINATA IO。SDHD 2.55 的情况不同，见[公告](/notice)。

配置完成后可以[在游戏内测试读卡器](/game-setting/sega/in_game_test)。遇到问题见[常见问题](/game-setting/sega/qa)。
