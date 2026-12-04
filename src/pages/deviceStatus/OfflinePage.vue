<template>
  <div class="offline-page">
    <NavBar>设备离线解决办法</NavBar>
    <div class="offline-content">
      <p class="item-tips">请检查：</p>
      <p class="item-title">1.设备是否有电</p>
      <p class="item-details">检查设备是否上电，可尝试断电重启；</p>
      <p class="item-title">2.路由器是否工作正常</p>
      <p class="item-details">检查路由器网络是否通畅，可尝试重启路由器保证手机连接WiFi可正常访问网页；</p>
      <p class="item-title">3.路由器是否修改了名称或密码</p>
      <p class="item-details">
        路由器修改名称或密码，可尝试
        <span class="marked-text" @click="reconnect">重新连接</span>
        ；
      </p>
      <p class="item-title">4.设备是否与路由器距离过远、隔墙或有其他遮挡物</p>
      <p class="item-details">可能WiFi信号较弱，可以在安装环境加装WiFi中继模块加强信号。</p>
    </div>
    <div class="offline-bottom">
      <p>
        <span class="feedback-tips">以上检查完毕后，仍然没有解决问题。</span>
        <span class="marked-text" @click="feedback">反馈问题</span>
      </p>
      <div class="reconnect" @click="reconnect">重新连接</div>
    </div>
  </div>
</template>
<script setup>
import NavBar from '@/components/base/NavBar.vue';
import _global from '@/utils/global';
import { jumpToReconnect, openWebWith } from '@/utils/native/interface';

/**
 * 跳转意见反馈页
 * @returns {void}
 */
const feedback = () => {
  const { deviceId } = _global.data.deviceInfo;
  const baseUrl = 'https://public-wxtv.hismarttv.com/vodapptv/spa/feedback';
  const query = ['serverCode=9501', 'distributeId=2001', 'from=native', `deviceId=${deviceId}`, 'hideHeader=1'].join(
    '&',
  );
  const url = `${baseUrl}?${query}`;
  openWebWith({
    url,
  });
};
const reconnect = () => {
  const { categoryCode, detail } = _global.data.deviceInfo;
  jumpToReconnect({ serialNumber: detail.serialNumber, categoryCode });
};
</script>
<style lang="less" scoped>
.offline-page {
  width: 100%;
  height: 100%;
  background: #1a1a1a;
  color: #ffffff;

  /deep/ .nav-bar-container {
    width: 100%;
    background: #1a1a1a;
  }

  .offline-content {
    margin: 0 20px;

    .item-tips {
      margin-top: 18px;
      font-family: @PingFangSC-Medium;
      font-size: 16px;
      color: #ffffff;
      font-weight: 500;
    }

    .item-title {
      margin-top: 20px;
      font-family: @PingFangSC-Regular;
      font-size: 15px;
      color: #ffffff;
      font-weight: 400;
      line-height: 24px;
    }

    .item-details {
      margin-top: 6px;
      margin-left: 15px;
      font-family: @PingFangSC-Regular;
      font-size: 13px;
      color: rgba(255, 255, 255, 0.65);
      font-weight: 400;
      line-height: 19px;
    }
  }

  .offline-bottom {
    position: fixed;
    left: 20px;
    right: 20px;
    bottom: 24px;
    margin: 0;
    text-align: center;

    .reconnect {
      width: 100%;
      height: 50px;
      line-height: 50px;
      margin-top: 16px;
      background-image: linear-gradient(90deg, #f4d390 0%, #d5a460 100%);
      box-shadow: none;
      border-radius: 62px;
      font-family: @PingFangSC-Medium;
      font-size: 15px;
      color: #1a1a1a;
      letter-spacing: 0;
      font-weight: 500;
    }

    .feedback-tips {
      font-family: @PingFangSC-Regular;
      font-size: 13px;
      color: rgba(255, 255, 255, 0.65);
      letter-spacing: 0;
      line-height: 20px;
      font-weight: 400;
    }
  }

  .marked-text {
    font-family: @PingFangSC-Regular;
    font-size: 13px;
    color: #4a90e2;
    font-weight: 400;
  }
}
</style>
