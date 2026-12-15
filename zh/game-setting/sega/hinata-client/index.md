# 使用 HINATA Client 配置 SEGA 游戏（推荐）

## 下载 HINATA Client

<Links
  :items="[
    {
      name: 'HINATA Client',
      link: 'https://gh-proxy.org/https://github.com/nerimoe/hinata_client-pub/releases/latest/download/hinata_client-win-setup.exe',
      linkText: '立即下载'
    }
  ]"
/>

## 开始使用

解压后应存在以下文件：

![hinata-client-files](assets/hinata-client-files.png)

双击 `hinata_client.exe` 打开 HINATA Clients

## 配置游戏

::: warning ⚠️ SDHD 2.55（CHUNITHM Mate Plus）玩家请注意
由于 SEGA 在 SDHD 2.55 中对 `amdaemon` 进行了较大改动：

- **请暂先选择串口模式**：使用 **HINATA IO（AimeIO）** 可能会出现无法扫描 `Amusement IC` 的情况；使用串口模式可能会导致部分服务器将 `Amusement IC` 的卡号扫描为 `0008` 开头。
- **兼容卡卡号要求**：游戏本地会拒绝卡号不以 `0` 或 `3` 开头的兼容卡（`1`、`2`、`4`–`9` 开头均无法使用），可以尝试使用 [HINATA Go 写入卡片](/go/features/write-card) 将卡号改写为以 `0` 开头。
- 后续 **SDEZ** 与 **SDDT** 预计也会同步此改动，完整说明与服务端进展请参阅 [SEGA 常见问题](/game-setting/sega/qa)。
:::

1. 根据提示拖拽文件夹或手动选择文件夹，此文件夹内需包含 `segatools.ini`

   一般情况下：中二节奏为 `bin` 文件夹，舞萌为 `Package` 或 `AMDaemon` 文件夹

   ![hinata-client-folders-select](assets/hinata-client-folders-select.png)

2. 根据提示选择工作模式，选中对应模式后会有优缺点说明与 [可选的高级设置](advanced.md)。
   
   如果没有特殊需求请选择 `AimeIO 方式`，可以确保你的连接稳定性（SDHD 2.55 玩家请暂先选择串口模式，详见上方提示）
   
   使用 `AimeIO 方式`时如果你使用的不是 `fufubot_segatools`，请勾选 `部署受支持的segatools`，否则无法扫描 `旧版Banapass`以及`Hikari IC`在内的，卡号以`3`开头的 Banapass 兼容卡

   ![hinata-client-mode-select](assets/hinata-client-mode-select.png)

3. 点击```应用更改```按钮即设置完成，可以开始使用读卡器了
