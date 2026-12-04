'use strict';
(self['webpackChunkcentralAC_hitachi'] = self['webpackChunkcentralAC_hitachi'] || []).push([
  [432],
  {
    44504: function (e, t, o) {
      e.exports = o.p + 'img/arrow.9cf99d12.png';
    },
    75432: function (e, t, o) {
      o.r(t),
        o.d(t, {
          default: function () {
            return Le;
          },
        });
      var i,
        n,
        r,
        a,
        l,
        s,
        d = function () {
          var e,
            t = this,
            o = t._self._c,
            i = t._self._setupProxy;
          return o(
            'div',
            { staticClass: 'flex-1' },
            [
              o(
                'div',
                { staticClass: 'top-contnet' },
                [
                  o(i.NavBar, [t._v('设置')]),
                  o('div', { staticClass: 'warp-content' }, [
                    o(
                      'div',
                      { staticClass: 'warp-top' },
                      t._l(i.state.textList, function (e, n) {
                        return o(
                          'div',
                          { key: n, staticClass: 'base-text-warp' },
                          [
                            o(
                              i.BaseTextShow,
                              {
                                class: i.getClass(e),
                                attrs: { textInfo: e, index: n },
                                on: { goToPage: i.jumpToPage },
                              },
                              [
                                o('div', { staticClass: 'first-show-left', attrs: { slot: 'left' }, slot: 'left' }, [
                                  o('div', { staticClass: 'icon-container' }, [
                                    o('img', {
                                      class: i.isCabinet ? 'setting-icon-isCabinet' : 'setting-icon',
                                      attrs: { src: e.icon },
                                    }),
                                  ]),
                                  o('div', { staticClass: 'first-show-right' }, [
                                    o('div', { staticClass: 'custom-title-f1' }, [t._v(t._s(e.title))]),
                                    o('div', { staticClass: 'custom-title-f2' }, [t._v(t._s(e.subTitle))]),
                                  ]),
                                ]),
                              ],
                            ),
                          ],
                          1,
                        );
                      }),
                      0,
                    ),
                    o(
                      'div',
                      { staticClass: 'setting-list' },
                      [
                        i.isLineController
                          ? o(i.JHKBaseCard, {
                              attrs: { baseCardInfo: i.lineControllerInfo, multiple: '' },
                              on: { 'click-item': i.jumpToPage },
                            })
                          : t._e(),
                        i.isAirBoxDevice
                          ? t._e()
                          : o(i.JHKBaseCard, {
                              attrs: { baseCardInfo: i.airCleanInfo, multiple: '' },
                              on: { 'click-item': i.jumpToPage },
                            }),
                        o(i.SettingMiddle),
                        o(
                          'div',
                          { staticClass: 'warp-bottom' },
                          [
                            null !== (e = i.store.state) && void 0 !== e && e.pdfInstructionCode
                              ? o(i.JHKBaseCard, {
                                  attrs: { baseCardInfo: i.intoductionData, multiple: '' },
                                  on: { 'click-item': i.jumpToPage },
                                })
                              : t._e(),
                            t._l(i.state.settingBottom, function (e, t) {
                              return [
                                'shortcut' === e.urlName
                                  ? o(i.ShortcutCard, {
                                      key: t,
                                      attrs: { shortcutInfo: i.shortcutInfo, multiple: '' },
                                      on: { 'click-log': i.clickLog },
                                    })
                                  : o(i.JHKBaseCard, {
                                      key: t + 'key',
                                      class: e.className,
                                      attrs: { baseCardInfo: i.getBaseInfo(e), index: t, multiple: '' },
                                      on: { 'click-item': i.jumpToPage },
                                    }),
                              ];
                            }),
                          ],
                          2,
                        ),
                      ],
                      1,
                    ),
                  ]),
                ],
                1,
              ),
              i.isShow
                ? o(
                    'div',
                    { staticClass: 'setting-button' },
                    [
                      o(
                        'van-button',
                        {
                          attrs: { round: '', plain: '', type: 'primary', size: 'large', color: '#FE2C55' },
                          on: { click: i.deleteDevices },
                        },
                        [t._v('删除设备')],
                      ),
                    ],
                    1,
                  )
                : t._e(),
              o(i.TemperatureControlModePopup, {
                attrs: {
                  showPopUp: i.state.showPopUp,
                  title: '场景设置',
                  temperatureControlMode: i.temperatureControlMode,
                },
                on: {
                  onCancel: function (e) {
                    i.state.showPopUp = !1;
                  },
                },
              }),
            ],
            1,
          );
        },
        u = [],
        c = o(7180),
        v = o(9217),
        f = o(24634),
        m = (o(2008), o(48598), o(44114), o(18111), o(22489), o(79432), o(26099), o(4426)),
        p = o(60619),
        C = o(62412),
        I = function () {
          var e,
            t,
            o,
            i = this,
            n = i._self._c,
            r = i._self._setupProxy;
          return null !== (e = i.textInfo) && void 0 !== e && e.isHide
            ? i._e()
            : n(
                'div',
                {
                  class: null !== (t = i.textInfo) && void 0 !== t && t.innerHeight ? 'base-text-down' : 'base-text',
                  style: { 'flex-direction': i.textInfo.filterScreen ? 'column' : 'initial' },
                  on: {
                    click: function (e) {
                      return r.goToPage(i.textInfo);
                    },
                  },
                },
                [
                  n('div', { staticClass: 'text-top' }, [
                    i.textInfo.icon
                      ? n('div', [i._t('left')], 2)
                      : n('div', [n('div', { staticClass: 'title' }, [i._v(i._s(i.textInfo.title))]), i._t('desc')], 2),
                    n('div', { staticClass: 'base-text-right' }, [
                      n('div', { staticClass: 'right-half' }, [i._t('right')], 2),
                      null !== (o = i.textInfo) && void 0 !== o && o.isShowArrow
                        ? n('img', { staticClass: 'arrow-img', attrs: { src: r.rightArrowImg } })
                        : n(
                            'div',
                            [
                              void 0 !== i.textInfo.info
                                ? n('div', { staticClass: 'infos' }, [i._v(' ' + i._s(i.textInfo.info) + ' ')])
                                : i._t('show-status'),
                            ],
                            2,
                          ),
                    ]),
                  ]),
                  n('div', { staticClass: 'bottom' }, [i._t('bottom')], 2),
                ],
              );
        },
        g = [],
        h = (o(2892), o(44504)),
        A = {
          __name: 'BaseTextShow',
          props: { textInfo: Object, index: { type: Number, default: 0 } },
          emits: ['goToPage'],
          setup: function (e, t) {
            var o = t.emit,
              i = function (e) {
                o('goToPage', e);
              };
            return { __sfc: !0, emit: o, goToPage: i, rightArrowImg: h };
          },
        },
        _ = A,
        y = o(81656),
        w = (0, y.A)(_, I, g, !1, null, '1e6f95ea', null),
        T = w.exports,
        S = function () {
          var e = this,
            t = e._self._c;
          e._self._setupProxy;
          return t('div', { staticClass: 'setting-middle' }, [e._t('default')], 2);
        },
        E = [],
        b = {
          __name: 'SettingMiddle',
          props: {},
          setup: function (e) {
            return { __sfc: !0 };
          },
        },
        N = b,
        P = (0, y.A)(N, S, E, !1, null, '5967cc8a', null),
        x = P.exports,
        R = o(7822),
        k = (o(88431), o(50113), o(15086), o(81148), o(20116), o(866)),
        O = o(475),
        B = o(9548),
        H = o(58695),
        M = o(75918),
        D = 'storage_clean_version',
        U = window.APP_CONFIG.VUE_APP_STATIC_FILE_PATH,
        L =
          null === (i = k.Ay.data) || void 0 === i || null === (i = i.query) || void 0 === i ? void 0 : i.categoryCode,
        W = null === (n = k.Ay.data) || void 0 === n || null === (n = n.query) || void 0 === n ? void 0 : n.productCode,
        V = null !== (r = k.Ay.data.deviceInfo.detail) && void 0 !== r ? r : {},
        J = V.nickname,
        F = V.room,
        j =
          null === k.Ay ||
          void 0 === k.Ay ||
          null === (a = k.Ay.data) ||
          void 0 === a ||
          null === (a = a.deviceInfo) ||
          void 0 === a ||
          null === (a = a.detail) ||
          void 0 === a ||
          null === (a = a.product) ||
          void 0 === a
            ? void 0
            : a.smallIcon,
        K = U + '/airconditioner/setting_icon.png',
        G = (0, O.EW)(function () {
          var e;
          return null === (e = M.A.state) || void 0 === e || null === (e = e.homeDetail) || void 0 === e
            ? void 0
            : e.name;
        }),
        q = {
          devName: J,
          devFamily: G.value,
          devRoom: F && F.name,
          icon: j || K,
          versions: window.APP_CONFIG.VUE_APP_VERSION,
        },
        Y = q.devName,
        $ = q.devFamily,
        z = q.devRoom,
        Q = q.icon,
        X = q.versions,
        Z = $ + (z ? ' | ' + z : ''),
        ee = (null === (l = k.Ay.data.deviceFunctionView) || void 0 === l ? void 0 : l.functions) || [],
        te = null === (s = k.Ay.data.deviceInfo.detail) || void 0 === s ? void 0 : s.comModuleId,
        oe = [B.Hs.PILOTLIGHTBRIGHTNESS, B.Hs.TOUCHSOUNDSWITCH],
        ie = [B.Hs.PILOTLIGHTBRIGHTNESS_STEPLESS, B.Hs.TOUCHSOUNDSWITCH],
        ne = function () {
          var e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [];
          return e.every(function (e) {
            return ee.find(function (t) {
              return t.code === e;
            });
          });
        },
        re = (0, O.EW)(function () {
          return ne(oe) || ne(ie);
        }),
        ae = (0, O.EW)(function () {
          return M.A.getters.isVirtualDevice;
        }),
        le = !M.A.state.canShortAddShortcut || ae.value,
        se = [
          { categoryCode: H.d7.centralAC_hitachi, productCode: '' },
          { categoryCode: H.d7.wifi_line_controller, productCode: '' },
          { categoryCode: H.d7.freshairsystem_central, productCode: B.fr.HITACHIDCFS },
        ],
        de = se.some(function (e) {
          return '' === e.productCode ? e.categoryCode === L : e.categoryCode === L && e.productCode === W;
        }),
        ue = {
          settingMenu: [
            {
              title: Y,
              subTitle: Z,
              isShowArrow: !ae.value,
              isHide: !1,
              icon: Q,
              innerHeight: '100px',
              urlName: 'JumpToNative',
            },
          ],
          lineController: [
            {
              title: '控制器设置',
              isHide: !re.value,
              isShowArrow: !0,
              isRadiusAll: !0,
              urlName: 'lineController',
              showRightArrow: !0,
            },
          ],
          settingBottom: [
            { title: '所属设备IMEI码', isHide: de, isShowArrow: !1, info: te, isRadiusBottom: !0 },
            { title: '添加快捷方式', isHide: le, urlName: 'shortcut' },
            { title: '智控页版本号', isHide: !1, isShowArrow: !1, info: X, isRadiusBottom: !0, className: D },
          ],
          status: [
            U + '/airconditioner/completed_normal.png',
            U + '/airconditioner/warn_tip.png',
            U + '/airconditioner/examing_fresh.png',
          ],
        },
        ce = ue,
        ve = o(87026),
        fe = o(52875),
        me = o(91866),
        pe = o(61631),
        Ce = o(44074);
      function Ie(e) {
        return ge.apply(this, arguments);
      }
      function ge() {
        return (
          (ge = (0, f.A)(
            (0, v.A)().m(function e(t) {
              var o, i, n;
              return (0, v.A)().w(function (e) {
                while (1)
                  switch (e.n) {
                    case 0:
                      return (
                        (o = t.customerId),
                        (i = t.partnerId),
                        (n = t.deviceId),
                        e.a(
                          2,
                          Ce.Ay.webBaseApi.request({
                            url: window.APP_CONFIG.VUE_APP_API_WG_DOMAIN + '/4.0/iot/devices/unbind',
                            method: Ce.Ay.webBaseApi.RequestMethod.POST,
                            requestSignType: Ce.Ay.webBaseApi.RequestSignType.GW,
                            data: (0, c.A)(
                              (0, c.A)({}, (0, k.cF)()),
                              {},
                              { payload: { sourceType: 20, customerId: o, devices: [{ partnerId: i, deviceId: n }] } },
                            ),
                          }),
                        )
                      );
                  }
              }, e);
            }),
          )),
          ge.apply(this, arguments)
        );
      }
      var he = function () {
          var e = this,
            t = e._self._c,
            o = e._self._setupProxy;
          return t(o.JHKBaseCard, {
            attrs: { baseCardInfo: e.baseCardInfo, multiple: e.multiple },
            on: { 'click-item': o.onClick },
          });
        },
        Ae = [],
        _e = (o(13579), o(49220)),
        ye = {
          __name: 'ShortcutCard',
          props: {
            shortcutInfo: {
              type: Object,
              default: function () {
                return {
                  deviceName: '',
                  deviceId: '',
                  deviceImageUrl: '',
                  customerId: '',
                  serialNumber: '',
                  productCode: '',
                  categoryCode: '',
                };
              },
            },
            baseCardInfo: {
              type: Object,
              default: function () {
                return { title: '添加桌面快捷方式', showRightArrow: !0 };
              },
            },
            multiple: { type: Boolean, default: !1 },
          },
          emits: ['click-log'],
          setup: function (e, t) {
            var o = t.emit,
              i = e,
              n = {
                deviceName: '',
                deviceId: '',
                deviceImageUrl: '',
                customerId: '',
                productCode: '',
                categoryCode: '',
              },
              r = (function () {
                var e = (0, f.A)(
                  (0, v.A)().m(function e() {
                    var t, r;
                    return (0, v.A)().w(
                      function (e) {
                        while (1)
                          switch ((e.p = e.n)) {
                            case 0:
                              if (
                                ((e.p = 0),
                                o('click-log'),
                                (t = Object.keys(n).some(function (e) {
                                  var t;
                                  return !(null !== (t = i.shortcutInfo) && void 0 !== t && t[e]);
                                })),
                                !t)
                              ) {
                                e.n = 1;
                                break;
                              }
                              return _e.error('字段缺少'), e.a(2);
                            case 1:
                              _e.log(i.shortcutInfo, '==props.shortcutInfo'), (0, ve.S5)(i.shortcutInfo), (e.n = 3);
                              break;
                            case 2:
                              (e.p = 2), (r = e.v), _e.log('接口失败', r);
                            case 3:
                              return e.a(2);
                          }
                      },
                      e,
                      null,
                      [[0, 2]],
                    );
                  }),
                );
                return function () {
                  return e.apply(this, arguments);
                };
              })();
            return { __sfc: !0, INFO_DEFAULT: n, props: i, emit: o, onClick: r, JHKBaseCard: m.NV };
          },
        },
        we = ye,
        Te = (0, y.A)(we, he, Ae, !1, null, null, null),
        Se = Te.exports,
        Ee = o(11548),
        be = function () {
          var e = this,
            t = e._self._c,
            i = e._self._setupProxy;
          return t(
            'div',
            { staticClass: 'temperature-control-mode-popup' },
            [
              t(i.JHKPopup, {
                attrs: {
                  showPopUp: e.showPopUp,
                  title: e.title,
                  message: e.message,
                  getContainer: '.temperature-control-mode-popup',
                },
                on: { onCancel: i.onCancel, onConfirm: i.onConfirm },
                scopedSlots: e._u([
                  {
                    key: 'middle-content',
                    fn: function () {
                      return [
                        t(
                          'div',
                          e._l(i.options, function (n) {
                            return t(i.JHKBaseCard, {
                              key: n.value,
                              class: {
                                'disabled-selected-item':
                                  !i.isUnderfloorHeating &&
                                  +n.value === +i.TEMPERATURECONTROLMODE_TYPE.roomTemperatureControl,
                              },
                              attrs: { baseCardInfo: n, multiple: '' },
                              on: { 'click-item': i.onSelect },
                              scopedSlots: e._u(
                                [
                                  {
                                    key: 'right',
                                    fn: function () {
                                      return [
                                        t('div', { staticClass: 'selected-img' }, [
                                          t('img', {
                                            directives: [
                                              {
                                                name: 'show',
                                                rawName: 'v-show',
                                                value: +n.value === +i.selectedValue,
                                                expression: '+item.value === +selectedValue',
                                              },
                                            ],
                                            attrs: { src: o(19439), alt: '' },
                                          }),
                                        ]),
                                      ];
                                    },
                                    proxy: !0,
                                  },
                                  {
                                    key: 'bottom',
                                    fn: function () {
                                      return [
                                        t('div', { staticClass: 'bottom-desc' }, [
                                          e._v(' ' + e._s(n.bottomDesc) + ' '),
                                          null !== n && void 0 !== n && n.keynoteText
                                            ? t(
                                                'span',
                                                { class: { 'keynote-text': !e.isDisabledRoomTemperatureControl } },
                                                [e._v(' ' + e._s(n.keynoteText) + ' ')],
                                              )
                                            : e._e(),
                                        ]),
                                      ];
                                    },
                                    proxy: !0,
                                  },
                                ],
                                null,
                                !0,
                              ),
                            });
                          }),
                          1,
                        ),
                      ];
                    },
                    proxy: !0,
                  },
                ]),
              }),
            ],
            1,
          );
        },
        Ne = [],
        Pe = (o(74423), o(62062), o(61701), o(21699), o(80548)),
        xe = {
          __name: 'TemperatureControlModePopup',
          props: {
            showPopUp: { type: Boolean, default: !1 },
            title: { type: String, default: '场景模式' },
            message: { type: String, default: '' },
            isDisabledRoomTemperatureControl: { type: Boolean, default: !1 },
            temperatureControlMode: { type: String, default: '1' },
          },
          emits: ['onCancel', 'onConfirm'],
          setup: function (e, t) {
            var o = t.emit,
              i = e,
              n = (0, R.Pj)(),
              r = (0, pe.I5)(B.Sh.TEMPERATURECONTROLMODE, B.Hs.TEMPERATURECONTROLMODE),
              a = r.changeStatusThro,
              l = r.options,
              s = (0, O.EW)(function () {
                var e,
                  t =
                    (null === l || void 0 === l || null === (e = l.value) || void 0 === e
                      ? void 0
                      : e.map(function (e) {
                          return +e.value;
                        })) || [];
                return null === Pe.Jo || void 0 === Pe.Jo
                  ? void 0
                  : Pe.Jo.filter(function (e) {
                      return t.includes(+(null === e || void 0 === e ? void 0 : e.value));
                    });
              }),
              d = (0, O.EW)(function () {
                var e;
                return (
                  !i.isDisabledRoomTemperatureControl &&
                  3 ===
                    +(null === (e = n.state) || void 0 === e || null === (e = e.deviceStatus) || void 0 === e
                      ? void 0
                      : e.workMode)
                );
              }),
              u = (0, O.KR)('1');
            (0, O.wB)(
              function () {
                return i.showPopUp;
              },
              function (e) {
                e && +i.temperatureControlMode && (u.value = i.temperatureControlMode);
              },
            );
            var c = function (e) {
                +e.value !== +Pe.wE.roomTemperatureControl || d.value
                  ? (u.value = e.value)
                  : (0, m.d1)({ brandTheme: 'york', message: '室温控制仅支持地暖模式下使用' });
              },
              v = function () {
                o('onCancel');
              },
              f = function () {
                o('onConfirm', u.value), a && a(u.value), v();
              };
            return (
              (0, O.wB)(
                function () {
                  return n.getters.onlineStatus;
                },
                function (e) {
                  e || v();
                },
                { immediate: !0 },
              ),
              {
                __sfc: !0,
                props: i,
                store: n,
                changeStatusThro: a,
                tempModeOptions: l,
                options: s,
                isUnderfloorHeating: d,
                selectedValue: u,
                onSelect: c,
                emit: o,
                onCancel: v,
                onConfirm: f,
                JHKPopup: m.wQ,
                JHKBaseCard: m.NV,
                TEMPERATURECONTROLMODE_TYPE: Pe.wE,
              }
            );
          },
        },
        Re = xe,
        ke = (0, y.A)(Re, be, Ne, !1, null, 'b3fb9bc6', null),
        Oe = ke.exports,
        Be = o(72407),
        He = o(49220),
        Me = {
          __name: 'SettingUp',
          setup: function (e) {
            var t,
              o,
              i,
              n,
              r,
              a,
              l,
              s = { temperatureControlMode: 'TemperatureControlModeSetting' },
              d =
                null === (t = k.Ay.data) || void 0 === t || null === (t = t.query) || void 0 === t
                  ? void 0
                  : t.deviceId,
              u =
                null === (o = k.Ay.data) || void 0 === o || null === (o = o.accountInfo) || void 0 === o
                  ? void 0
                  : o.customerId,
              I =
                null === (i = k.Ay.data) ||
                void 0 === i ||
                null === (i = i.deviceInfo) ||
                void 0 === i ||
                null === (i = i.detail) ||
                void 0 === i
                  ? void 0
                  : i.ownerId,
              g = null === (n = k.Ay.data.deviceInfo) || void 0 === n ? void 0 : n.partnerId,
              h =
                null === (r = k.Ay.data) || void 0 === r || null === (r = r.currentHome) || void 0 === r
                  ? void 0
                  : r.homeName,
              A = k.Ay.data.deviceInfo.detail.categoryCode,
              _ =
                null === (a = k.Ay.data) ||
                void 0 === a ||
                null === (a = a.deviceInfo) ||
                void 0 === a ||
                null === (a = a.detail) ||
                void 0 === a
                  ? void 0
                  : a.meshRole,
              y = (0, O.EW)(function () {
                var e;
                return null === (e = b.state.currentHome) || void 0 === e ? void 0 : e.role;
              }),
              w = ce.settingMenu,
              S =
                null === (l = ce.settingBottom) || void 0 === l
                  ? void 0
                  : l.filter(function (e) {
                      return !e.isHide;
                    }),
              E = (0, R.rd)(),
              b = (0, R.Pj)(),
              N = (0, O.EW)(function () {
                var e,
                  t,
                  o,
                  i =
                    (null === k.Ay || void 0 === k.Ay || null === (e = k.Ay.data) || void 0 === e
                      ? void 0
                      : e.deviceInfo) || {},
                  n = i.categoryCode,
                  r = i.detail,
                  a = i.deviceId,
                  l = i.productCode,
                  s = null !== r && void 0 !== r ? r : {},
                  d = s.nickname,
                  c = s.serialNumber,
                  v = null === r || void 0 === r || null === (t = r.product) || void 0 === t ? void 0 : t.smallIcon,
                  f =
                    null === (o = k.Ay.data) ||
                    void 0 === o ||
                    null === (o = o.deviceInfo) ||
                    void 0 === o ||
                    null === (o = o.detail) ||
                    void 0 === o
                      ? void 0
                      : o.comModuleId,
                  m = b.state.centerDeviceInfo || {},
                  p = m.categoryCode,
                  C = m.product;
                return {
                  deviceName: d,
                  deviceId: a,
                  deviceImageUrl: v,
                  customerId: u,
                  serialNumber: p ? '' : c,
                  productCode: (null === C || void 0 === C ? void 0 : C.code) || l,
                  categoryCode: p || n,
                  comModuleId: f,
                };
              }),
              P = { title: '电子说明书', urlName: 'pdfElectrialBook', showRightArrow: !0 },
              M = (0, O.EW)(function () {
                return b.getters.isCabinet;
              }),
              U = (0, O.EW)(function () {
                return b.getters.isAirBoxDevice;
              }),
              L = (0, O.EW)(function () {
                var e,
                  t =
                    null === (e = b.state) || void 0 === e || null === (e = e.deviceInfo) || void 0 === e
                      ? void 0
                      : e.categoryCode;
                return t === H.d7.VRVWIFIWIRECONTROLLER || t === H.d7.MULTIACWIRECONTROLLER;
              }),
              W = (0, O.Kh)({
                textList: w,
                settingBottom: (0, O.EW)(function () {
                  return U.value
                    ? S.filter(function (e) {
                        return e.className === D;
                      })
                    : S;
                }),
                showPopUp: !1,
                showWindSpeedModePopup: !1,
              }),
              V = (0, O.EW)(function () {
                return y.value || u === I;
              }),
              J = (0, O.EW)(function () {
                return b.getters.isVirtualDevice;
              }),
              F = {
                IS_MESH_ROLE: '删除设备将无法远程控制，是否继续',
                VIRTUALDEVICE: '删除后将影响家居产品的正常使用，确认删除？',
                DEFAULT: '删除设备将删除空调机组及全部空调，无法远程控制，是否继续',
              },
              j = (0, O.EW)(function () {
                return J.value ? F.VIRTUALDEVICE : 0 === _ ? F.IS_MESH_ROLE : F.DEFAULT;
              });
            function K() {
              return G.apply(this, arguments);
            }
            function G() {
              return (
                (G = (0, f.A)(
                  (0, v.A)().m(function e() {
                    var t, o, i, n, r, a, l;
                    return (0, v.A)().w(
                      function (e) {
                        while (1)
                          switch ((e.p = e.n)) {
                            case 0:
                              return (e.p = 0), (e.n = 1), (0, fe.rL)();
                            case 1:
                              (o = e.v),
                                (i =
                                  null === o || void 0 === o || null === (t = o.data) || void 0 === t
                                    ? void 0
                                    : t.payload),
                                'SUCCESS' === (null === i || void 0 === i ? void 0 : i.status) &&
                                  null !== i &&
                                  void 0 !== i &&
                                  i.activeAfterSaleSwitchDetail &&
                                  ((r = (0, me.Y)(
                                    null === i ||
                                      void 0 === i ||
                                      null === (n = i.activeAfterSaleSwitchDetail) ||
                                      void 0 === n
                                      ? void 0
                                      : n.address,
                                  )),
                                  r &&
                                    ((a = JSON.parse(r)),
                                    (l = [a.provinceName, a.cityName, a.countyName, a.streetName, a.address].join('')),
                                    (i.activeAfterSaleSwitchDetail.address = l)),
                                  b.commit(
                                    'setAfterSale',
                                    (0, c.A)({}, null === i || void 0 === i ? void 0 : i.activeAfterSaleSwitchDetail),
                                  )),
                                (e.n = 3);
                              break;
                            case 2:
                              (e.p = 2), e.v;
                            case 3:
                              return e.a(2);
                          }
                      },
                      e,
                      null,
                      [[0, 2]],
                    );
                  }),
                )),
                G.apply(this, arguments)
              );
            }
            K(),
              (0, O.wB)(
                function () {
                  var e;
                  return null === (e = b.state.deviceInfo) ||
                    void 0 === e ||
                    null === (e = e.detail) ||
                    void 0 === e ||
                    null === (e = e.room) ||
                    void 0 === e
                    ? void 0
                    : e.name;
                },
                function (e) {
                  W.textList[0].subTitle = h + (e ? ' | ' + e : '');
                },
                { deep: !0 },
              ),
              (0, O.wB)(
                function () {
                  var e;
                  return null === (e = b.state.deviceInfo) || void 0 === e || null === (e = e.detail) || void 0 === e
                    ? void 0
                    : e.nickname;
                },
                function (e) {
                  W.textList[0].title = e;
                },
                { deep: !0 },
              );
            var q = (0, O.EW)(function () {
                var e;
                return (null === (e = b.state.afterSale) || void 0 === e ? void 0 : e.addressId) || '';
              }),
              Y = function (e) {
                var t;
                if (!J.value)
                  if (e.urlName !== s.temperatureControlMode)
                    if ('JumpToNative' !== e.urlName)
                      if ('fixService' !== e.urlName)
                        if (e.urlName !== P.urlName)
                          if (e.urlName) {
                            if ('lineController' === e.urlName && !(0, pe.jb)())
                              return void E.push({ name: e.urlName });
                            'lineController' !== e.urlName && E.push({ name: e.urlName });
                          } else !e.info && (0, m.d1)({ brandTheme: 'york', message: '敬请期待' });
                        else (0, ve.Rc)(null === (t = b.state) || void 0 === t ? void 0 : t.pdfInstructionCode);
                      else (0, ve.Ns)({ categoryCode: A, addressId: q.value });
                    else (0, ve.dw)({ deviceId: d, brandTheme: 'YORK' });
                  else W.showPopUp = !0;
              },
              $ = function (e) {
                return null !== e && void 0 !== e && e.isRadiusAll
                  ? 'base-text-radius-All'
                  : null !== e && void 0 !== e && e.isRadiusTop
                  ? 'base-text-radius-top'
                  : null !== e && void 0 !== e && e.isRadiusBottom
                  ? 'base-text-radius-bottom'
                  : null !== e && void 0 !== e && e.icon
                  ? 'base-text-common'
                  : '';
              },
              z = function () {
                var e = j.value;
                p.o
                  .confirm({
                    message: e,
                    showCancelButton: !0,
                    confirmButtonText: '确认',
                    cancelButtonText: '取消',
                    brandTheme: 'york',
                  })
                  .then(function (e) {
                    'confirm' === e && Q();
                  });
              },
              Q = (function () {
                var e = (0, f.A)(
                  (0, v.A)().m(function e() {
                    var t, o, i, n, r, a, l, s, d;
                    return (0, v.A)().w(function (e) {
                      while (1)
                        switch (e.n) {
                          case 0:
                            if (
                              ((r =
                                null === (t = k.Ay.data.deviceInfo.detail) || void 0 === t ? void 0 : t.comModuleId),
                              (a = null === (o = k.Ay.data.deviceInfo.detail) || void 0 === o ? void 0 : o.deviceId),
                              (l = null),
                              !J.value)
                            ) {
                              e.n = 2;
                              break;
                            }
                            return (e.n = 1), Ie({ customerId: u, deviceId: a, partnerId: g });
                          case 1:
                            (d = e.v),
                              He.log('虚拟设备解绑结果：', d),
                              (l =
                                null === d || void 0 === d || null === (s = d.data) || void 0 === s
                                  ? void 0
                                  : s.payload),
                              (e.n = 6);
                            break;
                          case 2:
                            if (0 !== _) {
                              e.n = 4;
                              break;
                            }
                            return (e.n = 3), (0, ve.Yl)({ deviceId: a });
                          case 3:
                            (l = e.v), (e.n = 6);
                            break;
                          case 4:
                            if (1 !== _ && 2 !== _) {
                              e.n = 6;
                              break;
                            }
                            return (e.n = 5), (0, ve.cE)({ deviceId: r });
                          case 5:
                            l = e.v;
                          case 6:
                            'SUCCESS' === (null === (i = l) || void 0 === i ? void 0 : i.status)
                              ? ((0, m.d1)({ brandTheme: 'york', message: '解绑成功' }),
                                (W.showDialog = !1),
                                (0, ve.n$)())
                              : 'alreadyBindedByOther' === (null === (n = l) || void 0 === n ? void 0 : n.errorCode)
                              ? (0, m.d1)({ brandTheme: 'york', message: '设备已被其他用户绑定' })
                              : ((0, m.d1)({ brandTheme: 'york', message: '系统繁忙，请重试' }),
                                He.log('系统繁忙，请重试'));
                          case 7:
                            return e.a(2);
                        }
                    }, e);
                  }),
                );
                return function () {
                  return e.apply(this, arguments);
                };
              })(),
              X = function () {
                He.log('埋点：添加快捷方式');
              },
              Z = function (e) {
                return (0, c.A)(
                  (0, c.A)({}, e),
                  {},
                  {
                    title: null === e || void 0 === e ? void 0 : e.title,
                    rightInfo: null === e || void 0 === e ? void 0 : e.info,
                    showRightArrow: null === e || void 0 === e ? void 0 : e.isShowArrow,
                  },
                );
              };
            (0, Ee.D)(), (0, Ee.Y)();
            var ee = (0, pe.I5)(B.Sh.TEMPERATURECONTROLMODE, B.Hs.TEMPERATURECONTROLMODE),
              te = ee.status,
              oe = (0, O.EW)(function () {
                return ce.lineController[0];
              }),
              ie = { title: '空调滤网', showRightArrow: !0, urlName: 'FilterDetailPage' };
            return (
              (0, O.sV)(function () {
                (0, Be.ul)({
                  element: '.'.concat(D),
                  clickNum: 10,
                  callback: function () {
                    var e, t;
                    null === (e = localStorage) || void 0 === e || e.clear(),
                      null === (t = sessionStorage) || void 0 === t || t.clear(),
                      (0, m.d1)({ brandTheme: 'york', message: '缓存清除成功' });
                  },
                });
              }),
              {
                __sfc: !0,
                PAGE_NAME: s,
                deviceId: d,
                customerId: u,
                ownerId: I,
                partnerId: g,
                homeName: h,
                categoryCode: A,
                meshRole: _,
                adminCustomerRole: y,
                textList: w,
                settingBottom: S,
                $router: E,
                store: b,
                shortcutInfo: N,
                intoductionData: P,
                isCabinet: M,
                isAirBoxDevice: U,
                isLineController: L,
                state: W,
                isShow: V,
                isVirtualDevice: J,
                DIALOG_TEXT: F,
                dialogText: j,
                getAfterSaleInfo: K,
                addressId: q,
                jumpToPage: Y,
                getClass: $,
                deleteDevices: z,
                unbindDevice: Q,
                clickLog: X,
                getBaseInfo: Z,
                temperatureControlMode: te,
                lineControllerInfo: oe,
                airCleanInfo: ie,
                JHKBaseCard: m.NV,
                NavBar: C.A,
                BaseTextShow: T,
                SettingMiddle: x,
                ShortcutCard: Se,
                TemperatureControlModePopup: Oe,
              }
            );
          },
        },
        De = Me,
        Ue = (0, y.A)(De, d, u, !1, null, '48f580d2', null),
        Le = Ue.exports;
    },
  },
]);
