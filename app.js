// app.js
App({
  globalData: {
    newsList: []
  },
  
  onLaunch() {
    // 检查是否有新资讯
    this.checkForNews();
  },
  
  checkForNews() {
    const lastUpdate = wx.getStorageSync('lastUpdate');
    const today = new Date().toDateString();
    
    if (lastUpdate !== today) {
      // 获取新资讯
      this.fetchNews();
    }
  },
  
  fetchNews() {
    const that = this;
    wx.request({
      url: 'http://localhost:3000/api/news',
      method: 'GET',
      success: (res) => {
        if (res.data.success) {
          that.globalData.newsList = res.data.data;
          wx.setStorageSync('news', res.data.data);
          wx.setStorageSync('lastUpdate', new Date().toDateString());
        }
      }
    });
  }
});
