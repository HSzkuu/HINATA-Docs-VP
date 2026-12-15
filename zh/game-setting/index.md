# 将 HINATA 连接到游戏

## SEGA 游戏

::: warning ⚠️ SDHD 2.55（CHUNITHM Mate Plus）及后续版本兼容性说明
由于 SEGA 在 **SDHD 2.55（CHUNITHM Mate Plus）** 下对 `amdaemon` 进行了较大改动，当前请注意以下问题：

- **兼容卡卡号限制**：在 SDHD 2.55 下，游戏本地会拒绝卡号不以 `0` 或 `3` 开头的兼容卡（即卡号以 `1`、`2`、`4`、`5`、`6`、`7`、`8`、`9` 开头的非官方卡片均无法使用）。如果你持有这类卡片，可以尝试使用 [HINATA Go 写入卡片](/go/features/write-card) 将卡号修改为以 `0` 开头。
- **读卡模式建议**：使用 SDHD 2.55 的玩家请先使用 **串口模式**（可通过 [HINATA Client 配置](/game-setting/sega/hinata-client/) 或 [手动配置串口](/game-setting/sega/manual/serial/)）。使用 **HINATA IO（AimeIO）** 可能会出现无法扫描 `Amusement IC` 的情况；但使用串口模式时，部分服务器可能会将 `Amusement IC` 的卡号扫描为 `0008` 开头。
- **后续版本与服务端进展**：在可预见的将来，**SDEZ** 与 **SDDT** 预计也会同步以上改动。目前正在与部分主流服务器协商解决方案，以确保今后无论使用任何读卡模式，这些服务器都可以在无需连接 SEGA 官方 AimeDB 的情况下返回正确的 `Amusement IC` 卡号。更多说明请参阅 [SEGA 常见问题](/game-setting/sega/qa)。
:::

<HCard title="🚀 一键配置 SEGA 游戏" link="sega/hinata-client/" cols="1">
  使用 HINATA Client 配置 SEGA 游戏<br>
  支持 HINATA AimeIO 或 SEGA 官方串口协议
</HCard>

<HCard title="🪝 AimeIO 手动配置" link="sega/manual/aimeio/" cols="2">
  手动使用 HINATA AimeIO 配置 SEGA 游戏
</HCard>
<HCard title="🔌 串口 手动配置" link="sega/manual/serial/" cols="2">
  手动使用 SEGA 官方串口协议 配置 SEGA 游戏
</HCard>

## KONAMI 游戏

<HCard title="连接 KONAMI 游戏" link="konami/" cols="1">
  KONAMI 游戏也可以用 HINATA 读卡器
</HCard>

## Bandai Namco 游戏

<HCard title="连接 Bandai Namco 游戏" link="bandai-namco/" cols="1">
  使用原生协议连接 Bandai Namco 游戏，或使用 HINATA 插件连接《太鼓之达人》
</HCard>
