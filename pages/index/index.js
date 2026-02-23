// index.js
const app = getApp();

Page({
  data: {
    date: '',
    summary: '',
    news: []
  },

  onLoad() {
    this.setData({
      date: this.formatDate(new Date())
    });
    this.loadNews();
  },

  formatDate(date) {
    const weeks = ['星期日', '星期一', '星期二', '星期三', '星期四', '星期五', '星期六'];
    return `${date.getFullYear()}年${date.getMonth() + 1}月${date.getDate()}日 ${weeks[date.getDay()]}`;
  },

  loadNews() {
    const app = getApp();
    const news = wx.getStorageSync('news');
    if (news && news.length > 0) {
      app.globalData.newsList = news;
      this.setData({
        news: news,
        summary: news[0]?.summary || ''
      });
    } else {
      this.refreshNews();
    }
  },

  refreshNews() {
    const app = getApp();
    wx.showLoading({ title: '加载中...' });
    
    return wx.request({
      url: 'http://localhost:3000/api/news',
      method: 'GET',
      success: (res) => {
        wx.hideLoading();
        if (res.data.success) {
          app.globalData.newsList = res.data.data;
          this.setData({
            news: res.data.data,
            summary: res.data.data[0]?.summary || ''
          });
          wx.setStorageSync('news', res.data.data);
          wx.setStorageSync('lastUpdate', new Date().toDateString());
        }
      },
      fail: () => {
        wx.hideLoading();
        wx.showToast({
          title: '加载失败',
          icon: 'none'
        });
      }
    });
  },

  goToDetail(e) {
    const index = e.currentTarget.dataset.index;
    wx.navigateTo({
      url: `/pages/newsDetail/newsDetail?index=${index}`
    });
  },

  onPullDownRefresh() {
    this.refreshNews().then(() => {
      wx.stopPullDownRefresh();
    });
  }
});
