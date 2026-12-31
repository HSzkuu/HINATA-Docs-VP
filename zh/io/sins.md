# 在 sins 上使用

本页说明如何把 HINATA IO 装进 [sins](https://github.com/nerimoe/sins)，以及它在 sins 上有哪些设置。sins 取代 segatools，HINATA IO 在其中是一个原生插件。

sins 以前叫 srs，0.5.0 及更早的版本用的是旧名。

## 要求

| 项目 | 要求 |
| :--- | :--- |
| HINATA IO | 64 位的 `hinata.dll`。在 sins 上只能使用 64 位 |
| sins 版本 | 必须与 HINATA IO 的版本对应，见[版本对应](#版本对应) |
| 读卡器 | 可选 |

## 安装

1. 从 [Releases](https://github.com/Project-HINATA/hinata-neo-pub/releases) 下载 64 位的 `hinata.dll`。
2. 把它放进 `sins.exe` 旁边的 `sins\plugins` 文件夹。
3. 启动 sins。插件名为 `hinata`，列在「读卡」分类下。

之后 `hinata.dll` 由 sins 负责更新，不需要手动替换。

## 版本对应

sins 的插件接口仍在变动，`hinata.dll` 必须与 sins 对应。对不上时 sins 不加载它，并在日志中写明原因，游戏照常启动，但读卡器不可用。

| HINATA IO | 对应的版本 |
| :--- | :--- |
| 1.2.11 之后的版本 | sins 0.6.0 起 |
| 1.2.10、1.2.11 | srs 0.5.0 |

仍在使用 srs 0.5.0 时，`hinata.dll` 放在 `srs.exe` 旁边的 `srs_plugins` 文件夹，设置写在 `srs.toml`，其余与本页相同。

从 srs 换到 sins 时，需要手动换一次 `hinata.dll`，之后由 sins 自动更新。

## 有读卡器和没有读卡器

| 情况 | 行为 |
| :--- | :--- |
| 接有读卡器 | 插件直接用读卡器回应游戏的读卡器指令，把游戏的灯光同步到读卡器上，并可读取交通联合卡 |
| 没有读卡器 | 经网络送来的卡片放到 sins 自带的模拟读卡器上 |

两种来源可以同时使用：接有读卡器时，经网络送来的卡片照常生效。两边同时有卡时，读卡器上的卡优先。

读卡器可以在 sins 运行期间插入和拔出，也可以同时接多台。

经网络送卡的做法见[无线刷卡](/io/remote)。

## 设置

设置写在 `sins.toml` 的 `[hinata]` 一节，也可以在 sins 的设置页面里修改，那里显示的是下表中的名称。在 sins 上，HINATA IO 不读取任何 ini 文件。

| 键 | 设置页中的名称 | 默认值 | 作用 |
| :--- | :--- | :--- | :--- |
| `lights` | 灯光 | `true` | 在读卡器上显示游戏读卡器的灯光 |
| `prefetch` | 预读 | `true` | 游戏等待检测卡片期间，预先读取卡片中不变的内容并缓存到卡片移开为止，加快游戏读卡 |
| `log_level` | 日志级别 | `info` | `error`、`warn`、`info`、`debug` 或 `trace` |
| `report_url` | 上报地址 | 空，不上报 | 游戏读到卡片时，把卡片信息上报到该地址 |
| `brightness` | 亮度 | `255` | 读卡器灯光的亮度，0 到 255 |
| `tunion` | 交通联合卡 | `false` | 读取中国交通联合卡，游戏将其识别为 Aime 卡 |
| `server_url` | 平台地址 | 空，不连接 | 通过网络接收卡片时连接的地址，即无线刷卡的中继地址 |
| `remote_password` | 远程密码 | 空 | 无线刷卡的密码，用于端到端加密 |
| `cabinet_monitor` | 机台监控 | `false` | 向所连接的平台上报机台的币数、点数和游戏运行状态 |
| `cabinet_sysfile` | sysfile.dat 路径 | 空，使用 sins 的 amfs 文件夹中的 `sysfile.dat` | 机台监控读取的 `sysfile.dat` |

修改后立即生效，以下情况除外：

- `prefetch` 在重新启动 sins 后生效。
- `cabinet_sysfile` 在重新启动游戏后生效。
- 把已经填写的某一项删掉、恢复为默认值，在重新启动 sins 后生效。

`remote_password` 的值不会显示在设置页上。HINATA IO 的日志写入 sins 的日志，不另外生成 `hinata.log`。

示例：

```toml
[hinata]
lights = true
brightness = 255
server_url = "wss://aime-ws.neri.moe/<房间 id>"
remote_password = ""
```

## 由 sins 提供的功能

下列功能在 segatools 上由 HINATA IO 完成，在 sins 上属于 sins 自身，请在 sins 中设置：

- 卡号文件与刷卡键
- 串接其他 IO DLL
- 更新（包括更新 `hinata.dll`）

## 下一步

- [在游戏内测试读卡器](/game-setting/sega/in_game_test)
- 用手机发送卡片：[无线刷卡](/io/remote)
- 遇到问题：[常见问题](/game-setting/sega/qa)
