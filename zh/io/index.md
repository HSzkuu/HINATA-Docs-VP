# HINATA IO

HINATA IO 是装在游戏电脑上的一个 DLL（`hinata.dll`），负责把卡片交给游戏。卡片可以来自 USB 连接的 HINATA 读卡器，也可以来自 HINATA Go 的[无线刷卡](/io/remote)；不接读卡器也能使用。

各版本的变化见[更新动态](/whats-new)。

## 三种宿主

HINATA IO 只有一个 DLL。它根据调用自己的程序判断宿主，不同宿主不需要下载不同的文件。

| 宿主 | 加载方式 | 位数 | 页面 |
| :--- | :--- | :--- | :--- |
| sins | 原生插件 | 仅 64 位 | [在 sins 上使用](/io/sins) |
| segatools | `aimeio` DLL | 64 位或 32 位 | [在 segatools 上使用](/io/segatools) |
| TAL（太鼓之达人） | 读卡器 DLL | 64 位 | [Bandai Namco](/game-setting/bandai-namco/) |

[sins](https://github.com/nerimoe/sins) 是 segatools 的替代品，两者选其一。

## 下载

发行文件在 [Project-HINATA/hinata-neo-pub 的 Releases](https://github.com/Project-HINATA/hinata-neo-pub/releases)。

| 文件 | 说明 |
| :--- | :--- |
| `hinata.dll` | 64 位 |
| `hinata-x86_64-pc-windows-gnu-<版本>.dll` | 64 位，与 `hinata.dll` 相同 |
| `hinata-i686-pc-windows-gnu-<版本>.dll` | 32 位 |

其他下载链接见[下载中心](/downloads)。

## 不接读卡器时能用什么

在 segatools 上：

| 不需要读卡器 | 需要读卡器 |
| :--- | :--- |
| 卡号文件与刷卡键 | USB 读卡 |
| 无线刷卡 | 读卡器灯光 |
| `dllMux`（串接其他 `aimeio` DLL） | 热插拔与多台读卡器 |
| `reportUrl`（上报卡片） | |
| 自动更新 | |
| 机台监控 | |

在 sins 上，没有读卡器时，经网络送来的卡片会放到 sins 自带的模拟读卡器上。

HINATA IO 不检查读卡器固件的最低版本。

## 功能 × 宿主

| 功能 | sins | segatools | TAL |
| :--- | :--- | :--- | :--- |
| USB 读卡 | ✓ | ✓ | ✓ |
| 无线刷卡 | ✓ | ✓ | ✓ |
| 卡号文件与刷卡键 | 由 sins 提供 | ✓ | ✗ |
| 串接其他 IO DLL | 由 sins 提供 | ✓（`dllMux`） | ✗ |
| 更新 `hinata.dll` | 由 sins 提供 | ✓（`autoUpdate`） | ✓（`autoUpdate`） |
| 游戏灯光同步到读卡器 | ✓ | ✓ | ✗ |
| 交通联合卡 | ✓ | ✓ | ✓ |
| 上报卡片 | ✓ | ✓ | ✓ |
| 机台监控 | ✓ | ✓ | ✗ |
| 热插拔与多台读卡器 | ✓ | ✓ | ✓ |
| 设置所在位置 | `sins.toml` 的 `[hinata]` | `hinata.ini` 或 `segatools.ini` | `hinata.ini` |

「✓」表示可用，「✗」表示不可用，「由 sins 提供」表示这是 sins 自身的功能。

机台监控读取的是 amdaemon 的 `sysfile.dat`。没有这个文件的游戏（如太鼓之达人）不会启动监控。
