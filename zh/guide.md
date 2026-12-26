# 选择你的搭配

HINATA 有三件产品：HINATA 读卡器、HINATA Go 和 HINATA IO。本页按你手上有什么，指出能做什么以及接下来看哪一页。

| 产品 | 是什么 | 是否需要读卡器 |
| :--- | :--- | :--- |
| [HINATA 读卡器](/usage) | USB 读卡器 | 它就是读卡器 |
| [HINATA Go](/go/) | Android、iOS 和网页上的应用 | 不需要，部分功能需要 |
| [HINATA IO](/io/) | 装在游戏电脑上的 DLL | 不需要 |

## 只有读卡器

把读卡器用 USB 接到游戏电脑上，在游戏里刷实体卡。

| 能做什么 | 看哪一页 |
| :--- | :--- |
| 连接并测试读卡器 | [使用方式](/usage) |
| 在 SEGA、KONAMI、Bandai Namco 的游戏上刷卡 | [配置游戏](/game-setting/) |
| 修改读卡器设置 | [管理读卡器](/configuration) |
| 更新固件 | [固件更新](/update/) |

修改读卡器设置可以在电脑上用网页版 HINATA Go（go.neri.moe），不需要手机。

HINATA Lite 用户请先阅读[使用方式](/usage#重要-测试读卡器)中关于更新固件和 HINATA IO 的说明。

## 读卡器加手机

「只有读卡器」和「只有手机」两种搭配的功能都可以使用。读卡器接在游戏电脑上刷实体卡，手机用 HINATA Go 保存卡片并无线刷卡。在 segatools 上，HINATA IO 同时接受读卡器和无线刷卡。

把读卡器接到手机或平板上，HINATA Go 还可以：

| 能做什么 | 看哪一页 |
| :--- | :--- |
| 用读卡器读取卡片信息 | [读取卡片信息](/go/features/read-card-info) |
| 用读卡器向 MIFARE Classic 白卡写入卡号 | [写入卡片](/go/features/write-card) |
| 模拟卡片 | [模拟卡片](/go/features/emulate-card) |
| 修改读卡器设置、更新固件 | [管理读卡器](/configuration) |

| 设备 | 能否接读卡器 |
| :--- | :--- |
| Android 手机 | 能，通过 USB-OTG |
| iPhone | 不能 |
| M 系列芯片的 iPad | 能，需要 HINATA Go 2.13.0 或更高版本 |

## 只有手机

用 HINATA Go 加 HINATA IO，经中继把卡片送到游戏电脑。不需要读卡器。

| 能做什么 | 需要什么 |
| :--- | :--- |
| 保存卡片、建文件夹、手动输入卡号、导入导出 | 只要 HINATA Go |
| 把保存的或输入的卡片发送到游戏 | HINATA Go，游戏电脑上装 HINATA IO |
| 读取卡片信息 | 手机 NFC |
| 向 MIFARE Classic 白卡写入卡号 | Android 手机的 NFC |

iPhone 的 NFC 不能读取 MIFARE Classic，因此读不了旧式 Aime、Banapassport 卡，也不能写白卡。这类卡的卡号可以手动输入后再发送。

接下来：

1. [HINATA Go：开始使用](/go/)
2. [HINATA IO：简介](/io/)，然后按宿主选[在 srs 上使用](/io/srs)或[在 segatools 上使用](/io/segatools)
3. [无线刷卡](/io/remote)

KONAMI 游戏可以由 HINATA Go 直接发送到 SpiceAPI，见[连接游戏](/go/features/game-connection)。
