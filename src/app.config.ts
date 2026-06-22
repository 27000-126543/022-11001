export default defineAppConfig({
  pages: [
    'pages/morning/index',
    'pages/script/index',
    'pages/rank/index',
    'pages/guide/index',
    'pages/mine/index',
    'pages/theme-detail/index',
    'pages/script-practice/index',
    'pages/qa-detail/index',
  ],
  window: {
    backgroundTextStyle: 'light',
    navigationBarBackgroundColor: '#7C5CFC',
    navigationBarTitleText: '晨会话术',
    navigationBarTextStyle: 'white'
  },
  tabBar: {
    color: '#86909C',
    selectedColor: '#7C5CFC',
    backgroundColor: '#ffffff',
    borderStyle: 'white',
    list: [
      {
        pagePath: 'pages/morning/index',
        text: '晨会'
      },
      {
        pagePath: 'pages/script/index',
        text: '话术'
      },
      {
        pagePath: 'pages/rank/index',
        text: 'PK榜'
      },
      {
        pagePath: 'pages/guide/index',
        text: '知识'
      },
      {
        pagePath: 'pages/mine/index',
        text: '我的'
      }
    ]
  }
})
