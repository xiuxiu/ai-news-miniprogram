// newsDetail.js
Page({
  data: {
    news: {}
  },

  onLoad(options) {
    // 从全局数据或参数获取新闻详情
    const app = getApp();
    if (options.index !== undefined) {
      const newsList = app.globalData.newsList || [];
      this.setData({
        news: newsList[options.index] || {}
      });
    }
  },

  // 打开原文链接
  openLink() {
    const url = this.data.news.link;
    if (url) {
      wx.navigateTo({
        url: `/pages/webview/webview?url=${encodeURIComponent(url)}`
      });
    }
  },

  // 分享给朋友
  onShareAppMessage() {
    return {
      title: this.data.news.title || 'AI 资讯',
      path: '/pages/newsDetail/newsDetail'
    };
  }
});
