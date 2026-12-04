'use strict';
(self['webpackChunkcentralAC_hitachi'] = self['webpackChunkcentralAC_hitachi'] || []).push([
  [3],
  {
    65003: function (t, e, a) {
      a.r(e),
        a.d(e, {
          default: function () {
            return f;
          },
        });
      var i = function () {
          var t = this,
            e = t._self._c,
            a = t._self._setupProxy;
          return e(
            'div',
            { staticClass: 'offline-page' },
            [
              e(a.NavBar, [t._v('设备离线解决办法')]),
              e('div', { staticClass: 'offline-content' }, [
                e('p', { staticClass: 'item-tips' }, [t._v('请检查：')]),
                e('p', { staticClass: 'item-title' }, [t._v('1.设备是否有电')]),
                e('p', { staticClass: 'item-details' }, [t._v('检查设备是否上电，可尝试断电重启；')]),
                e('p', { staticClass: 'item-title' }, [t._v('2.路由器是否工作正常')]),
                e('p', { staticClass: 'item-details' }, [
                  t._v('检查路由器网络是否通畅，可尝试重启路由器保证手机连接WiFi可正常访问网页；'),
                ]),
                e('p', { staticClass: 'item-title' }, [t._v('3.路由器是否修改了名称或密码')]),
                e('p', { staticClass: 'item-details' }, [
                  t._v(' 路由器修改名称或密码，可尝试 '),
                  e('span', { staticClass: 'marked-text', on: { click: a.reconnect } }, [t._v('重新连接')]),
                  t._v(' ； '),
                ]),
                e('p', { staticClass: 'item-title' }, [t._v('4.设备是否与路由器距离过远、隔墙或有其他遮挡物')]),
                e('p', { staticClass: 'item-details' }, [
                  t._v('可能WiFi信号较弱，可以在安装环境加装WiFi中继模块加强信号。'),
                ]),
              ]),
              e('div', { staticClass: 'offline-bottom' }, [
                e('p', [
                  e('span', { staticClass: 'feedback-tips' }, [t._v('以上检查完毕后，仍然没有解决问题。')]),
                  e('span', { staticClass: 'marked-text', on: { click: a.feedback } }, [t._v('反馈问题')]),
                ]),
                e('div', { staticClass: 'reconnect', on: { click: a.reconnect } }, [t._v('重新连接')]),
              ]),
            ],
            1,
          );
        },
        s = [],
        c = (a(28706), a(48598), a(62412)),
        n = a(866),
        l = a(87026),
        r = {
          __name: 'OfflinePage',
          setup: function (t) {
            var e = function () {
                var t = n.Ay.data.deviceInfo.deviceId,
                  e = 'https://public-wxtv.hismarttv.com/vodapptv/spa/feedback',
                  a = [
                    'serverCode=9501',
                    'distributeId=2001',
                    'from=native',
                    'deviceId='.concat(t),
                    'hideHeader=1',
                  ].join('&'),
                  i = ''.concat(e, '?').concat(a);
                (0, l.Ru)({ url: i });
              },
              a = function () {
                var t = n.Ay.data.deviceInfo,
                  e = t.categoryCode,
                  a = t.detail;
                (0, l.PV)({ serialNumber: a.serialNumber, categoryCode: e });
              };
            return { __sfc: !0, feedback: e, reconnect: a, NavBar: c.A };
          },
        },
        v = r,
        o = a(81656),
        d = (0, o.A)(v, i, s, !1, null, '0344a82d', null),
        f = d.exports;
    },
  },
]);
