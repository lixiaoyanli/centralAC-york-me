'use strict';
(self['webpackChunkcentralAC_hitachi'] = self['webpackChunkcentralAC_hitachi'] || []).push([
  [795],
  {
    3795: function (t, e, a) {
      a.r(e),
        a.d(e, {
          default: function () {
            return st;
          },
        });
      var s = function () {
          var t = this,
            e = t._self._c,
            a = t._self._setupProxy;
          return e(
            'div',
            { staticClass: 'line-controller' },
            [
              e(a.NavBar, [t._v('控制器设置')]),
              e(
                'div',
                { staticClass: 'line-controller-content' },
                [
                  a.hasKeyLock ? e('div', { staticClass: 'line-card' }, [e(a.KeyLock)], 1) : t._e(),
                  a.isSteplessMode
                    ? [e('div', { staticClass: 'line-card' }, [e(a.BackAndPilotStepless)], 1)]
                    : [
                        a.hasPilotLightBrightness || a.hasBackLightBrightness
                          ? e(
                              'div',
                              { staticClass: 'line-card' },
                              [e(a.PilotLightBrightness, { attrs: { 'use-merged-title': a.hasBackLightBrightness } })],
                              1,
                            )
                          : t._e(),
                      ],
                  a.hasTouchSound ? e('div', { staticClass: 'line-card' }, [e(a.TouchSoundSwitch)], 1) : t._e(),
                ],
                2,
              ),
            ],
            1,
          );
        },
        n = [],
        i = (a(15086), a(18111), a(13579), a(26099), a(475)),
        l = a(7822),
        o = a(62412),
        u = function () {
          var t = this,
            e = t._self._c,
            a = t._self._setupProxy;
          return e(a.JHKBaseCard, {
            attrs: { baseCardInfo: a.textInfo, brandTheme: 'york', multiple: '' },
            scopedSlots: t._u([
              {
                key: 'right',
                fn: function () {
                  return [
                    e(a.JHKSwitch, {
                      attrs: { size: 'large', brandTheme: 'york' },
                      on: { change: a.switchClick },
                      model: {
                        value: a.switchValue,
                        callback: function (t) {
                          a.switchValue = t;
                        },
                        expression: 'switchValue',
                      },
                    }),
                  ];
                },
                proxy: !0,
              },
            ]),
          });
        },
        r = [],
        c = (a(2892), a(9548)),
        d = a(61631),
        h = a(4426),
        p = {
          __name: 'TouchSoundSwitch',
          props: { bottomDesc: { type: String, default: '打开后，将开启控制器的声音反馈' } },
          setup: function (t) {
            var e = t,
              a = { title: '触控音', bottomDesc: e.bottomDesc },
              s = (0, d.I5)(c.Sh.TOUCHSOUNDSWITCH, c.Hs.TOUCHSOUNDSWITCH),
              n = s.status,
              l = s.changeStatusThro,
              o = (0, i.EW)(function () {
                return !!Number(null === n || void 0 === n ? void 0 : n.value);
              }),
              u = function () {
                var t = '1' === (null === n || void 0 === n ? void 0 : n.value) ? '0' : '1';
                l(t);
              };
            return {
              __sfc: !0,
              props: e,
              textInfo: a,
              switchStatus: n,
              switchChangeStatusThro: l,
              switchValue: o,
              switchClick: u,
              JHKBaseCard: h.NV,
              JHKSwitch: h.u2,
            };
          },
        },
        f = p,
        v = a(81656),
        g = (0, v.A)(f, u, r, !1, null, null, null),
        S = g.exports,
        C = function () {
          var t = this,
            e = t._self._c,
            a = t._self._setupProxy;
          return e(a.JHKBaseCard, {
            attrs: { baseCardInfo: a.textInfo, brandTheme: 'york', multiple: '' },
            scopedSlots: t._u([
              {
                key: 'right',
                fn: function () {
                  return [
                    e(a.JHKSwitch, {
                      attrs: { size: 'large', brandTheme: 'york' },
                      on: { change: a.switchClick },
                      model: {
                        value: a.switchValue,
                        callback: function (t) {
                          a.switchValue = t;
                        },
                        expression: 'switchValue',
                      },
                    }),
                  ];
                },
                proxy: !0,
              },
            ]),
          });
        },
        m = [],
        I = a(49220),
        T = {
          __name: 'KeyLock',
          setup: function (t) {
            var e = { title: '童锁', bottomDesc: '开启后，将锁定线控器按键，防止误触' },
              a = (0, d.I5)(c.Sh.KEYLOCK, c.Hs.KEYLOCK),
              s = a.status,
              n = a.changeStatusThro,
              l = (0, i.EW)(function () {
                var t = !!Number(null === s || void 0 === s ? void 0 : s.value);
                return t;
              }),
              o = function () {
                var t = '1' === (null === s || void 0 === s ? void 0 : s.value) ? '0' : '1';
                n(t)
                  .then(function () {
                    I.log('[KeyLock] 命令执行完成，新状态:', null === s || void 0 === s ? void 0 : s.value);
                  })
                  .catch(function (t) {
                    I.error('[KeyLock] 命令执行失败:', t);
                  });
              };
            return {
              __sfc: !0,
              textInfo: e,
              switchStatus: s,
              switchChangeStatusThro: n,
              switchValue: l,
              switchClick: o,
              JHKBaseCard: h.NV,
              JHKSwitch: h.u2,
            };
          },
        },
        _ = T,
        k = (0, v.A)(_, C, m, !1, null, null, null),
        b = k.exports,
        A =
          (a(28706),
          function () {
            var t = this,
              e = t._self._c,
              a = t._self._setupProxy;
            return e(a.JHKBaseCard, {
              staticClass: 'pilot-light-card',
              attrs: { baseCardInfo: a.textInfo, multiple: '' },
              scopedSlots: t._u([
                {
                  key: 'bottom',
                  fn: function () {
                    return [
                      e('div', { staticClass: 'bottom-box' }, [
                        a.showAutoButton
                          ? e('div', { staticClass: 'slider-wrapper' }, [
                              e('div', { staticClass: 'auto-button', on: { click: a.toggleAuto } }, [
                                e('div', { staticClass: 'auto-icon-wrapper', class: { active: a.isAuto } }, [
                                  e('img', { staticClass: 'auto-icon', attrs: { src: a.autoIcon } }),
                                ]),
                                e('div', { staticClass: 'auto-text', class: { 'auto-text-active': a.isAuto } }, [
                                  t._v('自动'),
                                ]),
                              ]),
                              e(
                                'div',
                                { staticClass: 'slider-col' },
                                [
                                  e(a.LineControlslder, {
                                    attrs: {
                                      'item-info': a.textInfo,
                                      'slider-value': a.sliderVal,
                                      'slider-length': a.manualOptionsLength,
                                      'is-auto': a.isAuto,
                                    },
                                    on: { updateValue: a.updateValue, change: a.onChange },
                                  }),
                                  e(
                                    'div',
                                    { staticClass: 'desc-list' },
                                    t._l(a.sliderTips, function (s, n) {
                                      return e(
                                        'div',
                                        {
                                          key: ''.concat(s, '-').concat(n),
                                          staticClass: 'desc-item',
                                          class: { 'desc-item-active': !a.isAuto && n === a.sliderVal },
                                        },
                                        [t._v(' ' + t._s(s) + ' ')],
                                      );
                                    }),
                                    0,
                                  ),
                                ],
                                1,
                              ),
                            ])
                          : e(
                              'div',
                              { staticClass: 'slider-col' },
                              [
                                e(a.LineControlslder, {
                                  attrs: {
                                    'item-info': a.textInfo,
                                    'slider-value': a.sliderVal,
                                    'slider-length': a.manualOptionsLength,
                                    'is-auto': a.isAuto,
                                  },
                                  on: { updateValue: a.updateValue, change: a.onChange },
                                }),
                                e(
                                  'div',
                                  { staticClass: 'desc-list' },
                                  t._l(a.sliderTips, function (s, n) {
                                    return e(
                                      'div',
                                      {
                                        key: ''.concat(s, '-').concat(n),
                                        staticClass: 'desc-item',
                                        class: { 'desc-item-active': !a.isAuto && n === a.sliderVal },
                                      },
                                      [t._v(' ' + t._s(s) + ' ')],
                                    );
                                  }),
                                  0,
                                ),
                              ],
                              1,
                            ),
                      ]),
                    ];
                  },
                  proxy: !0,
                },
              ]),
            });
          }),
        B = [],
        x = a(9217),
        y = a(24634),
        L =
          (a(2008),
          a(48980),
          a(74423),
          a(62062),
          a(22489),
          a(61701),
          a(21699),
          function () {
            var t = this,
              e = t._self._c,
              a = t._self._setupProxy;
            return e(
              'div',
              { staticClass: 'lineControlslder', class: { 'is-auto': t.isAuto } },
              [
                e(
                  'div',
                  { staticClass: 'track-segments', attrs: { 'aria-hidden': 'true' } },
                  t._l(a.segments, function (t, a) {
                    return e('div', {
                      key: ''.concat(t.color, '-').concat(a),
                      staticClass: 'track-segment',
                      style: { background: t.color, zIndex: a + 1 },
                    });
                  }),
                  0,
                ),
                e('van-slider', {
                  attrs: {
                    max: Math.max(t.sliderLength - 1, 0),
                    min: '0',
                    step: '1',
                    'active-color': 'transparent',
                    'inactive-color': 'transparent',
                    'bar-height': '10',
                  },
                  on: { change: a.onChange },
                  scopedSlots: t._u([
                    {
                      key: 'button',
                      fn: function () {
                        return [
                          e(
                            'div',
                            {
                              staticClass: 'slider-thumb',
                              on: {
                                click: function (t) {
                                  return t.stopPropagation(), a.clickSliderBtn.apply(null, arguments);
                                },
                              },
                            },
                            [
                              e('span', { staticClass: 'grip' }),
                              e('span', { staticClass: 'grip' }),
                              e('span', { staticClass: 'grip' }),
                            ],
                          ),
                        ];
                      },
                      proxy: !0,
                    },
                  ]),
                  model: {
                    value: a.value,
                    callback: function (t) {
                      a.value = t;
                    },
                    expression: 'value',
                  },
                }),
              ],
              1,
            );
          }),
        H = [],
        w =
          (a(23418),
          a(47764),
          {
            __name: 'LineControlslider',
            props: {
              itemInfo: {
                type: Object,
                default: function () {
                  return {};
                },
              },
              sliderValue: { type: Number, default: 1 },
              sliderLength: { type: Number, default: 1 },
              sliderBarImg: { type: String, default: '' },
              isAuto: { type: Boolean, default: !1 },
            },
            emits: ['updateValue', 'change'],
            setup: function (t, e) {
              var a = e.emit,
                s = t,
                n = ['#433F3C', '#544D42', '#695C4B', '#7C6A52', '#967D5C', '#AF9065', '#CEA871', '#EDBF7D'],
                l = function (t) {
                  return t;
                },
                o = (0, i.EW)(function () {
                  var t = Math.max(s.sliderLength - 1, 1),
                    e = n.length;
                  return Array.from({ length: t }, function (a, s) {
                    var i = t <= 1 ? e - 1 : Math.min(e - 1, Math.round((s / (t - 1)) * (e - 1)));
                    return { color: l(n[i]) };
                  });
                }),
                u = (0, i.EW)({
                  get: function () {
                    return s.sliderValue;
                  },
                  set: function (t) {
                    a('updateValue', t);
                  },
                }),
                r = function (t) {
                  a('change', t);
                },
                c = function () {
                  a('change', s.sliderValue);
                };
              return {
                __sfc: !0,
                props: s,
                emit: a,
                SEGMENT_COLORS: n,
                yorkYellowGradient: l,
                segments: o,
                value: u,
                onChange: r,
                clickSliderBtn: c,
              };
            },
          }),
        V = w,
        E = (0, v.A)(V, L, H, !1, null, '132dacef', null),
        P = E.exports,
        O = a(19246),
        W = a(22116),
        K = a(55569),
        G = {
          __name: 'PilotLightBrightness',
          props: { useMergedTitle: { type: Boolean, default: !1 } },
          setup: function (t) {
            var e = t,
              a = (0, i.EW)(function () {
                return { title: e.useMergedTitle ? '背光和运行指示灯亮度调节' : '指示灯亮度', showBottom: !0 };
              }),
              s = (0, d.I5)(c.Sh.PILOTLIGHTBRIGHTNESS, c.Hs.PILOTLIGHTBRIGHTNESS),
              n = s.status,
              l = s.options,
              o = s.changeStatusTemp,
              u = s.changeStatusThro,
              r = (0, d.I5)(c.Sh.PILOTLIGHTAUTOSWITCH, c.Hs.PILOTLIGHTAUTOSWITCH),
              p = r.supported,
              f = r.status,
              v = r.changeStatusThro,
              g = (0, i.EW)(function () {
                return null === p || void 0 === p ? void 0 : p.value;
              }),
              S = (0, i.EW)(function () {
                return '1' === (null === f || void 0 === f ? void 0 : f.value);
              }),
              C = (0, i.EW)(function () {
                return S.value ? K : W;
              }),
              m = (0, i.EW)(function () {
                var t = null === l || void 0 === l ? void 0 : l.value;
                return null !== t && void 0 !== t && t.length
                  ? t.filter(function (t) {
                      var e;
                      return !(
                        '0' === t.value &&
                        ((null !== (e = t.name) && void 0 !== e && e.includes('自动')) || 'Auto' === t.code)
                      );
                    })
                  : [];
              }),
              I = (0, i.EW)(function () {
                return m.value.length || 6;
              }),
              T = (0, i.EW)(function () {
                return m.value.length
                  ? m.value.map(function (t) {
                      return t.name || t.title || '';
                    })
                  : ['低', '中', '高'];
              }),
              _ = (0, i.EW)(function () {
                if (!m.value.length) return 0;
                var t = null === n || void 0 === n ? void 0 : n.value;
                if (S.value) return 0;
                var e = m.value.findIndex(function (e) {
                  return e.value === t;
                });
                return -1 === e ? 0 : e;
              }),
              k = (function () {
                var t = (0, y.A)(
                  (0, x.A)().m(function t() {
                    return (0, x.A)().w(function (t) {
                      while (1)
                        switch (t.n) {
                          case 0:
                            return (t.n = 1), v('1');
                          case 1:
                            (0, O.oi)(c.Sh.PILOTLIGHTAUTOSWITCH);
                          case 2:
                            return t.a(2);
                        }
                    }, t);
                  }),
                );
                return function () {
                  return t.apply(this, arguments);
                };
              })(),
              b = function (t) {
                if (m.value.length && m.value[t]) {
                  var e = m.value[t].value;
                  o(e);
                }
              },
              A = (function () {
                var t = (0, y.A)(
                  (0, x.A)().m(function t(e) {
                    var a;
                    return (0, x.A)().w(function (t) {
                      while (1)
                        switch (t.n) {
                          case 0:
                            if (m.value.length) {
                              t.n = 1;
                              break;
                            }
                            return t.a(2);
                          case 1:
                            if (m.value[e]) {
                              t.n = 2;
                              break;
                            }
                            return t.a(2);
                          case 2:
                            if (
                              ((a = m.value[e].value),
                              null === p ||
                                void 0 === p ||
                                !p.value ||
                                '1' !== (null === f || void 0 === f ? void 0 : f.value))
                            ) {
                              t.n = 4;
                              break;
                            }
                            return (t.n = 3), v('0');
                          case 3:
                            (0, O.oi)(c.Sh.PILOTLIGHTAUTOSWITCH);
                          case 4:
                            return (t.n = 5), u(a);
                          case 5:
                            (0, O.oi)(c.Sh.PILOTLIGHTBRIGHTNESS);
                          case 6:
                            return t.a(2);
                        }
                    }, t);
                  }),
                );
                return function (e) {
                  return t.apply(this, arguments);
                };
              })();
            return {
              __sfc: !0,
              props: e,
              textInfo: a,
              brightnessStatus: n,
              brightnessOptions: l,
              brightnessChangeStatusTemp: o,
              brightnessChangeStatusThro: u,
              hasAutoSwitch: p,
              autoStatus: f,
              autoChangeStatusThro: v,
              showAutoButton: g,
              isAuto: S,
              autoIcon: C,
              manualOptions: m,
              manualOptionsLength: I,
              sliderTips: T,
              sliderVal: _,
              toggleAuto: k,
              updateValue: b,
              onChange: A,
              JHKBaseCard: h.NV,
              LineControlslder: P,
            };
          },
        },
        N = G,
        U = (0, v.A)(N, A, B, !1, null, '2b7b691f', null),
        D = U.exports,
        M = function () {
          var t = this,
            e = t._self._c,
            a = t._self._setupProxy;
          return e(
            'div',
            [
              e(a.JHKBaseCard, {
                staticClass: 'pilot-light-card',
                attrs: { baseCardInfo: a.pilotLampInfo, multiple: '' },
                scopedSlots: t._u([
                  {
                    key: 'bottom',
                    fn: function () {
                      var s, n, i, l, o, u;
                      return [
                        e(
                          'div',
                          { staticClass: 'bottom-box' },
                          [
                            a.hasPilotAutoSwitch
                              ? e('div', { staticClass: 'slider-wrapper' }, [
                                  e('div', { staticClass: 'auto-button', on: { click: a.togglePilotAuto } }, [
                                    e('div', { staticClass: 'auto-icon-wrapper', class: { active: a.isPilotAuto } }, [
                                      e('img', { staticClass: 'auto-icon', attrs: { src: a.pilotAutoIcon } }),
                                    ]),
                                    e('div', { staticClass: 'auto-text' }, [t._v('自动')]),
                                  ]),
                                  e(
                                    'div',
                                    { staticClass: 'slider-col', class: { 'is-auto': a.isPilotAuto } },
                                    [
                                      e(a.BaseSliderApolar, {
                                        staticClass: 'slider-apolar',
                                        attrs: {
                                          value: +a.pilotBrightnessStatus || 1,
                                          min:
                                            +(null === (s = a.pilotBrightnessStatusInfo) || void 0 === s
                                              ? void 0
                                              : s.min) || 1,
                                          max:
                                            +(null === (n = a.pilotBrightnessStatusInfo) || void 0 === n
                                              ? void 0
                                              : n.max) || 100,
                                          step:
                                            +(null === (i = a.pilotBrightnessStatusInfo) || void 0 === i
                                              ? void 0
                                              : i.step) || 1,
                                          disabledSlider: a.isPilotAuto,
                                        },
                                        on: { updateValue: a.pilotUpdateValue, change: a.pilotBrightnessChange },
                                        scopedSlots: t._u(
                                          [
                                            {
                                              key: 'minValue',
                                              fn: function () {
                                                return [t._v(' ' + t._s(a.pilotLampInfo.sliderDesc[0]) + ' ')];
                                              },
                                              proxy: !0,
                                            },
                                            {
                                              key: 'maxValue',
                                              fn: function () {
                                                return [t._v(' ' + t._s(a.pilotLampInfo.sliderDesc[1]) + ' ')];
                                              },
                                              proxy: !0,
                                            },
                                          ],
                                          null,
                                          !1,
                                          520005046,
                                        ),
                                      }),
                                    ],
                                    1,
                                  ),
                                ])
                              : e(a.BaseSliderApolar, {
                                  staticClass: 'slider-apolar',
                                  attrs: {
                                    value: +a.pilotBrightnessStatus || 1,
                                    min:
                                      +(null === (l = a.pilotBrightnessStatusInfo) || void 0 === l ? void 0 : l.min) ||
                                      1,
                                    max:
                                      +(null === (o = a.pilotBrightnessStatusInfo) || void 0 === o ? void 0 : o.max) ||
                                      100,
                                    step:
                                      +(null === (u = a.pilotBrightnessStatusInfo) || void 0 === u ? void 0 : u.step) ||
                                      1,
                                  },
                                  on: { updateValue: a.pilotUpdateValue, change: a.pilotBrightnessChange },
                                  scopedSlots: t._u([
                                    {
                                      key: 'minValue',
                                      fn: function () {
                                        return [t._v(' ' + t._s(a.pilotLampInfo.sliderDesc[0]) + ' ')];
                                      },
                                      proxy: !0,
                                    },
                                    {
                                      key: 'maxValue',
                                      fn: function () {
                                        return [t._v(' ' + t._s(a.pilotLampInfo.sliderDesc[1]) + ' ')];
                                      },
                                      proxy: !0,
                                    },
                                  ]),
                                }),
                          ],
                          1,
                        ),
                      ];
                    },
                    proxy: !0,
                  },
                ]),
              }),
              e(a.JHKBaseCard, {
                staticClass: 'backlight-card',
                attrs: { baseCardInfo: a.backlightInfo, multiple: '' },
                scopedSlots: t._u([
                  {
                    key: 'bottom',
                    fn: function () {
                      var s, n, i, l, o, u;
                      return [
                        e(
                          'div',
                          { staticClass: 'bottom-box' },
                          [
                            a.hasBacklightAutoSwitch
                              ? e('div', { staticClass: 'slider-wrapper' }, [
                                  e('div', { staticClass: 'auto-button', on: { click: a.toggleBacklightAuto } }, [
                                    e(
                                      'div',
                                      { staticClass: 'auto-icon-wrapper', class: { active: a.isBacklightAuto } },
                                      [e('img', { staticClass: 'auto-icon', attrs: { src: a.backlightAutoIcon } })],
                                    ),
                                    e('div', { staticClass: 'auto-text' }, [t._v('自动')]),
                                  ]),
                                  e(
                                    'div',
                                    { staticClass: 'slider-col', class: { 'is-auto': a.isBacklightAuto } },
                                    [
                                      e(a.BaseSliderApolar, {
                                        staticClass: 'slider-apolar',
                                        attrs: {
                                          value: +a.backlightStatus || 1,
                                          min:
                                            +(null === (s = a.backlightStatusInfo) || void 0 === s ? void 0 : s.min) ||
                                            1,
                                          max:
                                            +(null === (n = a.backlightStatusInfo) || void 0 === n ? void 0 : n.max) ||
                                            100,
                                          step:
                                            +(null === (i = a.backlightStatusInfo) || void 0 === i ? void 0 : i.step) ||
                                            1,
                                          disabledSlider: a.isBacklightAuto,
                                        },
                                        on: { updateValue: a.backlightUpdateValue, change: a.backlightChange },
                                        scopedSlots: t._u(
                                          [
                                            {
                                              key: 'minValue',
                                              fn: function () {
                                                return [t._v(' ' + t._s(a.backlightInfo.sliderDesc[0]) + ' ')];
                                              },
                                              proxy: !0,
                                            },
                                            {
                                              key: 'maxValue',
                                              fn: function () {
                                                return [t._v(' ' + t._s(a.backlightInfo.sliderDesc[1]) + ' ')];
                                              },
                                              proxy: !0,
                                            },
                                          ],
                                          null,
                                          !1,
                                          1608122230,
                                        ),
                                      }),
                                    ],
                                    1,
                                  ),
                                ])
                              : e(a.BaseSliderApolar, {
                                  staticClass: 'slider-apolar',
                                  attrs: {
                                    value: +a.backlightStatus || 1,
                                    min: +(null === (l = a.backlightStatusInfo) || void 0 === l ? void 0 : l.min) || 1,
                                    max:
                                      +(null === (o = a.backlightStatusInfo) || void 0 === o ? void 0 : o.max) || 100,
                                    step:
                                      +(null === (u = a.backlightStatusInfo) || void 0 === u ? void 0 : u.step) || 1,
                                  },
                                  on: { updateValue: a.backlightUpdateValue, change: a.backlightChange },
                                  scopedSlots: t._u([
                                    {
                                      key: 'minValue',
                                      fn: function () {
                                        return [t._v(' ' + t._s(a.backlightInfo.sliderDesc[0]) + ' ')];
                                      },
                                      proxy: !0,
                                    },
                                    {
                                      key: 'maxValue',
                                      fn: function () {
                                        return [t._v(' ' + t._s(a.backlightInfo.sliderDesc[1]) + ' ')];
                                      },
                                      proxy: !0,
                                    },
                                  ]),
                                }),
                          ],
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
        J = [],
        R = function () {
          var t = this,
            e = t._self._c,
            a = t._self._setupProxy;
          return e('div', { staticClass: 'base-slider-container' }, [
            e('div', { staticClass: 'flex-spacearound-center content-info' }, [
              e(
                'div',
                { staticClass: 'min-value' },
                [
                  t._t('minValue', function () {
                    return [t._v(' ' + t._s(''.concat(t.min).concat(t.suffix)) + ' ')];
                  }),
                ],
                2,
              ),
              e(
                'div',
                { staticClass: 'slider-value' },
                [
                  e('van-slider', {
                    attrs: {
                      min: t.min,
                      max: t.max,
                      step: t.step,
                      'bar-height': '10px',
                      'active-color': 'transparent',
                      'inactive-color': 'transparent',
                      disabled: t.disabledSlider,
                    },
                    on: { 'drag-end': a.dragEnd, 'drag-start': a.dragStart, change: a.change },
                    scopedSlots: t._u([
                      {
                        key: 'button',
                        fn: function () {
                          return [
                            e('div', { staticClass: 'slider-thumb' }, [
                              e('span', { staticClass: 'grip' }),
                              e('span', { staticClass: 'grip' }),
                              e('span', { staticClass: 'grip' }),
                            ]),
                          ];
                        },
                        proxy: !0,
                      },
                    ]),
                    model: {
                      value: a.sliderValue,
                      callback: function (t) {
                        a.sliderValue = t;
                      },
                      expression: 'sliderValue',
                    },
                  }),
                  e('div', { staticClass: 'track-gradient', class: { disabled: t.disabledSlider } }),
                ],
                1,
              ),
              e(
                'div',
                { staticClass: 'max-value' },
                [
                  t._t('maxValue', function () {
                    return [t._v(' ' + t._s(''.concat(t.showMaxAddText).concat(t.max).concat(t.suffix)) + ' ')];
                  }),
                ],
                2,
              ),
            ]),
          ]);
        },
        F = [],
        Y = {
          __name: 'BaseSliderApolar',
          props: {
            min: { type: Number, default: 0 },
            max: { type: Number, default: 100 },
            step: { type: Number, default: 1 },
            suffix: { type: String, default: '' },
            showMinMaxBtn: { type: Boolean, default: !0 },
            value: { type: Number, default: 0, required: !0 },
            disabledSlider: { type: Boolean, default: !1 },
            disabledMinMaxBtn: { type: Boolean, default: !1 },
            showMaxAddText: { type: String, default: '' },
          },
          emits: ['updateValue', 'dragEnd', 'change'],
          setup: function (t, e) {
            var a = e.emit,
              s = t,
              n = (0, i.EW)({
                get: function () {
                  return s.value < s.min ? s.min : s.value > s.max ? s.max : s.value;
                },
                set: function (t) {
                  a('updateValue', t);
                },
              }),
              l = (0, i.KR)(!1),
              o = function (t) {
                l.value || a('change', t);
              },
              u = function () {
                l.value = !0;
              },
              r = function () {
                (l.value = !1), a('change', n.value);
              };
            return { __sfc: !0, props: s, emit: a, sliderValue: n, dragFlag: l, change: o, dragStart: u, dragEnd: r };
          },
        },
        z = Y,
        j = (0, v.A)(z, R, F, !1, null, '25becd26', null),
        q = j.exports,
        Q = {
          __name: 'BackAndPilotStepless',
          setup: function (t) {
            var e = { title: '指示灯亮度', sliderDesc: ['暗', '亮'], showBottom: !0 },
              a = (0, d.I5)(c.Sh.PILOTLIGHTBRIGHTNESS_STEPLESS, c.Hs.PILOTLIGHTBRIGHTNESS_STEPLESS),
              s = a.status,
              n = a.statusInfo,
              l = a.changeStatusTemp,
              o = a.changeStatusThro,
              u = (0, d.I5)(c.Sh.PILOTLIGHTAUTOSWITCH, c.Hs.PILOTLIGHTAUTOSWITCH),
              r = u.supported,
              p = u.status,
              f = u.changeStatusThro,
              v = (0, i.EW)(function () {
                return '1' === (null === p || void 0 === p ? void 0 : p.value);
              }),
              g = (0, i.EW)(function () {
                return v.value ? K : W;
              }),
              S = (function () {
                var t = (0, y.A)(
                  (0, x.A)().m(function t() {
                    var e;
                    return (0, x.A)().w(function (t) {
                      while (1)
                        switch (t.n) {
                          case 0:
                            return (e = v.value ? '0' : '1'), (t.n = 1), f(e);
                          case 1:
                            (0, O.oi)(c.Sh.PILOTLIGHTAUTOSWITCH);
                          case 2:
                            return t.a(2);
                        }
                    }, t);
                  }),
                );
                return function () {
                  return t.apply(this, arguments);
                };
              })(),
              C = function (t) {
                l(''.concat(t));
              },
              m = function (t) {
                o(''.concat(t));
              },
              I = { title: '背光亮度', sliderDesc: ['暗', '亮'], showBottom: !0 },
              T = (0, d.I5)(c.Sh.BACKLIGHT_STEPLESS, c.Hs.BACKLIGHT_STEPLESS),
              _ = T.status,
              k = T.statusInfo,
              b = T.changeStatusTemp,
              A = T.changeStatusThro,
              B = (0, d.I5)(c.Sh.BACKLIGHTAUTOSWITCH, c.Hs.BACKLIGHTAUTOSWITCH),
              L = B.supported,
              H = B.status,
              w = B.changeStatusThro,
              V = (0, i.EW)(function () {
                return '1' === (null === H || void 0 === H ? void 0 : H.value);
              }),
              E = (0, i.EW)(function () {
                return V.value ? K : W;
              }),
              P = (function () {
                var t = (0, y.A)(
                  (0, x.A)().m(function t() {
                    var e;
                    return (0, x.A)().w(function (t) {
                      while (1)
                        switch (t.n) {
                          case 0:
                            return (e = V.value ? '0' : '1'), (0, O.oi)(c.Sh.BACKLIGHTAUTOSWITCH), (t.n = 1), w(e);
                          case 1:
                            return t.a(2);
                        }
                    }, t);
                  }),
                );
                return function () {
                  return t.apply(this, arguments);
                };
              })(),
              G = function (t) {
                b(''.concat(t));
              },
              N = function (t) {
                A(''.concat(t));
              };
            return {
              __sfc: !0,
              pilotLampInfo: e,
              pilotBrightnessStatus: s,
              pilotBrightnessStatusInfo: n,
              pilotBrightnessChangeStatusTemp: l,
              pilotBrightnessChangeStatusThro: o,
              hasPilotAutoSwitch: r,
              pilotAutoStatus: p,
              pilotAutoChangeStatusThro: f,
              isPilotAuto: v,
              pilotAutoIcon: g,
              togglePilotAuto: S,
              pilotUpdateValue: C,
              pilotBrightnessChange: m,
              backlightInfo: I,
              backlightStatus: _,
              backlightStatusInfo: k,
              backlightChangeStatusTemp: b,
              backlightChangeStatusThro: A,
              hasBacklightAutoSwitch: L,
              backlightAutoStatus: H,
              backlightAutoChangeStatusThro: w,
              isBacklightAuto: V,
              backlightAutoIcon: E,
              toggleBacklightAuto: P,
              backlightUpdateValue: G,
              backlightChange: N,
              JHKBaseCard: h.NV,
              BaseSliderApolar: q,
            };
          },
        },
        X = Q,
        Z = (0, v.A)(X, M, J, !1, null, '0bba8472', null),
        $ = Z.exports,
        tt = {
          __name: 'LineController',
          setup: function (t) {
            var e = (0, l.Pj)(),
              a = function (t) {
                var a,
                  s = null === (a = e.state.deviceFunctions) || void 0 === a ? void 0 : a.functions;
                if (!s || !Array.isArray(s)) return !1;
                var n = s.some(function (e) {
                  return e && e.code === t;
                });
                return n;
              },
              s = (0, i.EW)(function () {
                return a(c.Hs.PILOTLIGHTBRIGHTNESS_STEPLESS);
              }),
              n = (0, i.EW)(function () {
                return a(c.Hs.KEYLOCK);
              }),
              u = (0, i.EW)(function () {
                return a(c.Hs.PILOTLIGHTBRIGHTNESS);
              }),
              r = (0, i.EW)(function () {
                return a(c.Hs.BACKLIGHTBRIGHTNESS);
              }),
              d = (0, i.EW)(function () {
                return a(c.Hs.TOUCHSOUNDSWITCH);
              });
            return {
              __sfc: !0,
              store: e,
              checkFunctionSupport: a,
              isSteplessMode: s,
              hasKeyLock: n,
              hasPilotLightBrightness: u,
              hasBackLightBrightness: r,
              hasTouchSound: d,
              NavBar: o.A,
              TouchSoundSwitch: S,
              KeyLock: b,
              PilotLightBrightness: D,
              BackAndPilotStepless: $,
            };
          },
        },
        et = tt,
        at = (0, v.A)(et, s, n, !1, null, null, null),
        st = at.exports;
    },
  },
]);
