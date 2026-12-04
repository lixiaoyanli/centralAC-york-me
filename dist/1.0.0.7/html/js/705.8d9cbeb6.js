'use strict';
(self['webpackChunkcentralAC_hitachi'] = self['webpackChunkcentralAC_hitachi'] || []).push([
  [705],
  {
    12765: function (t, e, n) {
      n.d(e, {
        A: function () {
          return b;
        },
      });
      var i = function () {
          var t = this,
            e = t._self._c,
            n = t._self._setupProxy;
          return e(
            'div',
            { staticClass: 'page-container' },
            [
              e(
                n.NavBar,
                {
                  class: [n.navbarClass, 'online'],
                  style: t.showOtherColorNavBar,
                  attrs: { close: t.close, navList: t.navList, 'online-status': n.onlineStatus },
                  on: { changeTab: n.handleChangeTab },
                },
                [
                  e('template', { slot: 'left' }, [t._t('nav-bar-left')], 2),
                  t._t('nav-bar-title'),
                  e('template', { slot: 'right' }, [t._t('nav-bar-right')], 2),
                ],
                2,
              ),
              e(
                'div',
                {
                  ref: 'scrollRef',
                  staticClass: 'scroll-container with-safe-bottom clear-fix',
                  style: t.staticStyle,
                  on: { scroll: n.handleScroll },
                },
                [
                  e(
                    'div',
                    { staticClass: 'scroll-context', style: t.scrollStyle },
                    [e('div', { staticClass: 'page-nav-bar-placeholder', style: n.navbarStyle }), t._t('default')],
                    2,
                  ),
                  t.showSafeBottom ? e('div', { staticClass: 'ios-safe-bottom' }) : t._e(),
                ],
              ),
              t._t('other'),
            ],
            2,
          );
        },
        o = [],
        a = (n(2892), n(475)),
        l = n(57737),
        r = n(7822),
        s = n(7180),
        u = n(45929);
      n(28706), n(51629), n(62062), n(18111), n(7588), n(61701), n(79432), n(26099), n(23500);
      function c(t) {
        return null !== t && 'object' === (0, u.A)(t);
      }
      function v(t) {
        return function (e, n, i) {
          return 'string' !== typeof n ? (n = '') : '/' !== n.charAt(n.length - 1) && (n += '/'), t(e, n, i);
        };
      }
      function d(t, e, n) {
        var i = t._modulesNamespaceMap[n];
        return i;
      }
      function f(t) {
        return p(t)
          ? Array.isArray(t)
            ? t.map(function (t) {
                return { key: t, val: t };
              })
            : Object.keys(t).map(function (e) {
                return { key: e, val: t[e] };
              })
          : [];
      }
      function p(t) {
        return Array.isArray(t) || c(t);
      }
      var T = v(function (t, e, n) {
          var i = {};
          return (
            f(n).forEach(function (n) {
              var o = n.key,
                l = n.val;
              i[o] = (0, a.EW)(function () {
                var n = t.state,
                  i = t.getters;
                if (e) {
                  var o = d(t, 'mapState', e);
                  if (!o) return;
                  (n = o.context.state), (i = o.context.getters);
                }
                return 'function' === typeof l ? l.call(null, n, i) : n[l];
              });
            }),
            i
          );
        }),
        S = v(function (t, e, n) {
          var i = {};
          return (
            f(n).forEach(function (n) {
              var o = n.key,
                a = n.val;
              i[o] = function () {
                var n = [],
                  i = arguments.length;
                while (i--) n[i] = arguments[i];
                var o = t.commit;
                if (e) {
                  var l = d(t, 'mapMutations', e);
                  if (!l) return;
                  o = l.context.commit;
                }
                return 'function' === typeof a ? a.apply(null, [o].concat(n)) : o.apply(t, [a].concat(n));
              };
            }),
            i
          );
        }),
        h = v(function (t, e, n) {
          var i = {};
          return (
            f(n).forEach(function (n) {
              var o = n.key,
                l = n.val;
              (l = e + l),
                (i[o] = (0, a.EW)(function () {
                  if (!e || d(t, 'mapGetters', e)) return t.getters[l];
                }));
            }),
            i
          );
        }),
        m = v(function (t, e, n) {
          var i = {};
          return (
            f(n).forEach(function (n) {
              var o = n.key,
                a = n.val;
              i[o] = function () {
                var n = [],
                  i = arguments.length;
                while (i--) n[i] = arguments[i];
                var o = t.dispatch;
                if (e) {
                  var l = d(t, 'mapActions', e);
                  if (!l) return;
                  o = l.context.dispatch;
                }
                return 'function' === typeof a ? a.apply(null, [o].concat(n)) : o.apply(t, [a].concat(n));
              };
            }),
            i
          );
        });
      function A(t) {
        var e = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        return {
          mapState: T.bind(null, t, e),
          mapGetters: h.bind(null, t, e),
          mapMutations: S.bind(null, t, e),
          mapActions: m.bind(null, t, e),
        };
      }
      function I(t, e) {
        var n = e.namespace,
          i = e.getters,
          o = e.states,
          a = e.mutations,
          l = e.actions,
          r = A(t, n),
          u = r.mapState,
          c = r.mapGetters,
          v = r.mapMutations,
          d = r.mapActions;
        return (0, s.A)(
          (0, s.A)((0, s.A)((0, s.A)({}, o ? u(o) : null), i ? c(i) : null), a ? v(a) : null),
          l ? d(l) : null,
        );
      }
      var E = I,
        _ = n(62412),
        y = {
          __name: 'BaseLayout',
          props: {
            close: Boolean,
            navList: Array,
            showSafeBottom: { type: Boolean, default: !0 },
            scrollStyle: { type: Object, default: null },
            staticStyle: { type: Object, default: null },
            showOtherColorNavBar: { type: Object, default: null },
            recordTopMark: { type: String, default: null },
          },
          emits: ['changeTab'],
          setup: function (t, e) {
            var n = e.emit,
              i = t,
              o = (0, r.Pj)(),
              s = (0, a.EW)(function () {
                return o.getters.statusBarStyle || {};
              }),
              u = (0, a.EW)(function () {
                return o.getters.onlineStatus;
              }),
              c = E(o, {
                states: {
                  scrollTop: function (t) {
                    var e;
                    return (
                      (null === (e = t.deviceHome.layouts) || void 0 === e || null === (e = e.aiControl) || void 0 === e
                        ? void 0
                        : e.scrollTop) || 0
                    );
                  },
                },
                mutations: ['setLayoutsItem'],
              }),
              v = c.scrollTop,
              d = c.setLayoutsItem,
              f = (0, a.KR)(),
              p = function (t) {
                d({ layoutName: 'aiControl', key: 'scrollTop', value: t || 0 });
              },
              T = (0, l.A)(p, 200),
              S = function () {
                var t,
                  e,
                  n =
                    null !== (t = null === (e = f.value) || void 0 === e ? void 0 : e.scrollTop) && void 0 !== t
                      ? t
                      : 0;
                0 === v.value || 0 === n ? (T.cancel(), p(n)) : T(n),
                  i.recordTopMark && window.sessionStorage.setItem(i.recordTopMark, n);
              },
              h = (0, a.EW)(function () {
                return v.value > 0 ? 'page-nav-bar page-nav-bar-show-color' : 'page-nav-bar';
              }),
              m = function (t, e) {
                p(0), n('changeTab', t, e);
              };
            return (
              (0, a.sV)(function () {
                var t, e;
                if (
                  (p(
                    null !== (t = null === (e = f.value) || void 0 === e ? void 0 : e.scrollTop) && void 0 !== t
                      ? t
                      : 0,
                  ),
                  i.recordTopMark)
                ) {
                  var n = window.sessionStorage.getItem(i.recordTopMark);
                  (f.value.scrollTop = n), T(Number(n));
                }
              }),
              {
                __sfc: !0,
                store: o,
                navbarStyle: s,
                onlineStatus: u,
                props: i,
                emit: n,
                scrollTop: v,
                setLayoutsItem: d,
                scrollRef: f,
                updateScrollTopNow: p,
                updateScrollTop: T,
                handleScroll: S,
                navbarClass: h,
                handleChangeTab: m,
                NavBar: _.A,
              }
            );
          },
        },
        C = y,
        g = n(81656),
        R = (0, g.A)(C, i, o, !1, null, '4b11e6a4', null),
        b = R.exports;
    },
    20859: function (t, e, n) {
      n.r(e),
        n.d(e, {
          default: function () {
            return P;
          },
        });
      n(74423);
      var i,
        o = function () {
          var t = this,
            e = t._self._c,
            n = t._self._setupProxy;
          return e(
            'div',
            { staticClass: 'relative page' },
            [
              e(n.BaseLayout, {
                attrs: { showOtherColorNavBar: { background: '#222426' }, showSafeBottom: !1 },
                scopedSlots: t._u([
                  {
                    key: 'nav-bar-title',
                    fn: function () {
                      return [e('span', { staticClass: 'title' }, [t._v(t._s(n.title))])];
                    },
                    proxy: !0,
                  },
                  {
                    key: 'default',
                    fn: function () {
                      return [
                        e('div', { class: [n.isShowBtn ? 'show-reset' : ''] }, [
                          n.options.length > 1
                            ? e('div', { staticClass: 'filter-content' }, [
                                e(
                                  'div',
                                  {
                                    class: [
                                      'filter-list',
                                      {
                                        'filter-list-3': ![2, 4].includes(n.options.length),
                                        'filter-list-2': [2, 4].includes(n.options.length),
                                      },
                                    ],
                                  },
                                  t._l(n.options, function (i) {
                                    return e(
                                      'div',
                                      { key: i.code, staticClass: 'filter-list-item font-bold ping-fang-sc' },
                                      [
                                        e(
                                          'div',
                                          {
                                            class: [
                                              'filter-list-item-state',
                                              {
                                                'filter-list-item-clean': '需清洁' === i.stateText,
                                                'filter-list-item-replace': '需更换' === i.stateText,
                                              },
                                            ],
                                          },
                                          [t._v(' ' + t._s(i.stateText) + ' ')],
                                        ),
                                        e(
                                          'div',
                                          { staticClass: 'filter-list-item-name' },
                                          [e(n.CardExTitle, { attrs: { item: i }, on: { onClick: n.tipClick } })],
                                          1,
                                        ),
                                      ],
                                    );
                                  }),
                                  0,
                                ),
                                e(
                                  'div',
                                  { staticClass: 'filter-tip' },
                                  t._l(n.filtersTipOptions, function (n, i) {
                                    return e('div', { key: 'tip' + i, staticClass: 'filter-tip-item' }, [
                                      t._v(' ' + t._s(n) + ' '),
                                    ]);
                                  }),
                                  0,
                                ),
                              ])
                            : e('div', { staticClass: 'middle-list' }, [
                                e('img', { attrs: { src: n.Filter, alt: '' } }),
                                e('div', { staticClass: 'text' }, [t._v(t._s(n.strainerText))]),
                              ]),
                          e('div', { staticClass: 'filter-status-tip' }, [
                            e('div', { staticClass: 'filter-status-title' }, [t._v('空调滤网')]),
                            e('div', { staticClass: 'filter-status-desc' }, [
                              t._v(' ' + t._s(n.filterStatusDescription) + ' '),
                            ]),
                          ]),
                        ]),
                        e(n.TipPopup, {
                          attrs: { show: n.show, title: n.tipTitle, list: n.options },
                          on: { onConfirm: n.onConfirm },
                        }),
                        e('div', { staticClass: 'ios-safe-bottom-10' }),
                        n.isShowBtn
                          ? e('div', { staticClass: 'reset' }, [
                              e(
                                'div',
                                { staticClass: 'reset-button' },
                                [
                                  e(
                                    n.JHKButton,
                                    {
                                      staticClass: 'bottom-btn bottom-btn-phone',
                                      attrs: { size: 'long-large', type: 'default' },
                                      on: { click: n.callPhone },
                                    },
                                    [t._v(' 电话预约保养 ')],
                                  ),
                                  e(
                                    n.JHKButton,
                                    {
                                      staticClass: 'bottom-btn',
                                      attrs: { size: 'long-large', type: 'primary' },
                                      on: { click: n.resetStatus },
                                    },
                                    [t._v('一键复位')],
                                  ),
                                ],
                                1,
                              ),
                              e('div', { staticClass: 'ios-safe-bottom-10' }),
                            ])
                          : t._e(),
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
        a = [],
        l = n(9217),
        r = n(24634),
        s = n(32362),
        u = (n(2008), n(48598), n(62062), n(18111), n(22489), n(61701), n(26099), n(58940), n(12765)),
        c = n.p + 'img/filter.b751240b.png',
        v = n(4426),
        d = n(475),
        f = n(75918),
        p = n(61631),
        T = n(9548),
        S = n(866),
        h =
          null === (i = S.Ay.data) || void 0 === i || null === (i = i.deviceInfo) || void 0 === i
            ? void 0
            : i.categoryCode,
        m = h === T.KU.FRESHAIRSYSTEM,
        A = m ? '新风机' : '空调',
        I = ['当前'.concat(A, '滤网状态健康。'), '室内机滤网需清洁，请清洁后点击复位。'],
        E = ['当前'.concat(A, '滤网状态健康。'), ''.concat(A, '滤网需清洁，请清洁后点击复位。')],
        _ = (0, s.A)(
          (0, s.A)(
            (0, s.A)(
              (0, s.A)(
                (0, s.A)({}, T.Sh.FILTER_STATUS, [
                  '',
                  '初效滤网需清洁，请清洁后点击复位。',
                  '初效滤网需更换，请更换后点击复位。',
                ]),
                T.Sh.WETFILMSTATUS,
                ['', '湿膜更换需清洁，请清洁后点击复位。', '湿膜更换需更换，请更换后点击复位。'],
              ),
              T.Sh.COREBODYSTATUS,
              ['', '活性炭滤网需清洁，请清洁后点击复位。', '活性炭滤网需更换，请更换后点击复位。'],
            ),
            T.Sh.EFFICIENTVENTILATIONFILTERSTATUS,
            ['', '新风侧PM2.5滤网需清洁，请清洁后点击复位。', '新风侧PM2.5滤网需更换，请更换后点击复位。'],
          ),
          T.Sh.RETURN_AIR,
          ['', '回风侧PM2.5滤网需清洁，请清洁后点击复位。'],
        ),
        y = { clean: ['正常', '需清洁', '需更换'], binary: ['正常', '需更换'] },
        C = function () {
          var t,
            e = this,
            n = e._self._c,
            i = e._self._setupProxy;
          return n('div', { staticClass: 'jhk-card-ex' }, [
            n('div', { staticClass: 'jhk-card-ex-title' }, [
              e._v(e._s(null === (t = e.item) || void 0 === t ? void 0 : t.name)),
            ]),
            e.showIcon
              ? n(
                  'div',
                  {
                    staticClass: 'jhk-card-ex-icon',
                    on: {
                      click: function (t) {
                        return i.onClick(e.item);
                      },
                    },
                  },
                  [n('img', { attrs: { src: i.modelTip, alt: '' } })],
                )
              : e._e(),
          ]);
        },
        g = [],
        R = n(94058),
        b = {
          __name: 'CardExTitle',
          props: {
            item: {
              type: Object,
              default: function () {
                return {};
              },
            },
            showIcon: { type: Boolean, default: !1 },
          },
          emits: ['click'],
          setup: function (t, e) {
            var n = e.emit,
              i = function (t) {
                n('onClick', t);
              };
            return { __sfc: !0, emit: n, onClick: i, modelTip: R };
          },
        },
        F = b,
        L = n(81656),
        N = (0, L.A)(F, C, g, !1, null, '4d68eafc', null),
        k = N.exports,
        U = function () {
          var t = this,
            e = t._self._c,
            n = t._self._setupProxy;
          return e(
            n.JHKDialog,
            {
              staticClass: 'tip-info',
              attrs: { show: t.show, title: t.title, showCancelButton: !1, confirmButtonText: '我知道了' },
              on: { confirm: n.confirm },
            },
            [
              e(
                'div',
                { staticClass: 'tip-container' },
                t._l(n.options, function (n, i) {
                  return e('div', { key: 'text-box' + i, staticClass: 'text-box' }, [
                    e('div', {
                      staticClass: 'title font-bold ping-fang-sc',
                      domProps: { innerHTML: t._s(null === n || void 0 === n ? void 0 : n.name) },
                    }),
                    e('div', {
                      staticClass: 'explain',
                      domProps: { innerHTML: t._s(null === n || void 0 === n ? void 0 : n.desc) },
                    }),
                  ]);
                }),
                0,
              ),
            ],
          );
        },
        x = [],
        w = {
          __name: 'TipPopup',
          props: {
            show: { type: Boolean, default: !1 },
            title: { type: String, default: '' },
            list: {
              type: Array,
              default: function () {
                return [];
              },
            },
          },
          emits: ['onConfirm'],
          setup: function (t, e) {
            var n = e.emit,
              i = t,
              o = (0, d.EW)(function () {
                var t;
                return null === (t = i.list) || void 0 === t
                  ? void 0
                  : t.filter(function (t) {
                      return null === t || void 0 === t ? void 0 : t.desc;
                    });
              }),
              a = function () {
                n('onConfirm', !1);
              };
            return { __sfc: !0, props: i, options: o, emit: n, confirm: a, JHKDialog: v.kF };
          },
        },
        O = w,
        B = (0, L.A)(O, U, x, !1, null, '89f7f3c0', null),
        W = B.exports,
        M = n(44074),
        V = {
          __name: 'NewFilterDetailPage',
          setup: function (t) {
            var e,
              n =
                null === (e = S.Ay.data) || void 0 === e || null === (e = e.deviceInfo) || void 0 === e
                  ? void 0
                  : e.categoryCode,
              i = n === T.KU.FRESHAIRSYSTEM,
              o = (0, d.EW)(function () {
                return i ? '新风机滤网' : '空调滤网';
              }),
              a = (0, d.KR)(!1),
              h = function () {
                a.value = !1;
              },
              m = (0, d.EW)(function () {
                return ''.concat(o.value, '说明');
              }),
              A = (0, p.I5)(T.Sh.FILTER_RESET_SWITCH, T.Hs.FILTER_RESET_SWITCH),
              C = A.supported,
              g = A.changeStatusThro,
              R = (0, p.I5)(T.Sh.EFFICIENTVENTILATIONFILTERSTATUS, T.Hs.EfficientVentilationFilterStatus),
              b = R.status,
              F = R.supported,
              L = (0, p.I5)(T.Sh.FILTER_STATUS, T.Hs.FILTER_STATUS),
              N = L.status,
              U = L.supported,
              x = (0, p.I5)(T.Sh.COREBODYSTATUS, T.Hs.COREBODYSTATUS),
              w = x.status,
              O = x.supported,
              B = (0, p.I5)(T.Sh.WETFILMSTATUS, T.Hs.WETFILMSTATUS),
              V = B.status,
              D = B.supported,
              H = (0, p.I5)(T.Sh.RETURN_AIR, T.Hs.RETURN_AIR),
              P = H.status,
              j = H.supported,
              K = (0, p.I5)(T.Sh.VENTILATIONWINDSWITCH, T.Hs.VentilationWindSwitch),
              Y = K.supported,
              J = '0',
              G = (0, s.A)(
                (0, s.A)(
                  (0, s.A)(
                    (0, s.A)((0, s.A)({}, T.Sh.FILTER_STATUS, y.clean), T.Sh.RETURN_AIR, y.binary),
                    T.Sh.EFFICIENTVENTILATIONFILTERSTATUS,
                    y.clean,
                  ),
                  T.Sh.COREBODYSTATUS,
                  y.clean,
                ),
                T.Sh.WETFILMSTATUS,
                y.clean,
              ),
              z = (0, d.EW)(function () {
                var t,
                  e = (null === b || void 0 === b ? void 0 : b.value) || J,
                  n = (null === w || void 0 === w ? void 0 : w.value) || J,
                  o = (null === V || void 0 === V ? void 0 : V.value) || J,
                  a = (null === N || void 0 === N ? void 0 : N.value) || J,
                  l = (null === P || void 0 === P ? void 0 : P.value) || J;
                return null ===
                  (t = [
                    {
                      name: '初效滤网',
                      stateText: G[T.Sh.FILTER_STATUS][a],
                      state: a,
                      code: T.Sh.FILTER_STATUS,
                      supported: null === U || void 0 === U ? void 0 : U.value,
                    },
                    {
                      name: '湿膜更换',
                      stateText: G[T.Sh.WETFILMSTATUS][o],
                      state: o,
                      code: T.Sh.WETFILMSTATUS,
                      supported: null === D || void 0 === D ? void 0 : D.value,
                      desc: '中央加湿器的蒸发滤网，用于增大水与空气的接触面积，实现快速加湿。',
                    },
                    {
                      name: '活性炭滤网',
                      stateText: G[T.Sh.COREBODYSTATUS][n],
                      state: n,
                      code: T.Sh.COREBODYSTATUS,
                      supported: null === O || void 0 === O ? void 0 : O.value,
                      desc: '室外新风与室内排风的热量交换通道，用于回收室内排风的热量，避免新风温度过高或过低，'.concat(
                        i ? '同时降低新风机能耗' : '同时降低空调的能耗',
                        '。',
                      ),
                    },
                    {
                      name: '新风侧PM2.5滤网',
                      stateText: G[T.Sh.EFFICIENTVENTILATIONFILTERSTATUS][e],
                      state: e,
                      code: T.Sh.EFFICIENTVENTILATIONFILTERSTATUS,
                      supported: null === F || void 0 === F ? void 0 : F.value,
                      desc: '过滤 PM2.5、花粉、霉菌孢子、部分细菌等微小污染物。',
                    },
                    {
                      name: '回风侧PM2.5滤网',
                      stateText: G[T.Sh.RETURN_AIR][l],
                      state: l,
                      code: T.Sh.RETURN_AIR,
                      supported: null === j || void 0 === j ? void 0 : j.value,
                      desc: '过滤空气中灰尘、毛发、纤维碎屑等大颗粒杂质，保护芯体。',
                    },
                  ]) || void 0 === t
                  ? void 0
                  : t.filter(function (t) {
                      return t.supported;
                    });
              }),
              Z = function (t) {
                v.or.confirm({
                  title: null === t || void 0 === t ? void 0 : t.name,
                  message: null === t || void 0 === t ? void 0 : t.desc,
                  showCancelButton: !1,
                  confirmButtonText: '我知道了',
                });
              },
              q = (0, d.EW)(function () {
                var t = z.value[0];
                if ((null === t || void 0 === t ? void 0 : t.code) !== T.Sh.FILTER_STATUS)
                  return null === $ || void 0 === $ ? void 0 : $.value[0];
                var e = parseInt((null === N || void 0 === N ? void 0 : N.value) || J, 10);
                return null !== Y && void 0 !== Y && Y.value ? I[e] || I[0] : E[e] || E[0];
              }),
              Q = (0, d.EW)(function () {
                var t;
                return null === (t = z.value) || void 0 === t
                  ? void 0
                  : t.filter(function (t) {
                      return t.code === T.Sh.RETURN_AIR
                        ? 1 === +(null === t || void 0 === t ? void 0 : t.state)
                        : 1 === +(null === t || void 0 === t ? void 0 : t.state) ||
                            2 === +(null === t || void 0 === t ? void 0 : t.state);
                    });
              }),
              X = (0, d.EW)(function () {
                var t;
                return null === (t = Q.value) || void 0 === t ? void 0 : t.length;
              }),
              $ = (0, d.EW)(function () {
                var t, e;
                return null !== (t = Q.value) && void 0 !== t && t.length
                  ? null === (e = Q.value) || void 0 === e
                    ? void 0
                    : e.map(function (t) {
                        var e = t.code;
                        t.code === T.Sh.FILTER_STATUS &&
                          null !== Y &&
                          void 0 !== Y &&
                          Y.value &&
                          (e = T.Sh.VENTILATIONWINDSWITCH);
                        var n = _[e];
                        return (null === n || void 0 === n ? void 0 : n[t.state]) || '';
                      })
                  : [E[0]];
              }),
              tt = (0, d.EW)(function () {
                var t,
                  e = (null === (t = Q.value) || void 0 === t ? void 0 : t.length) > 0;
                return e
                  ? '当前滤网状态待清洁，请清洁后点击复位。定期清洗滤网有利于保持室内空气清洁、延长空调使用寿命。建议每三个月清洗一次。'
                  : '当前空调滤网状态健康，无需更换、清洗。定期清洗滤网有利于保持室内空气清洁、延长空调使用寿命。建议每三个月清洗一次。';
              }),
              et = (0, d.EW)(function () {
                var t,
                  e,
                  n =
                    null ===
                      (t =
                        z.value.filter(function (t) {
                          return t.code === T.Sh.RETURN_AIR ? 1 === +t.state : +t.state >= 1;
                        }) || []) || void 0 === t
                      ? void 0
                      : t.map(function (t) {
                          return t.name;
                        }),
                  i = null === n || void 0 === n ? void 0 : n.length;
                return { isAll: i === (null === (e = z.value) || void 0 === e ? void 0 : e.length), tipOptions: n };
              }),
              nt = function () {
                var t;
                if (et.value.isAll) return '空调滤网状态已复位';
                var e = null === (t = et.value.tipOptions) || void 0 === t ? void 0 : t.join('、');
                return ''.concat(e, '状态已复位');
              },
              it = (function () {
                var t = (0, r.A)(
                  (0, l.A)().m(function t() {
                    var e, n;
                    return (0, l.A)().w(
                      function (t) {
                        while (1)
                          switch ((t.p = t.n)) {
                            case 0:
                              if (((t.p = 0), null === C || void 0 === C || !C.value)) {
                                t.n = 2;
                                break;
                              }
                              return (e = nt()), (t.n = 1), g('1');
                            case 1:
                              (n = t.v),
                                n &&
                                  (f.A.commit('setDeviceStatusItem', { code: T.Sh.FILTER_STATUS, value: '0' }),
                                  f.A.commit('setDeviceStatusItem', { code: T.Sh.COREBODYSTATUS, value: '0' }),
                                  f.A.commit('setDeviceStatusItem', { code: T.Sh.WETFILMSTATUS, value: '0' }),
                                  f.A.commit('setDeviceStatusItem', { code: T.Sh.VENTILATIONFILTERSTATUS, value: '0' }),
                                  f.A.commit('setDeviceStatusItem', {
                                    code: T.Sh.EFFICIENTVENTILATIONFILTERSTATUS,
                                    value: '0',
                                  }),
                                  f.A.commit('setDeviceStatusItem', { code: T.Sh.RETURN_AIR, value: '0' }),
                                  (0, v.d1)({ brandTheme: 'york', message: e })),
                                (t.n = 3);
                              break;
                            case 2:
                              (0, v.d1)({ brandTheme: 'york', message: '当前设备状态不支持该功能调节' });
                            case 3:
                              t.n = 5;
                              break;
                            case 4:
                              (t.p = 4), t.v, (0, v.d1)({ brandTheme: 'york', message: '系统繁忙,请重试' });
                            case 5:
                              return t.a(2);
                          }
                      },
                      t,
                      null,
                      [[0, 4]],
                    );
                  }),
                );
                return function () {
                  return t.apply(this, arguments);
                };
              })(),
              ot = function () {
                M.Ay.jhkLegcayAPi.call('4006206607');
              };
            return {
              __sfc: !0,
              categoryCode: n,
              isFreshairsystemCentral: i,
              title: o,
              show: a,
              onConfirm: h,
              tipTitle: m,
              filterReset: C,
              changefilterThro: g,
              efficientVentilationFilterStatus: b,
              efficientVentilationFilterSupported: F,
              filterValue: N,
              filterValueSupported: U,
              coreBodyValue: w,
              coreBodyValueSupported: O,
              wetFilmValue: V,
              wetFilmValueSupported: D,
              returnAirFilterValue: P,
              returnAirFilterValueSupported: j,
              isSupportVentilationWindSwitch: Y,
              DEFAULT: J,
              ventialtionFilterOptionsText: G,
              options: z,
              tipClick: Z,
              strainerText: q,
              tipList: Q,
              isShowBtn: X,
              filtersTipOptions: $,
              filterStatusDescription: tt,
              tipToastInfo: et,
              getMessage: nt,
              resetStatus: it,
              callPhone: ot,
              BaseLayout: u.A,
              Filter: c,
              JHKButton: v.gZ,
              CardExTitle: k,
              TipPopup: W,
            };
          },
        },
        D = V,
        H = (0, L.A)(D, o, a, !1, null, '69fa220a', null),
        P = H.exports;
    },
  },
]);
