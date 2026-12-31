import { defineConfig, type DefaultTheme } from 'vitepress'

export const en = defineConfig({
  lang: 'en-US',
  title: "HINATA Manual",
  description: "General-purpose Multifunctional Arcade Game Card Reader",

  themeConfig: {
    nav: [
      {
        text: 'Products',
        items: [
          { text: 'HINATA Card Reader', link: '/en/usage' },
          { text: 'HINATA Go', link: '/en/go/' },
          { text: 'HINATA IO', link: '/en/io/' }
        ]
      },
      { text: 'Configure Games', link: '/en/game-setting/' },
      { text: 'Downloads', link: '/en/downloads' },
      { text: 'Notices', link: '/en/notice' },
      { text: 'What\'s New<span class="whats-new-dot" aria-hidden="true"></span>', link: '/en/whats-new' },
      {
        text: 'More',
        items: [
          { text: 'Purchase & Support', link: '/en/purchase_contact' },
          { text: 'Introduction Video', link: 'https://www.bilibili.com/video/BV1Gi421i7ej/' },
          { text: 'Video Manual', link: 'https://www.bilibili.com/video/BV1VQCUYyEGA/' },
          { text: 'QQ Group', link: 'https://qm.qq.com/q/uKIsTeNXyw' }
        ]
      }
    ],

    sidebar: [
      {
        text: 'Start',
        collapsed: false,
        items: [
          { text: 'Notices', link: '/en/notice' },
          { text: 'Download Center', link: '/en/downloads' },
          { text: 'What\'s New', link: '/en/whats-new' }
        ]
      },
      {
        text: 'Configure Games',
        collapsed: false,
        items: [
          { text: 'Choose a Method', link: '/en/game-setting/' },
          {
            text: 'SEGA',
            collapsed: false,
            items: [
              { text: 'sins + HINATA IO', link: '/en/io/sins' },
              { text: 'segatools + HINATA IO', link: '/en/io/segatools' },
              { text: 'Serial Mode', link: '/en/game-setting/sega/manual/serial/' },
              { text: 'Change the Game\'s Port Number', link: '/en/game-setting/sega/manual/serial/com_port' },
              { text: 'HINATA Client', link: '/en/game-setting/sega/hinata-client/' },
              { text: 'HINATA Client Advanced Settings', link: '/en/game-setting/sega/hinata-client/advanced' },
              { text: 'In-Game Card Reader Test', link: '/en/game-setting/sega/in_game_test' }
            ]
          },
          { text: 'KONAMI', link: '/en/game-setting/konami/' },
          { text: 'Bandai Namco', link: '/en/game-setting/bandai-namco/' }
        ]
      },
      {
        text: 'HINATA Card Reader',
        collapsed: false,
        items: [
          { text: 'Usage', link: '/en/usage' },
          { text: 'Settings & Firmware', link: '/en/configuration' },
          { text: 'Connect to Kanade DX', link: '/en/kdx' },
          { text: 'Purchase & Support', link: '/en/purchase_contact' }
        ]
      },
      {
        text: 'HINATA Go',
        collapsed: false,
        items: [
          { text: 'Get Started', link: '/en/go/' },
          { text: 'Read Card Information', link: '/en/go/features/read-card-info' },
          { text: 'Connect to a Game', link: '/en/go/features/game-connection' },
          { text: 'Card Management', link: '/en/go/features/cards' },
          { text: 'Write to Card', link: '/en/go/features/write-card' },
          { text: 'Emulate a Card', link: '/en/go/features/emulate-card' }
        ]
      },
      {
        text: 'HINATA IO',
        collapsed: false,
        items: [
          { text: 'Overview', link: '/en/io/' },
          { text: 'Wireless Swipe', link: '/en/io/remote' }
        ]
      },
      {
        text: 'Troubleshooting',
        collapsed: false,
        items: [
          { text: 'FAQ', link: '/en/game-setting/sega/qa' }
        ]
      },
      {
        text: 'Developers',
        link: '/en/integration/',
        collapsed: true,
        items: [
          { text: 'PN532 Passthrough', link: '/en/integration/pn532/' },
          { text: 'Rust Library', link: '/en/integration/rustlib/' },
          { text: 'HID Protocol', link: '/en/integration/hid-protocol/' }
        ]
      }
    ],

    docFooter: {
      prev: 'Previous page',
      next: 'Next page'
    },

    outline: {
      label: 'On this page'
    },

    lastUpdated: {
      text: 'Last updated',
      formatOptions: {
        dateStyle: 'short',
        timeStyle: 'medium'
      }
    },

    langMenuLabel: 'Languages',
    returnToTopLabel: 'Return to top',
    sidebarMenuLabel: 'Menu',
    darkModeSwitchLabel: 'Theme',
    lightModeSwitchTitle: 'Switch to light mode',
    darkModeSwitchTitle: 'Switch to dark mode'
  }
})
