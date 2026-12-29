# 在 segatools 上使用

本页说明如何让 segatools 把 HINATA IO 当作 `aimeio` DLL 加载，以及它的全部设置项。不想手动改文件时，可以用 [HINATA Client](/game-setting/sega/hinata-client/) 完成同样的配置。

::: warning
使用 SDHD 2.55（CHUNITHM）的玩家请先阅读[公告](/notice)。
:::

## 要求

| 项目 | 要求 |
| :--- | :--- |
| HINATA IO | 64 位游戏用 `hinata.dll`，32 位游戏用 `hinata-i686-pc-windows-gnu-<版本>.dll` |
| segatools | 需要支持 `aimeio` 的版本 |
| 读卡器 | 可选，见[不接读卡器时能用什么](/io/#不接读卡器时能用什么) |

如果使用的不是 `fufubot_segatools`，需要从 [Project-HINATA/segatools-banafix](https://github.com/Project-HINATA/segatools-banafix/releases) 下载受支持的 segatools，并替换游戏内对应的 `xxxhook.dll`。否则无法刷卡号以 `3` 开头的 Banapassport 兼容卡，包括旧版 Banapass 和 Hikari IC。

游戏需要已经能够正常联网：进入游戏后显示绿色的地球图标。

如果曾按[修改游戏的端口号](/game-setting/sega/manual/serial/com_port)改过 AMDaemon 的读卡器端口号，请先还原。

## 安装

1. 从 [Releases](https://github.com/Project-HINATA/hinata-neo-pub/releases) 下载 DLL，放进游戏目录，与 `amdaemon.exe`、`inject.exe`、`segatools.ini` 在同一处。
2. 在 `segatools.ini` 中启用读卡器 hook，并把 `aimeio` 指向这个 DLL：

   ```ini
   [aime]
   enable=1

   [aimeio]
   path=hinata.dll
   ```

   使用 32 位的 DLL 时，`path` 填它的文件名。

3. 启动游戏。

如果启动后只有回车刷卡可用，读卡器没有灯光也刷不了卡，说明当前的 segatools 不支持 `aimeio`，需要更换 segatools。

## segatools 的限制

以下情况由 segatools 本身造成，HINATA IO 无法解决：

- 刷 `Amusement IC` 时无法登录 SEGA 官服（SDGA、SDGS 等），本地服与私服不受影响。
- 只有部分 segatools 能读取卡号以 `3` 开头的 Banapassport 兼容卡，见[要求](#要求)。这类卡片上没有 Amusement IC 标志，卡背为英文、韩文或中文。
- 部分 segatools 对 FeliCa 卡片支持不完整。刷 `Hime` 等非 `Amusement IC` 的 FeliCa 卡片出现异常时，请更换 segatools，或改用[串口模式](/game-setting/sega/manual/serial/)。

## 卡片来源的顺序

HINATA IO 按下面的顺序询问卡片来源：

1. 卡号文件与刷卡键
2. USB 连接的 HINATA 读卡器
3. [无线刷卡](/io/remote)（中继）
4. `dllMux` 串接的其他 `aimeio` DLL

## 设置写在哪里

HINATA IO 依次查找下面的文件：

1. 当前目录下的 `hinata.ini`
2. 环境变量 `SEGATOOLS_CONFIG_PATH` 指向的文件
3. 当前目录下的 `segatools.ini`

设置写在 `[aimeio]` 和 `[aime]` 两节。如果另有 `[hinata]` 一节，其中的同名键优先于 `[aimeio]`。

## `[aimeio]` 的键

| 键 | 默认值 | 作用 |
| :--- | :--- | :--- |
| `logLevel` | `info` | 日志等级 |
| `reportUrl` | 空 | 上报卡片的地址。刷卡时向它发送 POST，卡片移开时发送 DELETE |
| `autoUpdate` | `1` | 自动更新 `hinata.dll` |
| `updateMirror` | 空 | 更新使用的镜像：一个地址前缀，加在下载地址之前，例如 `https://ghproxy.net/` |
| `brightness` | `255` | 读卡器灯光亮度 |
| `tunion` | `0` | 读取交通联合卡 |
| `serverUrl` | 空 | 无线刷卡的中继地址，见[无线刷卡](/io/remote) |
| `remotePassword` | 空 | 无线刷卡的密码 |
| `dllMux` | 空 | 要串接的其他 `aimeio` DLL 的路径，多个路径用 <code>&#124;</code> 分隔 |
| `cabinetMonitor` | `0` | 机台监控：连接了平台时，上报 amdaemon 记在 `sysfile.dat` 中的币数与点数，以及 amdaemon 和游戏是否在运行 |
| `cabinetSysfile` | `[vfs]` 的 `amfs` 目录下的 `sysfile.dat` | 机台监控使用的 sysfile |
| `cabinetPollMs` | `500` | 机台监控的轮询间隔，单位毫秒 |
| `cabinetGameWindow` | `Sinmai` | 机台监控查找的游戏窗口 |

另有 `deviceToken` 一键，用于接入场地管理平台，与手机配对无关。

`dllMux` 的写法：

```ini
[aimeio]
dllMux=MU3Input.dll|amnet.dll
```

部分手台自带的读卡器，以及 `mageki`、`yubideck` 等提供 `aimeio` DLL 的程序，都可以这样串接。

## `[aime]` 的键

| 键 | 默认值 | 作用 |
| :--- | :--- | :--- |
| `aimePath` | `DEVICE\aime.txt` | Aime 卡号文件 |
| `felicaPath` | `DEVICE\felica.txt` | FeliCa 卡号文件 |
| `scan` | `0x0D`（回车键） | 刷卡键，填 Windows 的虚拟键码，写法与 segatools 相同 |
| `aimeGen` | `1` | Aime 卡号文件不存在时自动生成一个 |
| `felicaGen` | `0` | FeliCa 卡号文件不存在时自动生成一个 |

## 日志

HINATA IO 把日志写到游戏运行目录下的 `hinata.log`，每次启动时清空重写。排查问题时把 `logLevel` 改为 `debug`。

## 下一步

- [在游戏内测试读卡器](/game-setting/sega/in_game_test)
- 用手机发送卡片：[无线刷卡](/io/remote)
- 遇到问题：[常见问题](/game-setting/sega/qa)
