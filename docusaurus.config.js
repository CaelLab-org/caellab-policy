// @ts-check
import {themes as prismThemes} from 'prism-react-renderer';

/** @type {import('@docusaurus/types').Config} */
const config = {
  title: 'CaelLabPolicy > 虚舟实验室',
  tagline: 'CaelLabPolicy',
  favicon: 'https://www.caellab.com/favicon.ico',

  future: {
    v4: true,
  },

  url: 'https://policy.caellab.org',
  baseUrl: '/',
  projectName: 'policy',

  onBrokenLinks: 'warn',   // 改为 warn，不阻止构建

  i18n: {
    defaultLocale: 'zh-Hans',
    locales: ['zh-Hans'],
  },

  presets: [
    [
      'classic',
      /** @type {import('@docusaurus/preset-classic').Options} */
      ({
        docs: false,
        blog: false,
        theme: {
          customCss: './src/css/custom.css',
        },
      }),
    ],
  ],

  plugins: [
    // 通用政策文档实例
    [
      '@docusaurus/plugin-content-docs',
      {
        id: 'public-policy',
        path: 'public-policy',
        routeBasePath: 'public-policy',
        sidebarPath: require.resolve('./public-policy/sidebars.js'),
        remarkPlugins: [
          require('./src/remark/fix-external-links.js'),
        ],
      },
    ],
    // 官网文档实例
    [
      '@docusaurus/plugin-content-docs',
      {
        id: 'www',
        path: 'www',
        routeBasePath: 'www',
        sidebarPath: require.resolve('./www/sidebars.js'),
        remarkPlugins: [
          require('./src/remark/fix-external-links.js'),
        ],
      },
    ],
    // 论坛文档实例
    [
      '@docusaurus/plugin-content-docs',
      {
        id: 'forum',
        path: 'forum',
        routeBasePath: 'forum',
        sidebarPath: require.resolve('./forum/sidebars.js'),
        remarkPlugins: [
          require('./src/remark/fix-external-links.js'),
        ],
      },
    ],
    // CaelLabID 文档实例
    [
      '@docusaurus/plugin-content-docs',
      {
        id: 'id',
        path: 'id',
        routeBasePath: 'id',
        sidebarPath: require.resolve('./id/sidebars.js'),
        remarkPlugins: [
          require('./src/remark/fix-external-links.js'),
        ],
      },
    ],
    [
      '@docusaurus/plugin-content-docs',
      {
        id: 'trust',
        path: 'trust',
        routeBasePath: 'trust',
        sidebarPath: require.resolve('./trust/sidebars.js'),
        remarkPlugins: [
          require('./src/remark/fix-external-links.js'),
        ],
      },
    ],
    // CaelLab Space 文档实例
    [
      '@docusaurus/plugin-content-docs',
      {
        id: 'space',
        path: 'space',
        routeBasePath: 'space',
        sidebarPath: require.resolve('./space/sidebars.js'),
        remarkPlugins: [
          require('./src/remark/fix-external-links.js'),
        ],
      },
    ],
    // StarRaft 文档实例
    [
      '@docusaurus/plugin-content-docs',
      {
        id: 'starraft',
        path: 'starraft',
        routeBasePath: 'starraft',
        sidebarPath: require.resolve('./starraft/sidebars.js'),
        remarkPlugins: [
          require('./src/remark/fix-external-links.js'),
        ],
      },
    ],
    // Legacy path redirects
    [
      '@docusaurus/plugin-client-redirects',
      {
        redirects: [
          { from: '/public-policy/intro', to: '/public-policy/human-rights' },
          { from: '/public-policy', to: '/public-policy/human-rights' },
          { from: '/www', to: '/www/third-party-sharing' },
          { from: '/forum', to: '/forum/terms' },
          { from: '/id', to: '/id/terms' },
          { from: '/space', to: '/space/content-policy' },
          { from: '/starraft', to: '/starraft/generation-policy/' },
          // 各站隐私政策已并入通用隐私权政策
          { from: '/www/privacy', to: '/public-policy/privacy-rights' },
          { from: '/forum/privacy', to: '/public-policy/privacy-rights' },
          { from: '/id/privacy', to: '/public-policy/privacy-rights' },
        ],
      },
    ],
  ],

  themeConfig:
    /** @type {import('@docusaurus/preset-classic').ThemeConfig} */
    ({
      image: 'https://www.caellab.com/static/image/icon/logo.png',
      colorMode: {
        respectPrefersColorScheme: true,
      },
      externalLinks: {
        rel: ['noopener'],
      },
      navbar: {
        title: 'Caellab Policy',
        logo: {
          alt: 'Caellab Policy Logo',
          src: 'https://www.caellab.com/static/image/icon/logo.png',
          href: '/',
        },
        items: [
          {
            type: 'docSidebar',
            sidebarId: 'publicPolicySidebar',
            docsPluginId: 'public-policy',
            position: 'left',
            label: '通用政策',
          },
          {
            type: 'docSidebar',
            sidebarId: 'wwwSidebar',
            docsPluginId: 'www',
            position: 'left',
            label: '官网',
          },
          {
            type: 'docSidebar',
            sidebarId: 'forumSidebar',
            docsPluginId: 'forum',
            position: 'left',
            label: 'XMUER',
          },
          {
            type: 'docSidebar',
            sidebarId: 'idSidebar',
            docsPluginId: 'id',
            position: 'left',
            label: 'CaelLabID',
          },
          {
            type: 'docSidebar',
            sidebarId: 'spaceSidebar',
            docsPluginId: 'space',
            position: 'left',
            label: 'Space',
          },
          {
            type: 'docSidebar',
            sidebarId: 'starraftSidebar',
            docsPluginId: 'starraft',
            position: 'left',
            label: 'StarRaft',
          },
          {
            type: 'docSidebar',
            sidebarId: 'trustSidebar',
            docsPluginId: 'trust',
            position: 'left',
            label: '信任',
          },
        ],
      },
      footer: {
        style: 'dark',
        copyright: `Copyright © ${new Date().getFullYear()} 虚舟实验室 (CaelLab).`,
        //please read src/theme/Footer/index.js
      },
      prism: {
        theme: prismThemes.github,
        darkTheme: prismThemes.dracula,
      },
    }),
};

export default config;