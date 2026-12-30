# 公告

本页收录需要玩家在配置游戏前了解的公告，其他页面只链接到这里。

## SDHD 2.55（CHUNITHM Mate Plus）及后续版本兼容性说明

发布日期：2026-12-15

由于 SEGA 在 **SDHD 2.55（CHUNITHM Mate Plus）** 下对 `amdaemon` 进行了较大改动，当前请注意以下问题：

- **兼容卡卡号限制**：在 SDHD 2.55 下，游戏本地会拒绝卡号不以 `0` 或 `3` 开头的兼容卡（即卡号以 `1`、`2`、`4`、`5`、`6`、`7`、`8`、`9` 开头的非官方卡片均无法使用）。如果你持有这类卡片，可以尝试使用 [HINATA Go 写入卡片](/go/features/write-card) 将卡号修改为以 `0` 开头。
- **读卡模式建议**：使用 SDHD 2.55 的玩家请先使用 **串口模式**（可通过 [HINATA Client 配置](/game-setting/sega/hinata-client/) 或 [手动配置串口](/game-setting/sega/manual/serial/)）。在 segatools 上使用 **HINATA IO** 可能会出现无法扫描 `Amusement IC` 的情况；但使用串口模式时，部分服务器可能会将 `Amusement IC` 的卡号扫描为 `0008` 开头。
- **sins 不受读卡问题影响**：在 [sins](https://github.com/nerimoe/sins) 上使用 HINATA IO 时不存在无法扫描 `Amusement IC` 的问题。sins 上的 HINATA IO 不把卡片伪装成 MIFARE 卡交给游戏，而是把游戏的读卡指令直接转给读卡器。配置方法见[在 sins 上使用](/io/sins)。
- **后续版本与服务端进展**：在可预见的将来，**SDEZ** 与 **SDDT** 预计也会同步以上改动。目前正在与部分主流服务器协商解决方案，以确保今后无论使用任何读卡模式，这些服务器都可以在无需连接 SEGA 官方 AimeDB 的情况下返回正确的 `Amusement IC` 卡号。`0008` 开头卡号的成因请参阅[常见问题](/game-setting/sega/qa#sega-游戏)。
