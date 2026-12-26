import { defineConfig, type DefaultTheme } from 'vitepress'

export const zh = defineConfig({
  lang: 'zh-Hans',
  title: "HINATA 使用文档",
  description: "泛用多功能街机游戏读卡器",

  themeConfig: {
    nav: [
      {
        text: '产品',
        items: [
          { text: 'HINATA 读卡器', link: '/usage' },
          { text: 'HINATA Go', link: '/go/' },
          { text: 'HINATA IO', link: '/io/' }
        ]
      },
      { text: '配置游戏', link: '/game-setting/' },
      { text: '下载中心', link: '/downloads' },
      { text: '公告', link: '/notice' },
      { text: '更新动态<span class="whats-new-dot" aria-hidden="true"></span>', link: '/whats-new' },
      { text: '购买 & 售后', link: '/purchase_contact' },
      {
        text: '视频',
        items: [
          { text: '介绍视频', link: 'https://www.bilibili.com/video/BV1Gi421i7ej/' },
          { text: '视频说明书', link: 'https://www.bilibili.com/video/BV1VQCUYyEGA/' }
        ]
      },
      { text: 'QQ 群', link: 'https://qm.qq.com/q/uKIsTeNXyw' }
    ],

    sidebar: [
      {
        text: '开始',
        collapsed: false,
        items: [
          { text: '选择你的搭配', link: '/guide' },
          { text: '公告', link: '/notice' },
          { text: '下载中心', link: '/downloads' },
          { text: '更新动态', link: '/whats-new' }
        ]
      },
      {
        text: 'HINATA 读卡器',
        collapsed: false,
        items: [
          { text: '使用方式', link: '/usage' },
          { text: '管理读卡器', link: '/configuration' },
          { text: '固件更新', link: '/update/' },
          { text: '购买 & 售后', link: '/purchase_contact' }
        ]
      },
      {
        text: 'HINATA Go',
        collapsed: false,
        items: [
          { text: '开始使用', link: '/go/' },
          { text: '读取卡片信息', link: '/go/features/read-card-info' },
          { text: '连接游戏', link: '/go/features/game-connection' },
          { text: '卡片管理', link: '/go/features/cards' },
          { text: '写入卡片', link: '/go/features/write-card' },
          { text: '模拟卡片', link: '/go/features/emulate-card' }
        ]
      },
      {
        text: 'HINATA IO',
        collapsed: false,
        items: [
          { text: '简介', link: '/io/' },
          { text: '在 srs 上使用', link: '/io/srs' },
          { text: '在 segatools 上使用', link: '/io/segatools' },
          { text: '无线刷卡', link: '/io/remote' }
        ]
      },
      {
        text: '配置游戏',
        collapsed: false,
        items: [
          { text: '选择路线', link: '/game-setting/' },
          {
            text: 'SEGA',
            collapsed: true,
            items: [
              { text: 'HINATA Client', link: '/game-setting/sega/hinata-client/' },
              { text: 'HINATA Client 高级设置', link: '/game-setting/sega/hinata-client/advanced' },
              { text: '串口模式', link: '/game-setting/sega/manual/serial/' },
              { text: '修改游戏的端口号', link: '/game-setting/sega/manual/serial/com_port' },
              { text: '游戏内测试读卡器', link: '/game-setting/sega/in_game_test' },
              { text: '连接到 KDX', link: '/kdx' }
            ]
          },
          { text: 'KONAMI', link: '/game-setting/konami/' },
          { text: 'Bandai Namco', link: '/game-setting/bandai-namco/' }
        ]
      },
      {
        text: '排查问题',
        collapsed: false,
        items: [
          { text: 'SEGA 常见问题', link: '/game-setting/sega/qa' }
        ]
      },
      {
        text: '开发者',
        collapsed: true,
        items: [
          { text: 'PN532 直通', link: '/integration/pn532/' },
          { text: 'Rust 库', link: '/integration/rustlib/' },
          { text: 'HID 通信协议', link: '/integration/hid-protocol/' }
        ]
      }
    ],

    docFooter: {
      prev: '上一页',
      next: '下一页'
    },

    outline: {
      label: '页面导航'
    },

    lastUpdated: {
      text: '最后更新于',
      formatOptions: {
        dateStyle: 'short',
        timeStyle: 'medium'
      }
    },

    langMenuLabel: '多语言',
    returnToTopLabel: '回到顶部',
    sidebarMenuLabel: '菜单',
    darkModeSwitchLabel: '主题',
    lightModeSwitchTitle: '切换到浅色模式',
    darkModeSwitchTitle: '切换到深色模式'
  }
})
