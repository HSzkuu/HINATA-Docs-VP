# HINATA Go 
## HINATA Go 是什么？

HINATA Go 是一款多平台的 NFC 卡片工具与无线刷卡器（无需购买实体读卡器即可独立使用），支持卡片信息查看与读卡器模拟，主要功能包括：
* **卡片信息查看**：使用设备内置 NFC 或外接 HINATA 读卡器扫描卡片，查看交通卡（日本交通系、国内交通联合）的余额、历史记录，或获取各类街机游戏卡片的真实 Access Code 与卡片数据（注：受苹果 CoreNFC 限制，iOS 设备无法读取 MIFARE Classic / M1 卡，如旧式 Aime、旧式 Banapass）。
* **读卡器模式**：配置并选择游戏实例后，刷卡可自动将卡号发送至当前选中的实例，支持 `sins`、`segatools`、`TAL`（均经 [HINATA IO](/io/)）和 `spicetools`（SpiceAPI）。
* **卡片管理**：提供本地卡包与文件夹管理功能，支持卡片保存、刷卡历史追溯以及数据的导入与导出。
* **卡片写入**：支持向 MIFARE Classic 1K 白卡写入 Aime / Banapass 卡号，提供可再次写入与永久只读两种安全模式。
* **卡片模拟**：连接 HINATA 读卡器后，可让读卡器模拟已保存的 NDEF 数据集、FeliCa 卡、Amusement IC 或 MIFARE Classic 1K 卡，供手机或其他读卡设备读取。
* **外接读卡器管理**：连接实体 HINATA 读卡器后，可进行硬件设置修改及固件 OTA 升级： [管理 HINATA 读卡器](/configuration)

## 需要什么设备

| 功能 | 只用应用 | 手机 NFC | HINATA 读卡器 |
| :--- | :--- | :--- | :--- |
| 保存卡片、手动输入卡号、导入导出 | ✓ | | |
| 把保存或输入的卡片[发送到游戏](/go/features/game-connection) | ✓ | | |
| [读取卡片信息](/go/features/read-card-info) | | ✓ | ✓ |
| [写入 MIFARE Classic 白卡](/go/features/write-card) | | 仅 Android | ✓ |
| [模拟卡片](/go/features/emulate-card) | | | ✓ |
| [修改读卡器设置、更新固件](/configuration) | | | ✓ |

「✓」表示有其中任意一种即可。

| 设备 | 能否连接读卡器 |
| :--- | :--- |
| Android | 能，通过 USB-OTG |
| 电脑浏览器（go.neri.moe） | 能 |
| 搭载 M 系列芯片的 iPad | 能，需要 HINATA Go 2.13.0 或更高版本 |
| iPhone | 不能 |

iPhone 的 NFC 不能读取 MIFARE Classic，读不了旧式 Aime、Banapassport 卡，也不能写白卡。这类卡的卡号可以手动输入后再发送。

## 开源地址
<Links
  :items="[
    {
      name: 'Github',
      link: 'https://github.com/Project-HINATA/hinata_go',
      linkText: 'Project-HINATA/hinata_go'
    }
  ]"
/>

## 下载与访问

<div style="display: flex; flex-wrap: wrap; gap: 12px; align-items: center; margin: 16px 0;">
  <a href="https://apps.apple.com/app/id6760301105" target="_blank" rel="noopener noreferrer">
    <img src="https://developer.apple.com/assets/elements/badges/download-on-the-app-store.svg" alt="Download on the App Store" style="height: 40px;" />
  </a>
  <a href="https://play.google.com/store/apps/details?id=moe.neri.hinatago&hl=zh" target="_blank" rel="noopener noreferrer">
    <img src="/assets/get-it-on-google-play.svg" alt="Get it on Google Play" style="height: 40px;" />
  </a>
  <a href="https://github.com/Project-HINATA/hinata_go/releases/latest" target="_blank" rel="noopener noreferrer">
    <img src="/assets/download-on-android.svg" alt="Download APK for Android" style="height: 40px;" />
  </a>
  <a href="https://go.neri.moe" target="_blank" rel="noopener noreferrer">
    <img src="/assets/open-on-web.svg" alt="Launch App on Web Browser" style="height: 40px;" />
  </a>
</div>


## 界面

![hinata-go-ui](assets/ui.jpg)

## 功能

<Links
  :items="[
    {
      name: '卡片信息查看',
      link: 'features/read-card-info',
    }
  ]"
/>
<Links
  :items="[
    {
      name: '连接游戏',
      link: 'features/game-connection',
    }
  ]"
/>
<Links
  :items="[
    {
      name: '卡片管理',
      link: 'features/cards',
    }
  ]"
/>
<Links
  :items="[
    {
      name: '写入卡片',
      link: 'features/write-card',
    }
  ]"
/>
<Links
  :items="[
    {
      name: '模拟卡片',
      link: 'features/emulate-card',
    }
  ]"
/>
<Links
  :items="[
    {
      name: '管理 HINATA 读卡器',
      link: '/configuration',
    }
  ]"
/>
