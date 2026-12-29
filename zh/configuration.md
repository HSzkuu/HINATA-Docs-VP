# 设置与固件

本页说明如何修改 HINATA 读卡器的设置，以及如何更新固件。日常刷卡不需要打开这些工具。

| 系统 | 修改设置 | 更新固件 |
| :--- | :--- | :--- |
| Windows | HINATA Go 网页版 | [HINATA Client](#windows) |
| macOS、Linux、ChromeOS | HINATA Go 网页版 | [HINATA Go 网页版](#其他系统) |
| Android | HINATA Go App | [HINATA Go App](#其他系统) |
| 搭载 M 系列芯片的 iPad | HINATA Go App 2.13.0 或更高版本 | 请使用上面的系统 |

在 iPad 上首次使用时，需要在「设置 → 隐私与安全性 → 驱动程序」中启用 HINATA Go。

## 修改设置

### 1. 打开 HINATA Go

<div style="display: flex; flex-wrap: wrap; gap: 12px; align-items: center; margin: 16px 0;">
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

### 2. 连接读卡器

用数据线连接读卡器，然后点击屏幕下方的设备栏，进入读卡器的详细界面：

![hinata-device](assets/hinata-device.jpg)

### 3. 修改设置

在详细界面中查看读卡器状态，修改工作模式、读卡限制等设置：

![hinata-configuration](assets/hinata-configuration.jpg)

## 更新固件

更新固件可以获得新功能和稳定性改进。

### Windows

Windows 上的浏览器不能更新固件，需要使用 HINATA Client。

1. 从[下载中心](/downloads#hinata-client)下载 HINATA Client，运行安装程序并按提示完成安装。
2. 连接读卡器，打开 HINATA Client。
3. 点击侧边栏的 **固件更新**，在该页面中更新。

### 其他系统

适用于 macOS、Linux、ChromeOS 和 Android，读卡器的固件版本需要在 `2025040400` 或以上。Linux 需要提前[配置 udev 规则](/integration/hid-protocol/#_1-2-linux-udev-规则)。

1. 按[修改设置](#修改设置)中的步骤连接读卡器，进入详细界面。有新固件时，设备栏上会显示红点。
2. 进入 **固件更新** 页面，选择更新通道。`Stable` 是正式版，`Canary` 是测试版。
3. 点击 **安装固件**，等待更新完成。更新期间不要断开读卡器。
4. 更新成功后，HINATA Go 会自动重新连接读卡器。
