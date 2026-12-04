'use strict';
(self['webpackChunkcentralAC_hitachi'] = self['webpackChunkcentralAC_hitachi'] || []).push([
  [159],
  {
    36232: function (e, t, a) {
      a.r(t),
        a.d(t, {
          default: function () {
            return Se;
          },
        });
      var o = function () {
          var e = this,
            t = e._self._c,
            a = e._self._setupProxy;
          return t(
            'div',
            { staticClass: 'timed-list-page', attrs: { id: 'timed_list_page' } },
            [
              t(
                'div',
                { staticClass: 'content' },
                [
                  t(a.NavBar, [e._v('定时列表')]),
                  t(
                    'div',
                    { staticClass: 'content-warp' },
                    [
                      e._l(a.data.quickTimedList, function (o) {
                        return t('div', { key: o.cloudTimerId }, [
                          t(
                            'div',
                            { staticClass: 'card-item' },
                            [
                              t(
                                a.BaseText,
                                {
                                  attrs: { rightType: 1, rightValue: a.quickTimed, isAllCornerRadius: !0 },
                                  on: {
                                    addTo: function (e) {
                                      return a.SelectTime(o);
                                    },
                                  },
                                },
                                [
                                  t('div', { attrs: { slot: 'left' }, slot: 'left' }, [
                                    t('span', { staticClass: 'left-name' }, [
                                      e._v(' ' + e._s(a.POWER_ON_OFF[a.powerStatus]) + ' '),
                                    ]),
                                  ]),
                                ],
                              ),
                            ],
                            1,
                          ),
                        ]);
                      }),
                      e._l(a.data.seniorTimedList, function (e) {
                        return t('div', { key: e.keyIndex, staticClass: 'warpper' }, [
                          t(
                            'div',
                            { staticClass: 'card-item' },
                            [
                              t(a.TimedCard, {
                                attrs: { timedObj: e, commands: a.data.commands },
                                on: {
                                  onChangeSwitch: a.onChangeSwitch,
                                  clickDeleteBtn: a.clickDeleteBtn,
                                  addTimeTask: a.addTimeTask,
                                  gotoEdit: a.gotoEdit,
                                },
                              }),
                            ],
                            1,
                          ),
                        ]);
                      }),
                    ],
                    2,
                  ),
                ],
                1,
              ),
              t(a.BottomButtonHisenseGreen, {
                staticClass: 'empty-back-btn',
                attrs: { 'button-name': '添加定时' },
                on: { bottomBtnClick: a.addTimeTask },
              }),
              t(
                a.PopUpSheet,
                {
                  attrs: { 'show-pop-up': a.data.showTimeSelect, isDefinedTop: !0, popKey: a.data.popKey },
                  on: {
                    onClickClose: function (e) {
                      a.data.showTimeSelect = !1;
                    },
                  },
                },
                [
                  t('div', { attrs: { slot: 'is-defined-top' }, slot: 'is-defined-top' }, [
                    t('div', { staticClass: 'title' }, [
                      t(
                        'span',
                        {
                          staticClass: 'title-left',
                          on: {
                            click: function (e) {
                              a.data.showTimeSelect = !1;
                            },
                          },
                        },
                        [e._v('取消')],
                      ),
                      t('span', { staticClass: 'title-center' }, [
                        e._v(' ' + e._s(a.POWER_ON_OFF[a.powerStatus]) + ' '),
                      ]),
                      t('span', { staticClass: 'title-right', on: { click: a.confirms } }, [e._v('确定')]),
                    ]),
                  ]),
                  t('div', { attrs: { slot: 'middle-content' }, slot: 'middle-content' }, [
                    t(
                      'div',
                      { staticClass: 'warper' },
                      [
                        t('van-picker', {
                          attrs: { columns: a.data.columns, 'visible-item-count': 5 },
                          on: { change: a.onTimeChange },
                          model: {
                            value: a.data.timePoint,
                            callback: function (t) {
                              e.$set(a.data, 'timePoint', t);
                            },
                            expression: 'data.timePoint',
                          },
                        }),
                      ],
                      1,
                    ),
                  ]),
                ],
              ),
              t(
                a.PopUpSheet,
                {
                  staticClass: 'time-add-card',
                  attrs: {
                    'show-pop-up': a.data.showTimeAdd,
                    isDefinedTop: !0,
                    showBottom: !1,
                    getContainer: '#timed_list_page',
                  },
                  on: { onClickClose: a.onClickCloseAdd },
                },
                [
                  t('div', { attrs: { slot: 'is-defined-top' }, slot: 'is-defined-top' }, [
                    t('div', { staticClass: 'title' }, [
                      t('span', { staticClass: 'title-left', on: { click: a.onClickCloseAdd } }, [e._v('取消')]),
                      t('span', { staticClass: 'title-center' }, [
                        e._v(' ' + e._s(a.data.isAdd ? '设置定时' : '编辑') + ' '),
                      ]),
                      t('span', { staticClass: 'title-right', on: { click: a.confirmsAdd } }, [e._v('保存')]),
                    ]),
                  ]),
                  t(
                    'div',
                    { staticClass: 'time-add-card-content', attrs: { slot: 'middle-content' }, slot: 'middle-content' },
                    [
                      a.data.showTimeAdd
                        ? t(a.TimeAddCard, {
                            ref: 'timeAddCardRef',
                            attrs: { isAdd: a.data.isAdd, editInfo: a.data.editInfo },
                          })
                        : e._e(),
                    ],
                    1,
                  ),
                ],
              ),
              t(
                'van-dialog',
                {
                  staticClass: 'dialog',
                  attrs: { 'show-cancel-button': '', 'confirm-button-color': '#17b7bd' },
                  on: {
                    confirm: function (e) {
                      return a.updateTimers(a.data.updateDataObj);
                    },
                  },
                  model: {
                    value: a.data.dialogVisible,
                    callback: function (t) {
                      e.$set(a.data, 'dialogVisible', t);
                    },
                    expression: 'data.dialogVisible',
                  },
                },
                [
                  t('div', { staticClass: 'dialog-cont font-14 text-light text-center' }, [
                    e._v(' ' + e._s(a.updateText) + ' '),
                  ]),
                ],
              ),
            ],
            1,
          );
        },
        i = [],
        n = a(7180),
        c = a(9217),
        r = a(24634),
        s =
          (a(76918),
          a(2008),
          a(50113),
          a(51629),
          a(74423),
          a(48598),
          a(44114),
          a(60739),
          a(18111),
          a(22489),
          a(20116),
          a(7588),
          a(33110),
          a(79432),
          a(26099),
          a(38781),
          a(21699),
          a(23500),
          a(57737)),
        d = a(62412),
        u = function () {
          var e = this,
            t = e._self._c,
            a = e._self._setupProxy;
          return t('ul', { staticClass: 'time-card-wrap' }, [
            t(
              'li',
              { staticClass: 'time-card-li', attrs: { 'data-type': '0' } },
              [
                t(
                  'van-swipe-cell',
                  {
                    scopedSlots: e._u([
                      {
                        key: 'right',
                        fn: function () {
                          return [t('div', { staticClass: 'removeBtn', on: { click: a.remove } }, [e._v('删除')])];
                        },
                        proxy: !0,
                      },
                    ]),
                  },
                  [
                    t('div', { staticClass: 'time-card', on: { click: a.oneself } }, [
                      t('div', { staticClass: 'left' }, [
                        t(
                          'div',
                          { staticClass: 'execute-action' },
                          [
                            a.actTime(0)
                              ? t('span', { staticClass: 'execute-action-title' }, [e._v(e._s(a.actTime(0)))])
                              : e._e(),
                            e._l(a.actTime(2), function (a, o) {
                              return t('div', { key: o, staticClass: 'execute-action-inner' }, [e._v(e._s(a))]);
                            }),
                          ],
                          2,
                        ),
                        t('div', { staticClass: 'timer-cycle-days' }, [
                          e._v(' ' + e._s(a.actTime(1)) + ' '),
                          t('span', { staticClass: 'time-divide' }, [e._v(e._s(a.timerCycleDays))]),
                        ]),
                      ]),
                      t('div', { staticClass: 'right' }, [
                        t('div', { class: a.state.showDiv ? 'img-hidden' : 'switch-img' }, [
                          t('img', {
                            staticClass: 'img',
                            attrs: { src: a.switchImg },
                            on: { click: a.onChangeSwitch },
                          }),
                        ]),
                      ]),
                    ]),
                  ],
                ),
              ],
              1,
            ),
          ]);
        },
        l = [],
        m = a(32362),
        p = a(23354),
        g = (a(28706), a(62062), a(61701), a(27495), a(25440), a(18819)),
        f = a(475),
        v = a.p + 'img/switch-off.479d6a43.png',
        y = a.p + 'img/switch-on.0bf6b2c2.png',
        b = a(7822),
        h = a(4426),
        T = a(52571),
        C = a(49220),
        j = {
          __name: 'TimedCard',
          props: {
            timedObj: {
              type: Object,
              default: function () {
                return {};
              },
            },
            commands: {
              type: Array,
              default: function () {
                return [];
              },
            },
          },
          emits: ['onChangeSwitch', 'clickDeleteBtn', 'addTimeTask'],
          setup: function (e, t) {
            var a = t.emit,
              o = e,
              i = (0, f.EW)(function () {
                var e = o.timedObj.timerCycleDays;
                if (1 === o.timedObj.timerCycle) return e;
                if ('1,2,3,4,5' === e) return '每周工作日';
                if ('6,7' === e) return '每周末';
                if ('1,2,3,4,5,6,7' === e) return '每天';
                var t = { 1: '一', 2: '二', 3: '三', 4: '四', 5: '五', 6: '六', 7: '日' },
                  a = (e.split(',') || []).map(function (e) {
                    return t[e];
                  });
                return '每周' + a.join('、');
              }),
              n = function (e) {
                var t,
                  a = '',
                  i = '',
                  n = [],
                  r = [],
                  s = JSON.parse(JSON.stringify(o.timedObj.timerCycleDetail));
                s &&
                  (1 === s.length &&
                    '0' ===
                      (null === (t = s[0]) ||
                      void 0 === t ||
                      null === (t = t.actions[0].params) ||
                      void 0 === t ||
                      null === (t = t.onAndOff) ||
                      void 0 === t
                        ? void 0
                        : t.value) &&
                    (s[0].seqNumber = 1),
                  s.forEach(function (e) {
                    var t;
                    if (0 === e.seqNumber)
                      (a = e.timePoint + a),
                        (i = '开启项'),
                        g.tV.forEach(function (t) {
                          var a,
                            o = e.actions.find(function (e) {
                              return (
                                e.command ===
                                (t.code === g.Wr.SetTemperature ? g.Ny.POWER || g.Wr.SetTemperature : t.code)
                              );
                            }),
                            i = '';
                          o &&
                            1 === Object.keys(null === o || void 0 === o ? void 0 : o.params).length &&
                            (i = null === (a = o.params[Object.keys(o.params)[0]]) || void 0 === a ? void 0 : a.value);
                          [g.Wr.SetVentilationWindSwitch, g.Wr.SetCleanerPower].includes(t.code) && '0' === i
                            ? C.log('not-handle')
                            : o && n.push(t.name);
                        });
                    else if (1 === e.seqNumber) {
                      var o,
                        s,
                        d = null === (o = a) || void 0 === o ? void 0 : o.split(':'),
                        u = null === (s = e.timePoint) || void 0 === s ? void 0 : s.split(':'),
                        l =
                          60 * (null === d || void 0 === d ? void 0 : d[0]) +
                            +(null === d || void 0 === d ? void 0 : d[1]) >=
                          60 * (null === u || void 0 === u ? void 0 : u[0]) +
                            +(null === u || void 0 === u ? void 0 : u[1]);
                      a = a
                        ? ''
                            .concat(a)
                            .concat(l ? '-次日' : '-')
                            .concat(e.timePoint)
                        : e.timePoint;
                      var m = '关闭项';
                      i && m ? (i = '开关项') : !i && m && (i = m),
                        !n.length &&
                          g.tV.forEach(function (t) {
                            var a,
                              o = e.actions.find(function (e) {
                                return (
                                  e.command ===
                                  (t.code === g.Wr.SetTemperature ? g.Ny.POWER || g.Wr.SetTemperature : t.code)
                                );
                              }),
                              i = '';
                            o &&
                              1 === Object.keys(null === o || void 0 === o ? void 0 : o.params).length &&
                              (i =
                                null === (a = o.params[Object.keys(o.params)[0]]) || void 0 === a ? void 0 : a.value);
                            [g.Wr.SetVentilationWindSwitch, g.Wr.SetCleanerPower].includes(t.code) && '1' === i
                              ? C.log('not-handle')
                              : o && n.push(t.name);
                          });
                    }
                    (c.actionStr = a),
                      e.actions.forEach(function (t) {
                        return (t.seqNumber = e.seqNumber);
                      }),
                      (null === (t = e.actions) || void 0 === t ? void 0 : t.length) > 0 &&
                        (r = [].concat((0, p.A)(r), (0, p.A)(e.actions)));
                  }),
                  r &&
                    r.forEach(function (e) {
                      if (Object.keys(c.resultMap).length > 0) {
                        var t = Object.keys(e.params)[0];
                        e.actValue = c.resultMap[e.command]
                          ? Object.keys(c.resultMap[e.command][t]).length > 0
                            ? c.resultMap[e.command][t][e.params[t].value]
                            : c.resultMap[e.command].displayTemplate.replace('${value}', e.params[t].value)
                          : '';
                      }
                    }),
                  (c.copyAction = r));
                return 1 === e ? a : 0 === e ? i : n;
              },
              c = (0, f.Kh)({
                startX: 0,
                endX: 0,
                showDiv: !1,
                resultMap: {},
                executeAction: '',
                copyAction: [],
                powerStatus: '',
                actionStr: '',
              }),
              r = function () {
                var e,
                  t = {},
                  a = ['${name}', '${suffix}', '${formula}', '${value.name}'],
                  i = ['name', 'suffix', 'formula', 'detail'];
                null === (e = o.commands) ||
                  void 0 === e ||
                  e.forEach(function (e) {
                    (t[e.code] = {}),
                      null === e ||
                        void 0 === e ||
                        e.attributes.forEach(function (o) {
                          if (((t[e.code][o.code] = {}), o && o.value instanceof Array))
                            o.value.forEach(function (n) {
                              var c = JSON.parse(JSON.stringify(o.displayTemplate));
                              a.forEach(function (e, t) {
                                c = 'detail' !== i[t] ? c.replace(e, o[i[t]]) : c.replace(e, n.name);
                              }),
                                'connector.device.command.SetVentilationWindSwitch' === e.code && (c += '新风'),
                                'connector.device.command.SetCleanerPower' === e.code && (c += '净化'),
                                (t[e.code][o.code][n.value] = c || '');
                            });
                          else {
                            var n = JSON.parse(JSON.stringify(o.displayTemplate));
                            a.forEach(function (e, t) {
                              n = n.replace(e, 'detail' !== i[t] ? o[i[t]] : o.name);
                            }),
                              (t[e.code] = (0, m.A)({ displayTemplate: n }, o.code, {}));
                          }
                        });
                  }),
                  (c.resultMap = t);
              },
              s = function () {
                r();
              };
            s();
            var d = (0, f.EW)(function () {
                return 1 === o.timedObj.timerStatus ? y : v;
              }),
              u = (0, b.Pj)(),
              l = function (e) {
                if ((e.stopPropagation(), u.getters.isNetDisconnected))
                  return (0, h.d1)({ brandTheme: 'york', message: '网络异常，请检查网络后重试' }), !1;
                var t = (0, T.A)(o.timedObj);
                (t.timerStatus = 1 === o.timedObj.timerStatus ? 0 : 1), a('onChangeSwitch', o.timedObj, c.actionStr);
              },
              j = function (e) {
                k(), e.stopPropagation(), a('clickDeleteBtn', o.timedObj);
              },
              S = function () {
                c.showDiv || a('gotoEdit', o.timedObj, c.copyAction, c.powerStatus), (c.showDiv = !1);
              },
              E = function (e) {
                c.startX = e.touches[0].clientX;
              },
              w = function (e) {
                (c.endX = e.changedTouches[0].clientX),
                  !c.showDiv && c.startX - c.endX > 60 && (k(), (c.showDiv = !0)),
                  c.showDiv && c.startX - c.endX < -60 && (k(), (c.showDiv = !1)),
                  (c.startX = 0),
                  (c.endX = 0);
              },
              k = function () {
                c.showDiv = !1;
              };
            return {
              __sfc: !0,
              props: o,
              timerCycleDays: i,
              actTime: n,
              state: c,
              commandsTrans: r,
              getCommands: s,
              switchImg: d,
              emit: a,
              store: u,
              onChangeSwitch: l,
              remove: j,
              oneself: S,
              touchStart: E,
              touchEnd: w,
              restSlide: k,
            };
          },
        },
        S = j,
        E = a(81656),
        w = (0, E.A)(S, u, l, !1, null, '0470e0f0', null),
        k = w.exports,
        _ = function () {
          var e = this,
            t = e._self._c,
            a = e._self._setupProxy;
          return t(
            'div',
            [
              t('div', { staticClass: 'setting-title' }, [e._v('开关设置')]),
              t(
                'div',
                { staticClass: 'open-button' },
                [
                  t(
                    a.BaseText,
                    {
                      attrs: {
                        rightType: 2,
                        leftValue: '定时开启',
                        isAllCornerRadius: !a.state.isOpen,
                        isTop: a.state.isOpen,
                      },
                    },
                    [
                      t(
                        'div',
                        { attrs: { slot: 'brand' }, slot: 'brand' },
                        [
                          t(a.SwitchGreen, {
                            attrs: { value: a.state.isOpen },
                            on: {
                              input: function (e) {
                                return a.openOperate(1);
                              },
                            },
                          }),
                        ],
                        1,
                      ),
                    ],
                  ),
                ],
                1,
              ),
              t(
                'div',
                {
                  directives: [{ name: 'show', rawName: 'v-show', value: a.state.isOpen, expression: 'state.isOpen' }],
                  staticClass: 'on-off-time-card',
                },
                [
                  t(
                    a.BaseText,
                    {
                      attrs: {
                        rightType: 2,
                        leftValue: '开启时间',
                        isAllCornerRadius: !a.state.isOpen,
                        isBottom: a.state.isOpen,
                      },
                      on: {
                        addTo: function (e) {
                          a.state.showOnTimeSelect = !a.state.showOnTimeSelect;
                        },
                      },
                    },
                    [
                      t('div', { attrs: { slot: 'brand' }, slot: 'brand' }, [
                        t('div', { staticClass: 'on-time', class: a.state.showOnTimeSelect ? 'on-time-expand' : '' }, [
                          e._v(' ' + e._s(a.state.onTime) + ' '),
                        ]),
                      ]),
                    ],
                  ),
                  a.state.showOnTimeSelect
                    ? t(
                        'div',
                        { staticClass: 'on-off-time' },
                        [
                          t('hr'),
                          t('van-datetime-picker', {
                            attrs: {
                              type: 'time',
                              'min-hour': 0,
                              'max-hour': 23,
                              'visible-item-count': 5,
                              'item-height': 35,
                              'show-toolbar': !1,
                            },
                            model: {
                              value: a.state.onTime,
                              callback: function (t) {
                                e.$set(a.state, 'onTime', t);
                              },
                              expression: 'state.onTime',
                            },
                          }),
                        ],
                        1,
                      )
                    : e._e(),
                ],
                1,
              ),
              a.state.commands.length && a.state.isOpen
                ? t(a.ExecuteType, {
                    ref: 'executeTypeTop',
                    attrs: { isAdd: a.props.isAdd, type: 0, commands: a.state.commands },
                    on: { executeModel: a.executeModel },
                  })
                : e._e(),
              t(
                'div',
                { class: a.state.isOpen ? 'close-button' : 'open-button' },
                [
                  t(
                    a.BaseText,
                    {
                      attrs: {
                        rightType: 2,
                        leftValue: '定时关闭',
                        isAllCornerRadius: !a.state.isClose,
                        isTop: a.state.isClose,
                      },
                    },
                    [
                      t(
                        'div',
                        { attrs: { slot: 'brand' }, slot: 'brand' },
                        [
                          t(a.SwitchGreen, {
                            attrs: { value: a.state.isClose },
                            on: {
                              input: function (e) {
                                return a.openOperate(0);
                              },
                            },
                          }),
                        ],
                        1,
                      ),
                    ],
                  ),
                ],
                1,
              ),
              t(
                'div',
                {
                  directives: [
                    { name: 'show', rawName: 'v-show', value: a.state.isClose, expression: 'state.isClose' },
                  ],
                  staticClass: 'on-off-time-card',
                },
                [
                  t(
                    a.BaseText,
                    {
                      attrs: {
                        rightType: 2,
                        leftValue: '关闭时间',
                        isAllCornerRadius: !a.state.isClose,
                        isBottom: a.state.isClose,
                      },
                      on: {
                        addTo: function (e) {
                          a.state.showOffTimeSelect = !a.state.showOffTimeSelect;
                        },
                      },
                    },
                    [
                      t('div', { attrs: { slot: 'brand' }, slot: 'brand' }, [
                        t('div', { staticClass: 'on-time', class: a.state.showOffTimeSelect ? 'on-time-expand' : '' }, [
                          e._v(' ' + e._s(a.state.offTime) + ' '),
                        ]),
                      ]),
                    ],
                  ),
                  a.state.showOffTimeSelect
                    ? t(
                        'div',
                        { staticClass: 'on-off-time' },
                        [
                          t('hr'),
                          t('van-datetime-picker', {
                            attrs: {
                              type: 'time',
                              'min-hour': 0,
                              'max-hour': 23,
                              'visible-item-count': 5,
                              'item-height': 35,
                              'show-toolbar': !1,
                            },
                            model: {
                              value: a.state.offTime,
                              callback: function (t) {
                                e.$set(a.state, 'offTime', t);
                              },
                              expression: 'state.offTime',
                            },
                          }),
                        ],
                        1,
                      )
                    : e._e(),
                ],
                1,
              ),
              a.state.commandBottom.length && a.state.isClose
                ? t(a.ExecuteType, {
                    ref: 'executeTypeBottom',
                    attrs: { isAdd: a.props.isAdd, type: 1, commands: a.state.commandBottom },
                    on: { executeModel: a.executeModel },
                  })
                : e._e(),
              t(
                'div',
                {
                  directives: [
                    {
                      name: 'show',
                      rawName: 'v-show',
                      value: a.state.isOpen || a.state.isClose,
                      expression: 'state.isOpen || state.isClose',
                    },
                  ],
                  staticClass: 'warp-content',
                },
                [
                  t('div', { staticClass: 'setting-title' }, [e._v('重复')]),
                  t(
                    'div',
                    { staticClass: 'on-off-radio-card' },
                    [
                      e._l(a.REPEATCHOISE, function (o, i) {
                        return t(
                          'div',
                          { key: 'base-text' + i },
                          [
                            t(
                              a.BaseText,
                              {
                                attrs: {
                                  rightType: o.rightType,
                                  leftValue: o.leftValue,
                                  isTop: o.isTop,
                                  isBottom: a.state.repeatType !== a.REPEATTYPE.CUSTOM && o.isBottom,
                                },
                                on: {
                                  addTo: function (e) {
                                    return a.settingRepeat(o.status);
                                  },
                                },
                              },
                              [
                                a.state.repeatType === o.status
                                  ? t('div', { attrs: { slot: 'brand' }, slot: 'brand' }, [
                                      t('img', { staticClass: 'img', attrs: { src: a.SELECTED_IMG } }),
                                    ])
                                  : e._e(),
                                t('div'),
                              ],
                            ),
                          ],
                          1,
                        );
                      }),
                      t('div'),
                      a.state.repeatType === a.REPEATTYPE.CUSTOM
                        ? t(
                            'div',
                            { staticClass: 'week-list' },
                            e._l(a.state.WEEKINFO, function (a, o) {
                              return t(
                                'div',
                                {
                                  key: 'week-list' + o,
                                  class: a.isSelect ? 'select-week' : 'week-title',
                                  on: {
                                    click: function (e) {
                                      a.isSelect = !a.isSelect;
                                    },
                                  },
                                },
                                [t('div', { staticClass: 'week-current' }, [e._v(e._s(a.name))])],
                              );
                            }),
                            0,
                          )
                        : e._e(),
                    ],
                    2,
                  ),
                ],
              ),
              t(
                a.PopUpSheet,
                {
                  staticClass: 'time-add-card',
                  attrs: {
                    'show-pop-up': a.state.showTimeDetail,
                    showBottom: !1,
                    isDefinedTop: !0,
                    getContainer: '#timed_list_page',
                  },
                  on: {
                    onClickClose: function (e) {
                      return a.onClickCloseDetail(1);
                    },
                  },
                },
                [
                  t('div', { attrs: { slot: 'is-defined-top' }, slot: 'is-defined-top' }, [
                    t('div', { staticClass: 'title' }, [
                      t(
                        'span',
                        {
                          staticClass: 'title-left',
                          on: {
                            click: function (e) {
                              return a.onClickCloseDetail(1);
                            },
                          },
                        },
                        [e._v('返回')],
                      ),
                      t('span', { staticClass: 'title-center' }, [e._v(e._s(a.state.detailTitle))]),
                      t('span', { staticClass: 'title-right' }),
                    ]),
                  ]),
                  t(
                    'div',
                    { staticClass: 'time-add-card-content', attrs: { slot: 'middle-content' }, slot: 'middle-content' },
                    e._l(a.state.executeList, function (o, i) {
                      return t(
                        'div',
                        { key: 'base-text' + i },
                        [
                          t(
                            a.BaseText,
                            {
                              attrs: {
                                rightType: o.rightType,
                                leftValue: o.leftValue,
                                isTop: o.isTop,
                                isBottom: a.state.repeatType !== a.REPEATTYPE.CUSTOM && o.isBottom,
                              },
                              on: {
                                addTo: function (e) {
                                  return a.settingDetail(o, 1);
                                },
                              },
                            },
                            [
                              a.state.currentDetail == o.status
                                ? t('div', { attrs: { slot: 'brand' }, slot: 'brand' }, [
                                    t('img', { staticClass: 'img', attrs: { src: a.SELECTED_IMG } }),
                                  ])
                                : e._e(),
                              t('div'),
                            ],
                          ),
                        ],
                        1,
                      );
                    }),
                    0,
                  ),
                ],
              ),
              t(
                a.PopUpSheet,
                {
                  staticClass: 'time-add-card',
                  attrs: {
                    'show-pop-up': a.state.showTimeDetailBottom,
                    showBottom: !1,
                    isDefinedTop: !0,
                    getContainer: '#timed_list_page',
                  },
                  on: {
                    onClickClose: function (e) {
                      return a.onClickCloseDetail(0);
                    },
                  },
                },
                [
                  t('div', { attrs: { slot: 'is-defined-top' }, slot: 'is-defined-top' }, [
                    t('div', { staticClass: 'title' }, [
                      t(
                        'span',
                        {
                          staticClass: 'title-left',
                          on: {
                            click: function (e) {
                              return a.onClickCloseDetail(0);
                            },
                          },
                        },
                        [e._v('返回')],
                      ),
                      t('span', { staticClass: 'title-center' }, [e._v(e._s(a.state.detailTitle))]),
                      t('span', { staticClass: 'title-right' }),
                    ]),
                  ]),
                  t(
                    'div',
                    { staticClass: 'time-add-card-content', attrs: { slot: 'middle-content' }, slot: 'middle-content' },
                    e._l(a.state.executeListBottom, function (o, i) {
                      return t(
                        'div',
                        { key: 'base-text' + i },
                        [
                          t(
                            a.BaseText,
                            {
                              attrs: {
                                rightType: o.rightType,
                                leftValue: o.leftValue,
                                isTop: o.isTop,
                                isBottom: a.state.repeatType !== a.REPEATTYPE.CUSTOM && o.isBottom,
                              },
                              on: {
                                addTo: function (e) {
                                  return a.settingDetail(o, 0);
                                },
                              },
                            },
                            [
                              a.state.currentDetailBottom == o.status
                                ? t('div', { attrs: { slot: 'brand' }, slot: 'brand' }, [
                                    t('img', { staticClass: 'img', attrs: { src: a.SELECTED_IMG } }),
                                  ])
                                : e._e(),
                              t('div'),
                            ],
                          ),
                        ],
                        1,
                      );
                    }),
                    0,
                  ),
                ],
              ),
            ],
            1,
          );
        },
        O = [],
        A = a(866),
        D = function () {
          var e = this,
            t = e._self._c,
            a = e._self._setupProxy;
          return t(
            'div',
            { staticClass: 'pop-up-container' },
            [
              t(
                'van-popup',
                {
                  key: e.popKey,
                  attrs: {
                    closeable: e.closeable,
                    round: '',
                    'close-icon': a.iconClose,
                    position: 'bottom',
                    'overlay-style': { backgroundColor: 'rgba(0, 0, 0, 0.6)' },
                    'get-container': e.getContainer,
                  },
                  on: { 'click-overlay': a.onClickOverlay, 'click-close-icon': a.onClickOverlay },
                  model: {
                    value: a.state.showPop,
                    callback: function (t) {
                      e.$set(a.state, 'showPop', t);
                    },
                    expression: 'state.showPop',
                  },
                },
                [
                  e.isDefinedTop
                    ? t('div', [e._t('is-defined-top')], 2)
                    : t('div', { staticClass: 'top' }, [
                        t('div', { staticClass: 'title' }, [e._v(e._s(e.functionName))]),
                      ]),
                  t('div', { staticClass: 'middle' }, [e._t('middle-content')], 2),
                  e.showBottom ? t('div', { staticClass: 'ios-safe-bottom' }) : e._e(),
                ],
              ),
            ],
            1,
          );
        },
        I = [],
        x = a.p + 'img/popover-close.a6936416.png',
        N = {
          __name: 'PopUpSheet',
          props: {
            showPopUp: { type: Boolean, default: !1 },
            functionName: { type: String, default: '' },
            popKey: { type: String, default: '1' },
            closeable: { type: Boolean, default: !1 },
            isDefinedTop: { type: Boolean, default: !1 },
            getContainer: { type: String, default: '#app' },
            showBottom: { type: Boolean, default: !0 },
          },
          emits: ['onClickClose'],
          setup: function (e, t) {
            var a = t.emit,
              o = e,
              i = (0, f.Kh)({ showPop: !1 });
            (0, f.wB)(
              function () {
                return o.showPopUp;
              },
              function (e) {
                i.showPop = e;
              },
            );
            var n = function () {
              a('onClickClose');
            };
            return { __sfc: !0, props: o, state: i, emit: a, onClickOverlay: n, iconClose: x };
          },
        },
        P = N,
        W = (0, E.A)(P, D, I, !1, null, '23ffbd68', null),
        M = W.exports,
        B = a.p + 'img/selected.4d09b617.png',
        q = function () {
          var e = this,
            t = e._self._c,
            a = e._self._setupProxy;
          return t('div', { class: a.getClass }, [
            t(
              'div',
              { staticClass: 'inner', on: { click: a.addTo } },
              [
                e._t('left', function () {
                  return [t('div', { staticClass: 'left-value' }, [e._v(e._s(e.leftValue))])];
                }),
                e.rightType ? e._e() : t('div', { staticClass: 'flex-spacebetween-center' }, [e._t('right')], 2),
                1 == e.rightType
                  ? t('div', { staticClass: 'right-multiple' }, [
                      t('span', [e._v(e._s(e.rightValue))]),
                      e.showArrow ? t('img', { staticClass: 'arrow-img', attrs: { src: a.rightArrowImg } }) : e._e(),
                    ])
                  : e._e(),
                2 == e.rightType ? t('div', [e._t('brand')], 2) : e._e(),
              ],
              2,
            ),
          ]);
        },
        L = [],
        R = (a(2892), a(44504)),
        V = {
          __name: 'BaseText',
          props: {
            leftValue: { type: String, default: '' },
            rightType: { type: Number, default: 0 },
            rightValue: { type: String, default: '' },
            showArrow: { type: Boolean, default: !0 },
            isTop: { type: Boolean, default: !1 },
            isBottom: { type: Boolean, default: !1 },
            identityTag: { type: String, default: '' },
            isAllCornerRadius: { type: Boolean, default: !1 },
          },
          emits: ['addTo'],
          setup: function (e, t) {
            var a = t.emit,
              o = e,
              i = (0, f.EW)(function () {
                return o.isTop
                  ? 'base-text-top'
                  : o.isBottom
                  ? 'base-text-bottom'
                  : o.isAllCornerRadius
                  ? 'base-text-radius'
                  : 'base-text';
              }),
              n = function () {
                a('addTo', o.identityTag);
              };
            return { __sfc: !0, emit: a, props: o, getClass: i, addTo: n, rightArrowImg: R };
          },
        },
        U = V,
        Y = (0, E.A)(U, q, L, !1, null, '7e524984', null),
        X = Y.exports,
        K = function () {
          var e = this,
            t = e._self._c,
            a = e._self._setupProxy;
          return t('div', { staticClass: 'command' }, [
            t('div', { staticClass: 'setting-title-execute' }, [e._v('执行')]),
            t(
              'div',
              { staticClass: 'command-name' },
              e._l(a.state.EXECUTECOMMOND, function (o, i) {
                return t(
                  'div',
                  {
                    key: e.type + i,
                    class: o.isSelect ? 'select' : 'no-select',
                    on: {
                      click: function (e) {
                        o.isSelect = !o.isSelect;
                      },
                    },
                  },
                  [t('div', { class: o.isSelect ? 'select-text' : 'no-select-text' }, [e._v(e._s(a.status + o.name))])],
                );
              }),
              0,
            ),
            e.type
              ? e._e()
              : t('div', [
                  a.showTitle ? t('div', { staticClass: 'setting-title-execute' }, [e._v('参数设置')]) : e._e(),
                  t('div', [
                    t(
                      'div',
                      { class: a.getClass },
                      e._l(a.showList, function (o, i) {
                        var n, c, r;
                        return t(
                          a.BaseText,
                          {
                            key: 'params' + i,
                            attrs: {
                              rightType: 1,
                              rightValue:
                                (null === (n = o.relatedInfo) || void 0 === n ? void 0 : n.rightValue) || '请选择',
                            },
                            on: {
                              addTo: function (e) {
                                return a.executeModel(o.relatedInfo);
                              },
                            },
                          },
                          [
                            t('div', { attrs: { slot: 'left' }, slot: 'left' }, [
                              t('span', { staticClass: 'left-name' }, [
                                e._v(
                                  e._s(
                                    (null === (c = o.relatedInfo) || void 0 === c ? void 0 : c.attributes) &&
                                      (null === (r = o.relatedInfo) ||
                                      void 0 === r ||
                                      null === (r = r.attributes[0]) ||
                                      void 0 === r
                                        ? void 0
                                        : r.name),
                                  ),
                                ),
                              ]),
                            ]),
                          ],
                        );
                      }),
                      1,
                    ),
                  ]),
                ]),
          ]);
        },
        z = [],
        H = a(49220),
        F = {
          __name: 'ExecuteType',
          props: {
            commands: {
              type: Array,
              default: function () {
                return [];
              },
            },
            type: { type: Number, default: 0 },
            isAdd: { type: Boolean, default: !0 },
          },
          emits: ['executeModel'],
          setup: function (e, t) {
            var a = t.expose,
              o = t.emit,
              i = e,
              n = g.tV,
              c = JSON.parse(JSON.stringify(g.tV)),
              r = (0, f.Kh)({ EXECUTECOMMOND: i.type ? n : c }),
              s = (0, f.EW)(function () {
                return r.EXECUTECOMMOND.filter(function (e) {
                  return e.isSelect;
                });
              }),
              d = (0, f.EW)(function () {
                return i.type ? '关闭' : '开启';
              }),
              u = function () {
                m();
              },
              l = function () {
                return r;
              },
              m = function () {
                r.EXECUTECOMMOND.forEach(function (e) {
                  var t,
                    a,
                    o =
                      null === (t = i.commands) || void 0 === t
                        ? void 0
                        : t.find(function (t) {
                            return (
                              t.code === (e.code === g.Wr.SetTemperature ? g.Ny.POWER || g.Wr.SetTemperature : e.code)
                            );
                          });
                  o
                    ? (e.relatedInfo =
                        null === (a = i.commands) || void 0 === a
                          ? void 0
                          : a.find(function (t) {
                              return e.realtedCode.includes(t.code);
                            }))
                    : (e.relatedInfo = {});
                }),
                  (r.EXECUTECOMMOND = r.EXECUTECOMMOND.filter(function (e) {
                    return e.isShow;
                  }));
              };
            a({ handlers: u, getData: l });
            var p = (0, f.EW)(function () {
                return r.EXECUTECOMMOND.filter(function (e) {
                  return e.isSelect;
                }).length;
              }),
              v = (0, f.EW)(function () {
                var e = r.EXECUTECOMMOND.filter(function (e) {
                  return e.isSelect;
                }).length;
                return 'base-text-warp-' + (1 === e ? 1 : 3);
              }),
              y = function () {
                r.EXECUTECOMMOND.forEach(function (e) {
                  return (e.isSelect = e.code === g.Wr.SetTemperature);
                }),
                  H.log(i.commands),
                  r.EXECUTECOMMOND.forEach(function (e) {
                    var t,
                      a,
                      o =
                        null === (t = i.commands) || void 0 === t
                          ? void 0
                          : t.find(function (t) {
                              return (
                                t.code === (e.code === g.Wr.SetTemperature ? g.Ny.POWER || g.Wr.SetTemperature : e.code)
                              );
                            });
                    o
                      ? ((e.isShow = !0),
                        o.rightValue
                          ? ((e.isSelect = !0),
                            !i.type &&
                              [g.Wr.SetVentilationWindSwitch, g.Wr.SetCleanerPower].includes(o.code) &&
                              '0' === o.status &&
                              (e.isSelect = !1),
                            i.type &&
                              [g.Wr.SetVentilationWindSwitch, g.Wr.SetCleanerPower].includes(o.code) &&
                              '1' === o.status &&
                              (e.isSelect = !1))
                          : (e.isSelect = !1),
                        (e.relatedInfo =
                          null === (a = i.commands) || void 0 === a
                            ? void 0
                            : a.find(function (t) {
                                return e.realtedCode.includes(t.code);
                              })))
                      : ((e.isShow = !1), (e.relatedInfo = {}), (e.isSelect = !1));
                  });
                var e = i.commands.find(function (e) {
                  return e.code === g.Ny.POWER;
                });
                i.type && !i.isAdd && null !== e && void 0 !== e && e.rightValue && (r.EXECUTECOMMOND[0].isSelect = !0),
                  i.isAdd &&
                    r.EXECUTECOMMOND.forEach(function (e) {
                      return (e.isSelect = e.code === g.Wr.SetTemperature);
                    }),
                  (r.EXECUTECOMMOND = r.EXECUTECOMMOND.filter(function (e) {
                    return e.isShow;
                  }));
              };
            y();
            var b = function (e) {
              (e.isTop = !i.type), o('executeModel', e);
            };
            return (
              (0, f.xo)(function () {
                r.EXECUTECOMMOND.forEach(function (e) {
                  return (e.isSelect = e.code === g.Wr.SetTemperature);
                });
              }),
              {
                __sfc: !0,
                executedBottom: n,
                executedTop: c,
                props: i,
                state: r,
                showList: s,
                status: d,
                handlers: u,
                getData: l,
                setValue: m,
                showTitle: p,
                getClass: v,
                init: y,
                emit: o,
                executeModel: b,
                BaseText: X,
                EXECUTECOMMOND: g.tV,
              }
            );
          },
        },
        G = F,
        $ = (0, E.A)(G, K, z, !1, null, '6863732f', null),
        J = $.exports,
        Q = function () {
          var e = this,
            t = e._self._c,
            a = e._self._setupProxy;
          return t('van-switch', {
            staticClass: 'green',
            attrs: { value: e.value, 'active-color': '#13BDC0', 'inactive-color': '#E5E5E5', size: '5vw' },
            on: { input: a.onInput },
          });
        },
        Z = [],
        ee = {
          __name: 'SwitchGreen',
          props: { value: { type: Boolean, default: !1 } },
          emits: ['input'],
          setup: function (e, t) {
            var a = t.emit,
              o = function (e) {
                a('input', e);
              };
            return { __sfc: !0, emit: a, onInput: o };
          },
        },
        te = ee,
        ae = (0, E.A)(te, Q, Z, !1, null, '1ea4a6ce', null),
        oe = ae.exports,
        ie = a(83071),
        ne = {
          __name: 'TimeAddCard',
          props: {
            timedObj: {
              type: Object,
              default: function () {
                return {};
              },
            },
            showTimeAdd: { type: Boolean, default: !1 },
            editInfo: {
              type: Object,
              default: function () {
                return {};
              },
            },
            isAdd: { type: Boolean, default: !0 },
          },
          setup: function (e, t) {
            var a = t.expose,
              o = e,
              i = (0, f.KR)(null),
              n = (0, f.KR)(null),
              s = (0, f.Kh)({
                powerStatus: g.Md.MIX,
                onTime: (0, g.Ln)(),
                offTime: (0, g.Ln)(),
                showOnTimeSelect: !1,
                showOffTimeSelect: !1,
                repeatType: g.Q2.ONLYONE,
                showTimeDetail: !1,
                showTimeDetailBottom: !1,
                executeList: [],
                executeListBottom: [],
                currentDetail: '',
                currentDetailBottom: '',
                detailTitle: '',
                WEEKINFO: g.lA,
                commands: [],
                conflictCommands: [],
                tempPowerInfo: {},
                isClose: !1,
                isOpen: !1,
                commandBottom: [],
              }),
              d = function (e) {
                e ? (s.isOpen = !s.isOpen) : (s.isClose = !s.isClose);
              },
              u = function () {
                var e, t, a;
                if (1 === o.editInfo.timerCycle) s.repeatType = g.Q2.ONLYONE;
                else if (o.editInfo.timerCycleDays === g.gM.ALLWEEK) s.repeatType = g.Q2.EVERYDAY;
                else if (o.editInfo.timerCycleDays === g.gM.RESTDAY) s.repeatType = g.Q2.RESTDAT;
                else if (o.editInfo.timerCycleDays === g.gM.WORKDAY) s.repeatType = g.Q2.WORKDAY;
                else {
                  s.repeatType = g.Q2.CUSTOM;
                  var i = o.editInfo.timerCycleDays.split(',');
                  s.WEEKINFO.forEach(function (e, t) {
                    e.isSelect = i.includes(t + 1 + '');
                  });
                }
                if (
                  ((s.powerStatus = o.editInfo.powerStatus),
                  (null === (e = o.editInfo.timerCycleDetail) || void 0 === e ? void 0 : e.length) > 1)
                )
                  (s.powerStatus = g.Md.MIX),
                    (s.onTime = o.editInfo.timerCycleDetail[0].timePoint),
                    (s.offTime = o.editInfo.timerCycleDetail[1].timePoint);
                else {
                  var n,
                    c,
                    r = null === (n = o.editInfo.timerCycleDetail[0]) || void 0 === n ? void 0 : n.seqNumber;
                  r
                    ? (s.offTime = o.editInfo.timerCycleDetail[0].timePoint)
                    : (s.onTime = o.editInfo.timerCycleDetail[0].timePoint),
                    '0' ===
                      (null === (c = o.editInfo) ||
                      void 0 === c ||
                      null === (c = c.timerCycleDetail[0]) ||
                      void 0 === c ||
                      null === (c = c.actions[0]) ||
                      void 0 === c ||
                      null === (c = c.params) ||
                      void 0 === c ||
                      null === (c = c.onAndOff) ||
                      void 0 === c
                        ? void 0
                        : c.value) &&
                      ((s.offTime = o.editInfo.timerCycleDetail[0].timePoint), (s.onTime = (0, g.Ln)()));
                }
                var d = null === (t = o.editInfo) || void 0 === t ? void 0 : t.actionCopy;
                1 === d.length &&
                  '0' ===
                    (null === (a = d[0].params) || void 0 === a || null === (a = a.onAndOff) || void 0 === a
                      ? void 0
                      : a.value) &&
                  (d[0].seqNumber = 1),
                  s.commands.forEach(function (e) {
                    var t, a;
                    (e.rightValue =
                      null === d ||
                      void 0 === d ||
                      null ===
                        (t = d.filter(function (e) {
                          return 0 === (null === e || void 0 === e ? void 0 : e.seqNumber);
                        })) ||
                      void 0 === t ||
                      null ===
                        (t = t.find(function (t) {
                          return t.command === e.code;
                        })) ||
                      void 0 === t
                        ? void 0
                        : t.actValue),
                      (e.params =
                        null === d ||
                        void 0 === d ||
                        null ===
                          (a = d.filter(function (e) {
                            return 0 === (null === e || void 0 === e ? void 0 : e.seqNumber);
                          })) ||
                        void 0 === a ||
                        null ===
                          (a = a.find(function (t) {
                            return t.command === e.code;
                          })) ||
                        void 0 === a
                          ? void 0
                          : a.params);
                    var o = e.params;
                    o &&
                      Object.keys(o).map(function (t) {
                        (e.currentStatus = o[t].value), (e.status = e.currentStatus);
                      });
                  }),
                  s.commandBottom.forEach(function (e) {
                    var t, a;
                    (e.rightValue =
                      null === d ||
                      void 0 === d ||
                      null ===
                        (t = d.filter(function (e) {
                          return 1 === (null === e || void 0 === e ? void 0 : e.seqNumber);
                        })) ||
                      void 0 === t ||
                      null ===
                        (t = t.find(function (t) {
                          return t.command === e.code;
                        })) ||
                      void 0 === t
                        ? void 0
                        : t.actValue),
                      (e.params =
                        null === d ||
                        void 0 === d ||
                        null ===
                          (a = d.filter(function (e) {
                            return 1 === (null === e || void 0 === e ? void 0 : e.seqNumber);
                          })) ||
                        void 0 === a ||
                        null ===
                          (a = a.find(function (t) {
                            return t.command === e.code;
                          })) ||
                        void 0 === a
                          ? void 0
                          : a.params);
                    var o = e.params;
                    o &&
                      Object.keys(o).map(function (t) {
                        (e.currentStatus = o[t].value), (e.status = e.currentStatus);
                      });
                  }),
                  (null === d || void 0 === d
                    ? void 0
                    : d.filter(function (e) {
                        return 0 === (null === e || void 0 === e ? void 0 : e.seqNumber);
                      }).length) && (s.isOpen = !0),
                  (null === d || void 0 === d
                    ? void 0
                    : d.filter(function (e) {
                        return 1 === (null === e || void 0 === e ? void 0 : e.seqNumber);
                      }).length) && (s.isClose = !0);
              },
              l = function () {
                return s.isOpen && (s.topInfo = i.value.getData()), s.isClose && (s.bottomInfo = n.value.getData()), s;
              };
            a({ getCloudTimeData: l });
            var p = function (e) {
                s.repeatType = e;
              },
              v = function (e, t) {
                t
                  ? (i.value.handlers(),
                    (s.currentDetail = e.status),
                    s.commands.forEach(function (t) {
                      t.code === e.code &&
                        ((t.rightValue = e.leftValue),
                        (t.currentStatus = e.status),
                        (t.params = (0, m.A)({}, e.codeInner, { value: e.status })));
                    }))
                  : (n.value.handlers(),
                    (s.currentDetailBottom = e.status),
                    s.commandBottom.forEach(function (t) {
                      t.code === e.code &&
                        ((t.rightValue = e.leftValue),
                        (t.currentStatus = e.status),
                        (t.params = (0, m.A)({}, e.codeInner, { value: e.status })));
                    })),
                  y(t);
              },
              y = function (e) {
                e ? (s.showTimeDetail = !1) : (s.showTimeDetailBottom = !1);
              },
              b = function (e, t) {
                var a = ['${name}', '${value}', '${suffix}', '${formula}', '${value.name}'],
                  o = ['name', 'value', 'suffix', 'formula', 'detail'],
                  i = JSON.parse(JSON.stringify(e.displayTemplate));
                return (
                  a.forEach(function (a, n) {
                    var c = 'suffix' === o[n] ? ' ' + e[o[n]] : e[o[n]];
                    i = i.replace(a, 'detail' !== o[n] ? c : e.value[t].name);
                  }),
                  i
                );
              },
              h = function () {
                for (
                  var e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
                    t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
                    a = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
                    o = [],
                    i = e;
                  i <= t;
                  i += a
                )
                  o.push({ value: i, name: i });
                return o;
              },
              T = function () {
                s.WEEKINFO.forEach(function (e) {
                  e.isSelect = !1;
                }),
                  (s.isOpen = !1),
                  (s.isClose = !1);
              },
              C = function (e, t) {
                (s.currentDetail = ''), (s.currentDetailBottom = '');
                var a = null === e || void 0 === e ? void 0 : e.attributes[0];
                if (
                  ((s.detailTitle = '设置' + (null === a || void 0 === a ? void 0 : a.name)),
                  'string' == typeof a.value)
                ) {
                  a.displayTemplate = a.displayTemplate.replace('${value}', '${value.name}');
                  var o = (0, g.RC)(a.value),
                    i = o.min,
                    n = o.max;
                  a.value = h(i, n, +a.step || 10);
                }
                var c =
                  null === a || void 0 === a
                    ? void 0
                    : a.value.map(function (t, o) {
                        var i = b(a, o);
                        return {
                          leftValue: i,
                          isTop: !o,
                          isBottom: (null === a || void 0 === a ? void 0 : a.value.length) === o + 1,
                          rightType: 2,
                          status: t.value,
                          code: e.code,
                          codeInner: a.code,
                        };
                      });
                if (t) return c;
                var r = e.params;
                e.currentStatus &&
                  r &&
                  Object.keys(r).map(function (t) {
                    e.currentStatus = r[t].value;
                  }),
                  e.isTop
                    ? ((s.showTimeDetail = !0), (s.executeList = c), (s.currentDetail = e.currentStatus))
                    : ((s.showTimeDetailBottom = !0),
                      (s.executeListBottom = c),
                      (s.currentDetailBottom = e.currentStatus));
              },
              j = (function () {
                var e = (0, r.A)(
                  (0, c.A)().m(function e() {
                    var t, a, i, n, r, d, l, m, p, f, v, y;
                    return (0, c.A)().w(function (e) {
                      while (1)
                        switch (e.n) {
                          case 0:
                            return (
                              (n = A.Ay.data.accountInfo),
                              (r =
                                null !==
                                  (t =
                                    null === (a = A.Ay.data) ||
                                    void 0 === a ||
                                    null === (a = a.deviceInfo) ||
                                    void 0 === a
                                      ? void 0
                                      : a.detail) && void 0 !== t
                                  ? t
                                  : {}),
                              (d = r.deviceId),
                              (l = r.partner),
                              (m = {
                                accessToken: A.Ay.data.accountInfo.token,
                                header: { messageId: 'cloundTime' + Date.now() },
                                payload: {
                                  sourceType: 20,
                                  partner: null === l || void 0 === l ? void 0 : l.id,
                                  customerId: null === n || void 0 === n ? void 0 : n.customerId,
                                  deviceId: d,
                                },
                              }),
                              (e.n = 1),
                              (0, ie.uO)(m)
                            );
                          case 1:
                            (p = e.v),
                              'SUCCESS' ===
                                (null === (i = p.data) || void 0 === i || null === (i = i.payload) || void 0 === i
                                  ? void 0
                                  : i.status) &&
                                ((s.commands =
                                  null === (f = p.data) || void 0 === f || null === (f = f.payload) || void 0 === f
                                    ? void 0
                                    : f.commands),
                                (s.tempPowerInfo = s.commands.find(function (e) {
                                  return e.code === g.Ny.POWER;
                                })),
                                (s.conflictCommands =
                                  null === (v = p.data) || void 0 === v || null === (v = v.payload) || void 0 === v
                                    ? void 0
                                    : v.conflictCommands),
                                (s.commandBottom = JSON.parse(
                                  JSON.stringify(
                                    null === (y = p.data) || void 0 === y || null === (y = y.payload) || void 0 === y
                                      ? void 0
                                      : y.commands,
                                  ),
                                )),
                                T(),
                                !o.isAdd && u());
                          case 2:
                            return e.a(2);
                        }
                    }, e);
                  }),
                );
                return function () {
                  return e.apply(this, arguments);
                };
              })();
            return (
              j(),
              {
                __sfc: !0,
                props: o,
                executeTypeTop: i,
                executeTypeBottom: n,
                state: s,
                openOperate: d,
                setEditInfo: u,
                getCloudTimeData: l,
                settingRepeat: p,
                settingDetail: v,
                onClickCloseDetail: y,
                replaceText: b,
                computedStep: h,
                init: T,
                executeModel: C,
                getCommands: j,
                PopUpSheet: M,
                SELECTED_IMG: B,
                BaseText: X,
                ExecuteType: J,
                SwitchGreen: oe,
                WEEKINFO: g.lA,
                REPEATCHOISE: g.f5,
                REPEATTYPE: g.Q2,
              }
            );
          },
        },
        ce = ne,
        re = (0, E.A)(ce, _, O, !1, null, 'df2c7f40', null),
        se = re.exports,
        de = function () {
          var e = this,
            t = e._self._c,
            a = e._self._setupProxy;
          return t('div', { staticClass: 'bottom-button' }, [
            t(
              'div',
              {
                staticClass: 'button-box',
                class: { 'disable-opacity': e.isDisable, 'button-box-white': e.showWhiteColor },
                on: {
                  click: function (e) {
                    return e.stopPropagation(), a.emit('bottomBtnClick');
                  },
                },
              },
              [
                t(
                  'div',
                  {
                    staticClass: 'button-name',
                    class: { 'button-name-black': e.showWhiteColor, 'disable-opacity': e.isDisable },
                  },
                  [e._v(' ' + e._s(e.buttonName) + ' ')],
                ),
              ],
            ),
            t('div', { staticClass: 'ios-safe-bottom' }),
          ]);
        },
        ue = [],
        le = {
          __name: 'BottomButtonHisenseGreen',
          props: {
            buttonName: { type: String, default: '' },
            isDisable: { type: Boolean, default: !1 },
            showWhiteColor: { type: Boolean, default: !1 },
          },
          emits: ['bottomBtnClick'],
          setup: function (e, t) {
            var a = t.emit;
            return { __sfc: !0, emit: a };
          },
        },
        me = le,
        pe = (0, E.A)(me, de, ue, !1, null, null, null),
        ge = pe.exports,
        fe = {
          pagetype: '',
          curpageid: '',
          curpagename: '',
          groupid: '',
          groupname: '常用功能',
          columnid: '',
          columnname: '',
          objecttype: '',
          objectid: '',
          objectname: '',
        },
        ve = 24,
        ye = {
          AWAYHOMESWITCH: {
            pagetype: ve,
            curpageid: '',
            curpagename: '空调智控首页',
            groupid: '',
            groupname: '附加功能',
            columnid: '',
            columnname: '',
            objecttype: '',
            objectid: 'lj',
            objectname: '离家',
          },
          VENTILATIONWINDSWITCH: {
            pagetype: ve,
            curpageid: '',
            curpagename: '空调智控首页',
            groupid: '',
            groupname: '附加功能',
            columnid: '',
            columnname: '',
            objecttype: '',
            objectid: 'xf',
            objectname: '新风',
          },
          FILTER_TOCLEANED: {
            pagetype: ve,
            curpageid: '',
            curpagename: '空调智控首页',
            groupid: '',
            groupname: '状态区域',
            columnid: '',
            columnname: '',
            objecttype: '',
            objectid: 'lwdqx',
            objectname: '滤网待清洗',
          },
          DEVICE_FAULT: {
            pagetype: ve,
            curpageid: '',
            curpagename: '空调智控首页',
            groupid: '',
            groupname: '状态区域',
            columnid: '',
            columnname: '',
            objecttype: '',
            objectid: 'sbgz',
            objectname: '设备故障',
          },
          POWER_ONOFF: {
            pagetype: ve,
            curpageid: '',
            curpagename: '空调智控首页',
            groupid: '',
            groupname: '常用功能',
            columnid: '',
            columnname: '',
            objecttype: '',
            objectid: 'power',
            objectname: '开关机',
          },
          TIMING: {
            pagetype: ve,
            curpageid: '',
            curpagename: '空调智控首页',
            groupid: '',
            groupname: '常用功能',
            columnid: '',
            columnname: '',
            objecttype: '',
            objectid: 'time',
            objectname: '定时',
          },
          TEMPERATURE: {
            pagetype: ve,
            curpageid: '',
            curpagename: '空调智控首页',
            groupid: '',
            groupname: '常用功能',
            columnid: '',
            columnname: '',
            objecttype: '',
            objectid: 'temperature',
            objectname: '温度',
          },
          WINDSPEED: {
            pagetype: ve,
            curpageid: '',
            curpagename: '空调智控首页',
            groupid: '',
            groupname: '常用功能',
            columnid: '',
            columnname: '',
            objecttype: '',
            objectid: 'windspeed',
            objectname: '风速',
          },
          MODE: {
            pagetype: ve,
            curpageid: '',
            curpagename: '空调智控首页',
            groupid: '',
            groupname: '常用功能',
            columnid: '',
            columnname: '',
            objecttype: '',
            objectid: 'mode',
            objectname: '模式',
          },
          RESET: {
            pagetype: ve,
            curpageid: '',
            curpagename: '空调滤网页面',
            groupid: '',
            groupname: '一键复位',
            columnid: '',
            columnname: '',
            objecttype: '',
            objectid: 'yjfw',
            objectname: '一键复位',
          },
          REPAIR: {
            pagetype: ve,
            curpageid: '',
            curpagename: '故障排除页面',
            groupid: '',
            groupname: '一键报修',
            columnid: '',
            columnname: '',
            objecttype: '',
            objectid: 'yjbx',
            objectname: '一键报修',
          },
          REMOVE_FAULT: {
            pagetype: ve,
            curpageid: '',
            curpagename: '故障排除页面',
            groupid: '',
            groupname: '客服电话',
            columnid: '',
            columnname: '',
            objecttype: '',
            objectid: 'kfdh',
            objectname: '400-620-6607',
          },
          UNBIND: {
            pagetype: ve,
            curpageid: '',
            curpagename: '空调机组设备管理页',
            groupid: '',
            groupname: '解除绑定',
            columnid: '',
            columnname: '',
            objecttype: '',
            objectid: 'jcbd',
            objectname: '解除绑定',
          },
          RESEARCH: {
            pagetype: ve,
            curpageid: '',
            curpagename: '空调机组设备管理页',
            groupid: '',
            groupname: '重新搜索',
            columnid: '',
            columnname: '',
            objecttype: '',
            objectid: 'cxss',
            objectname: '重新搜索',
          },
          UPWIND_AND_DOWNWIND: {
            pagetype: ve,
            curpageid: '',
            curpagename: '空调智控首页',
            groupid: '',
            groupname: '常用功能',
            columnid: '',
            columnname: '',
            objecttype: '',
            objectid: 'sxf',
            objectname: '上下风',
          },
          D3_AIR_SUPPLY: {
            pagetype: ve,
            curpageid: '',
            curpagename: '空调智控首页',
            groupid: '',
            groupname: '常用功能',
            columnid: '',
            columnname: '',
            objecttype: '',
            objectid: 'tdsf',
            objectname: '3D送风',
          },
          CYF: {
            pagetype: ve,
            curpageid: '',
            curpagename: '空调智控首页',
            groupid: '',
            groupname: '常用功能',
            columnid: '',
            columnname: '',
            objecttype: '',
            objectid: 'cyf',
            objectname: '超远风',
          },
          LEFT_AND_RIGHT_WINDS: {
            pagetype: ve,
            curpageid: '',
            curpagename: '空调智控首页',
            groupid: '',
            groupname: '常用功能',
            columnid: '',
            columnname: '',
            objecttype: '',
            objectid: 'zyf',
            objectname: '左右风',
          },
          ENERGY_CONSERVATION: {
            pagetype: ve,
            curpageid: '',
            curpagename: '空调智控首页',
            groupid: '',
            groupname: '附加功能',
            columnid: '',
            columnname: '',
            objecttype: '',
            objectid: 'jngn',
            objectname: '节能',
          },
          MUTE: {
            pagetype: ve,
            curpageid: '',
            curpagename: '空调智控首页',
            groupid: '',
            groupname: '附加功能',
            columnid: '',
            columnname: '',
            objecttype: '',
            objectid: 'jygn',
            objectname: '静音',
          },
          SLEEP: {
            pagetype: ve,
            curpageid: '',
            curpagename: '空调智控首页',
            groupid: '',
            groupname: '附加功能',
            columnid: '',
            columnname: '',
            objecttype: '',
            objectid: 'smgn',
            objectname: '睡眠',
          },
          HUMIDIFICATION_SWITCH: {
            pagetype: ve,
            curpageid: '',
            curpagename: '空调智控首页',
            groupid: '',
            groupname: '附加功能',
            columnid: '',
            columnname: '',
            objecttype: '',
            objectid: 'jsgn',
            objectname: '加湿',
          },
          HEALTH: {
            pagetype: ve,
            curpageid: '',
            curpagename: '空调智控首页',
            groupid: '',
            groupname: '附加功能',
            columnid: '',
            columnname: '',
            objecttype: '',
            objectid: 'jkgn',
            objectname: '健康',
          },
          NATURAL_WIND: {
            pagetype: ve,
            curpageid: '',
            curpagename: '空调智控首页',
            groupid: '',
            groupname: '附加功能',
            columnid: '',
            columnname: '',
            objecttype: '',
            objectid: 'zrfgn',
            objectname: '自然风',
          },
          SELF_CLEANING: {
            pagetype: ve,
            curpageid: '',
            curpagename: '空调智控首页',
            groupid: '',
            groupname: '附加功能',
            columnid: '',
            columnname: '',
            objecttype: '',
            objectid: 'zqjgn',
            objectname: '自清洁',
          },
          HOTSTERILIZESWITCH: {
            pagetype: ve,
            curpageid: '',
            curpagename: '空调智控首页',
            groupid: '',
            groupname: '附加功能',
            columnid: '',
            columnname: '',
            objecttype: '',
            objectid: 'gwcj',
            objectname: '高温除菌',
          },
          HEATSWITCH: {
            pagetype: ve,
            curpageid: '',
            curpagename: '空调智控首页',
            groupid: '',
            groupname: '附加功能',
            columnid: '',
            columnname: '',
            objecttype: '',
            objectid: 'fr',
            objectname: '辅热',
          },
          EFFICIENTSWITCH: {
            pagetype: ve,
            curpageid: '',
            curpagename: '空调智控首页',
            groupid: '',
            groupname: '附加功能',
            columnid: '',
            columnname: '',
            objecttype: '',
            objectid: 'ql',
            objectname: '强力',
          },
          WINDLESSSWITCH: {
            pagetype: ve,
            curpageid: '',
            curpagename: '空调智控首页',
            groupid: '',
            groupname: '附加功能',
            columnid: '',
            columnname: '',
            objecttype: '',
            objectid: 'wfg',
            objectname: '无风感',
          },
          YLKG: (0, n.A)(
            (0, n.A)({}, fe),
            {},
            { pagetype: 41, curpagename: '灯光智控首页', objectid: 'ylkg', objectname: '一路开关' },
          ),
          ELKG: (0, n.A)(
            (0, n.A)({}, fe),
            {},
            { pagetype: 41, curpagename: '灯光智控首页', objectid: 'elkg', objectname: '二路开关' },
          ),
          SLKG: (0, n.A)(
            (0, n.A)({}, fe),
            {},
            { pagetype: 41, curpagename: '灯光智控首页', objectid: 'slkg', objectname: '三路开关' },
          ),
          YLCL: (0, n.A)(
            (0, n.A)({}, fe),
            {},
            { pagetype: 42, curpagename: '窗帘智控首页', objectid: 'ylcl', objectname: '一路窗帘开关' },
          ),
          ELCL: (0, n.A)(
            (0, n.A)({}, fe),
            {},
            { pagetype: 42, curpagename: '窗帘智控首页', objectid: 'elcl', objectname: '二路窗帘开关' },
          ),
          CZKG: (0, n.A)(
            (0, n.A)({}, fe),
            {},
            { pagetype: 43, curpagename: '插座智控首页', objectid: 'czkg', objectname: '插座开关' },
          ),
          BGLD: {
            pagetype: ve,
            curpageid: '',
            curpagename: '空调设置页面',
            groupid: '',
            groupname: '控制器设置',
            columnid: '',
            columnname: '',
            objecttype: '',
            objectid: 'bgld',
            objectname: '背光亮度',
          },
          ZSD: {
            pagetype: ve,
            curpageid: '',
            curpagename: '空调设置页面',
            groupid: '',
            groupname: '控制器设置',
            columnid: '',
            columnname: '',
            objecttype: '',
            objectid: 'zsd',
            objectname: '指示灯',
          },
          CKY: {
            pagetype: ve,
            curpageid: '',
            curpagename: '空调设置页面',
            groupid: '',
            groupname: '控制器设置',
            columnid: '',
            columnname: '',
            objecttype: '',
            objectid: 'cky',
            objectname: '触控音',
          },
          TJZM: {
            pagetype: ve,
            curpageid: '',
            curpagename: '空调设置页面',
            groupid: '',
            groupname: '添加桌面快捷方式',
            columnid: '',
            columnname: '',
            objecttype: '',
            objectid: 'tjzm',
            objectname: '添加桌面快捷方式',
          },
          sms: {
            pagetype: ve,
            curpageid: '',
            curpagename: '空调设置页面',
            groupid: '',
            groupname: '电子说明书',
            columnid: '',
            columnname: '',
            objecttype: '',
            objectid: 'sms',
            objectname: '说明书',
          },
          hfcqkpopen_homepage: {
            pagetype: ve,
            curpageid: '',
            curpagename: '空调智控首页',
            groupid: '',
            groupname: 'AI场景烘房',
            columnid: '',
            columnname: '',
            objecttype: '',
            objectid: 'hfcqon',
            objectname: '烘房除醛启动',
          },
          hfcqkpclose_homepage: {
            pagetype: ve,
            curpageid: '',
            curpagename: '空调智控首页',
            groupid: '',
            groupname: 'AI场景烘房',
            columnid: '',
            columnname: '',
            objecttype: '',
            objectid: 'hfcqoff',
            objectname: '烘房除醛关闭',
          },
          hfcqkpopen: {
            pagetype: ve,
            curpageid: '',
            curpagename: '空调智控首页',
            groupid: '',
            groupname: '烘房除醛页面',
            columnid: '',
            columnname: '',
            objecttype: '',
            objectid: 'hfcqymon',
            objectname: '烘房除醛页面启动',
          },
          hfcqkpclose: {
            pagetype: ve,
            curpageid: '',
            curpagename: '空调智控首页',
            groupid: '',
            groupname: '烘房除醛页面',
            columnid: '',
            columnname: '',
            objecttype: '',
            objectid: 'hfcqymoff',
            objectname: '烘房除醛页面关闭',
          },
          hfcqszgj: {
            pagetype: ve,
            curpageid: '',
            curpagename: '空调智控首页',
            groupid: '',
            groupname: '烘房除醛页面',
            columnid: '',
            columnname: '',
            objecttype: '',
            objectid: 'hfcqgj',
            objectname: '除醛结束关机',
          },
          dehyde_view: {
            pagetype: ve,
            curpageid: '',
            curpagename: '空调智控首页',
            groupid: '',
            groupname: '烘房除醛页面',
            columnid: '',
            columnname: '',
            objecttype: '',
            objectid: 'hfcqyy',
            objectname: '烘房除醛预约',
          },
          HEATERWALLLINKED: {
            pagetype: ve,
            curpageid: '',
            curpagename: '空调智控首页',
            groupid: '',
            groupname: '附加功能',
            columnid: '',
            columnname: '',
            objecttype: '',
            objectid: 'bglld',
            objectname: '壁挂炉联动',
          },
          swkz: {
            pagetype: ve,
            curpageid: '',
            curpagename: '空调设置页',
            groupid: '',
            groupname: '场景模式',
            columnid: '',
            columnname: '',
            objecttype: '',
            objectid: 'swkz',
            objectname: '水温控制',
          },
          znkz: {
            pagetype: ve,
            curpageid: '',
            curpagename: '空调设置页',
            groupid: '',
            groupname: '场景模式',
            columnid: '',
            columnname: '',
            objecttype: '',
            objectid: 'znkz',
            objectname: '智能控制',
          },
          swkz1: {
            pagetype: ve,
            curpageid: '',
            curpagename: '空调设置页',
            groupid: '',
            groupname: '场景模式',
            columnid: '',
            columnname: '',
            objecttype: '',
            objectid: 'swkz',
            objectname: '室温控制',
          },
          fbrk: {
            pagetype: ve,
            curpageid: '',
            curpagename: '空调智控首页',
            groupid: '',
            groupname: '人感功能',
            columnid: '',
            columnname: '',
            objecttype: '',
            objectid: 'fbrk',
            objectname: '风避人开',
          },
          fbrg: {
            pagetype: ve,
            curpageid: '',
            curpagename: '空调智控首页',
            groupid: '',
            groupname: '人感功能',
            columnid: '',
            columnname: '',
            objecttype: '',
            objectid: 'fbrg',
            objectname: '风避人关',
          },
          fcrk: {
            pagetype: ve,
            curpageid: '',
            curpagename: '空调智控首页',
            groupid: '',
            groupname: '人感功能',
            columnid: '',
            columnname: '',
            objecttype: '',
            objectid: 'fcrk',
            objectname: '风吹人开',
          },
          fcrg: {
            pagetype: ve,
            curpageid: '',
            curpagename: '空调智控首页',
            groupid: '',
            groupname: '人感功能',
            columnid: '',
            columnname: '',
            objecttype: '',
            objectid: 'fcrg',
            objectname: '风吹人关',
          },
          rggjk: {
            pagetype: ve,
            curpageid: '',
            curpagename: '空调智控首页',
            groupid: '',
            groupname: '人感功能',
            columnid: '',
            columnname: '',
            objecttype: '',
            objectid: 'rggjk',
            objectname: '人感管家开',
          },
          rggjg: {
            pagetype: ve,
            curpageid: '',
            curpagename: '空调智控首页',
            groupid: '',
            groupname: '人感功能',
            columnid: '',
            columnname: '',
            objecttype: '',
            objectid: 'rggjg',
            objectname: '人感管家关',
          },
          hkqgjk: {
            pagetype: ve,
            curpageid: '',
            curpagename: '空调智控首页',
            groupid: '',
            groupname: '常用功能',
            columnid: '',
            columnname: '',
            objecttype: '',
            objectid: 'hkqgjk',
            objectname: '好空气管家开',
          },
          hkqgjg: {
            pagetype: ve,
            curpageid: '',
            curpagename: '空调智控首页',
            groupid: '',
            groupname: '常用功能',
            columnid: '',
            columnname: '',
            objecttype: '',
            objectid: 'hkqgjg',
            objectname: '好空气管家关',
          },
          hkqgjzk: {
            pagetype: ve,
            curpageid: '',
            curpagename: '空调智控首页',
            groupid: '',
            groupname: '常用功能',
            columnid: '',
            columnname: '',
            objecttype: '',
            objectid: 'hkqgjzk',
            objectname: '好空气管家展开',
          },
          hkqgjsq: {
            pagetype: ve,
            curpageid: '',
            curpagename: '空调智控首页',
            groupid: '',
            groupname: '常用功能',
            columnid: '',
            columnname: '',
            objecttype: '',
            objectid: 'hkqgjsq',
            objectname: '好空气管家收起',
          },
          tkrzcx: {
            pagetype: ve,
            curpageid: '',
            curpagename: '空调智控首页',
            groupid: '',
            groupname: '常用功能',
            columnid: '',
            columnname: '',
            objecttype: '',
            objectid: 'tkrzcx',
            objectname: '调控日志查询',
          },
          kjzdkAIk: {
            pagetype: ve,
            curpageid: '',
            curpagename: '空调设置页面',
            groupid: '',
            groupname: '设置',
            columnid: '',
            columnname: '',
            objecttype: '',
            objectid: 'kjzdkAIk',
            objectname: '开机自动开AI开',
          },
          kjzdkAIg: {
            pagetype: ve,
            curpageid: '',
            curpagename: '空调设置页面',
            groupid: '',
            groupname: '设置',
            columnid: '',
            columnname: '',
            objecttype: '',
            objectid: 'kjzdkAIg',
            objectname: '开机自动开AI关',
          },
          hkqgjtkrz: {
            pagetype: ve,
            curpageid: '',
            curpagename: '空调设置页面',
            groupid: '',
            groupname: '设置',
            columnid: '',
            columnname: '',
            objecttype: '',
            objectid: 'hkqgjtkrz',
            objectname: '好空气管家调控日志',
          },
          glkqjcy: {
            pagetype: ve,
            curpageid: '',
            curpagename: '空调设置页面',
            groupid: '',
            groupname: '设置',
            columnid: '',
            columnname: '',
            objecttype: '',
            objectid: 'glkqjcy',
            objectname: '关联空气检测仪',
          },
          hlktgjk: {
            pagetype: ve,
            curpageid: '',
            curpagename: '空调设置页面',
            groupid: '',
            groupname: '设置',
            columnid: '',
            columnname: '',
            objecttype: '',
            objectid: 'hlktgjk',
            objectname: '哈利空调管家开',
          },
          hlktgjg: {
            pagetype: ve,
            curpageid: '',
            curpagename: '空调设置页面',
            groupid: '',
            groupname: '设置',
            columnid: '',
            columnname: '',
            objecttype: '',
            objectid: 'hlktgjg',
            objectname: '哈利空调管家关',
          },
          dnwd: {
            pagetype: ve,
            curpageid: '',
            curpagename: '空调智控首页',
            groupid: '',
            groupname: '常用功能',
            columnid: '',
            columnname: '',
            objecttype: '',
            objectid: 'dnwd',
            objectname: '地暖温度',
          },
          shrswd: {
            pagetype: ve,
            curpageid: '',
            curpagename: '空调智控首页',
            groupid: '',
            groupname: '常用功能',
            columnid: '',
            columnname: '',
            objecttype: '',
            objectid: 'shrswd',
            objectname: '生活热水温度',
          },
          ksrs: {
            pagetype: ve,
            curpageid: '',
            curpagename: '空调智控首页',
            groupid: '',
            groupname: '附加功能',
            columnid: '',
            columnname: '',
            objecttype: '',
            objectid: 'ksrs',
            objectname: '快速热水',
          },
          dbgz: {
            pagetype: ve,
            curpageid: '',
            curpagename: '空调智控首页',
            groupid: '',
            groupname: '附加功能',
            columnid: '',
            columnname: '',
            objecttype: '',
            objectid: 'dbgz',
            objectname: '地板干燥',
          },
          shrsdsqd_homepage: {
            pagetype: ve,
            curpageid: '',
            curpagename: '空调智控首页',
            groupid: '',
            groupname: '定时热水页面',
            columnid: '',
            columnname: '',
            objecttype: '',
            objectid: 'shrsdsqd',
            objectname: '定时热水启动',
          },
          shrsdsgb_homepage: {
            pagetype: ve,
            curpageid: '',
            curpagename: '空调智控首页',
            groupid: '',
            groupname: '定时热水页面',
            columnid: '',
            columnname: '',
            objecttype: '',
            objectid: 'shrsdsgb',
            objectname: '定时热水关闭',
          },
          shrsdsqd_page: {
            pagetype: ve,
            curpageid: '',
            curpagename: '定时热水页面',
            groupid: '',
            groupname: '定时热水',
            columnid: '',
            columnname: '',
            objecttype: '',
            objectid: 'shrsdsqd',
            objectname: '定时热水启动',
          },
          shrsdsgb_page: {
            pagetype: ve,
            curpageid: '',
            curpagename: '定时热水页面',
            groupid: '',
            groupname: '定时热水',
            columnid: '',
            columnname: '',
            objecttype: '',
            objectid: 'shrsdsgb',
            objectname: '定时热水关闭',
          },
          dnqrdsqd_home: {
            pagetype: ve,
            curpageid: '',
            curpagename: '空调智控首页',
            groupid: '',
            groupname: '分时地暖页面',
            columnid: '',
            columnname: '',
            objecttype: '',
            objectid: 'dnqrdsqd',
            objectname: '分时地暖启动',
          },
          dnqrdsgb_home: {
            pagetype: ve,
            curpageid: '',
            curpagename: '空调智控首页',
            groupid: '',
            groupname: '分时地暖页面',
            columnid: '',
            columnname: '',
            objecttype: '',
            objectid: 'dnqrdsgb',
            objectname: '分时地暖关闭',
          },
          dnqrdsqd_page: {
            pagetype: ve,
            curpageid: '',
            curpagename: '分时地暖页面',
            groupid: '',
            groupname: '分时地暖',
            columnid: '',
            columnname: '',
            objecttype: '',
            objectid: 'dnqrdsqd',
            objectname: '分时地暖启动',
          },
          dnqrdsgb_page: {
            pagetype: ve,
            curpageid: '',
            curpagename: '分时地暖页面',
            groupid: '',
            groupname: '分时地暖',
            columnid: '',
            columnname: '',
            objecttype: '',
            objectid: 'dnqrdsgb',
            objectname: '分时地暖关闭',
          },
        },
        be = (ye.YLKG, ye.ELKG, ye.SLKG, ye.YLCL, ye.ELCL, ye.CZKG, a(91488)),
        he = a.n(be),
        Te = {
          __name: 'TimedListPage',
          setup: function (e) {
            var t = (0, f.KR)(null),
              a = (0, f.Kh)({
                quickTimedList: [],
                seniorTimedList: [],
                showTimeSelect: !1,
                timePoint: '请选择',
                cloudTimerId: '',
                showTimeAdd: !1,
                isAdd: !0,
                editInfo: {},
                commands: [],
                columns: [],
                dialogVisible: !1,
                actionStr: '',
                updateDataObj: {},
                popKey: '',
              }),
              o = (0, b.Pj)(),
              i = (0, f.EW)(function () {
                var e,
                  t =
                    '1' === (null === (e = o.state.deviceStatus) || void 0 === e ? void 0 : e.powerStatus) ? '0' : '1';
                return t;
              }),
              u = (0, f.EW)(function () {
                var e,
                  t,
                  i,
                  n =
                    null === (e = a.quickTimedList[0]) ||
                    void 0 === e ||
                    null === (e = e.timerCycleDetail[0]) ||
                    void 0 === e ||
                    null === (e = e.actions[0]) ||
                    void 0 === e ||
                    null === (e = e.params) ||
                    void 0 === e ||
                    null === (e = e.onAndOff) ||
                    void 0 === e
                      ? void 0
                      : e.value;
                return (
                  ((null === (t = o.state.deviceStatus) || void 0 === t ? void 0 : t.powerStatus) !== n &&
                    (null === (i = a.quickTimedList[0]) ||
                    void 0 === i ||
                    null === (i = i.timerCycleDetail[0]) ||
                    void 0 === i
                      ? void 0
                      : i.timePoint)) ||
                  '请选择'
                );
              }),
              l = (0, f.EW)(function () {
                var e = '此定时更新为';
                return (
                  a.updateDataObj.timerCycleDays === he()().format('YYYY-MM-DD') ? (e += '今天') : (e += '明天'),
                  (e += a.actionStr + '，确认开启？'),
                  e
                );
              }),
              m = function () {
                if (o.getters.isNetDisconnected)
                  return (0, h.d1)({ brandTheme: 'york', message: '网络异常，请检查网络后重试' }), !1;
              },
              p = (function () {
                var e = (0, r.A)(
                  (0, c.A)().m(function e() {
                    var t, o;
                    return (0, c.A)().w(function (e) {
                      while (1)
                        switch (e.n) {
                          case 0:
                            return m(), (e.n = 1), (0, ie.uO)();
                          case 1:
                            (o = e.v),
                              'SUCCESS' ===
                              (null === (t = o.data) || void 0 === t || null === (t = t.payload) || void 0 === t
                                ? void 0
                                : t.status)
                                ? (a.commands = o.data.payload.commands || [])
                                : (a.commands = []),
                              v();
                          case 2:
                            return e.a(2);
                        }
                    }, e);
                  }),
                );
                return function () {
                  return e.apply(this, arguments);
                };
              })();
            p();
            var v = (function () {
                var e = (0, r.A)(
                  (0, c.A)().m(function e() {
                    var t, o, i, r;
                    return (0, c.A)().w(function (e) {
                      while (1)
                        switch (e.n) {
                          case 0:
                            return m(), (e.n = 1), (0, ie.sC)();
                          case 1:
                            (o = e.v),
                              (a.quickTimedList = []),
                              (a.seniorTimedList = []),
                              'SUCCESS' ===
                                (null === o ||
                                void 0 === o ||
                                null === (t = o.data) ||
                                void 0 === t ||
                                null === (t = t.payload) ||
                                void 0 === t
                                  ? void 0
                                  : t.status) &&
                                ((r =
                                  null === o ||
                                  void 0 === o ||
                                  null === (i = o.data) ||
                                  void 0 === i ||
                                  null === (i = i.payload) ||
                                  void 0 === i
                                    ? void 0
                                    : i.cloudTimers),
                                r.forEach(function (e) {
                                  1 === e.timerWay
                                    ? a.seniorTimedList.push(
                                        (0, n.A)(
                                          (0, n.A)({}, e),
                                          {},
                                          { keyIndex: e.cloudTimerId + '' + new Date().getTime() },
                                        ),
                                      )
                                    : 2 === e.timerWay && (a.quickTimedList = [e]);
                                }),
                                0 === a.quickTimedList.length &&
                                  (a.quickTimedList = [
                                    {
                                      cloudTimerId: '',
                                      timerWay: 2,
                                      timerCycleDays: '',
                                      timerStatus: 0,
                                      ignoreNext: '1',
                                      timerCycleDetail: [{ seqNumber: '0', timePoint: '', actions: [] }],
                                    },
                                  ]));
                          case 2:
                            return e.a(2);
                        }
                    }, e);
                  }),
                );
                return function () {
                  return e.apply(this, arguments);
                };
              })(),
              y = function (e) {
                (a.popKey = new Date().getTime() + ''),
                  (0, f.dY)(function () {
                    var t;
                    (a.cloudTimerId = e.cloudTimerId),
                      null !== (t = a.quickTimedList[0]) &&
                      void 0 !== t &&
                      null !== (t = t.timerCycleDetail[0]) &&
                      void 0 !== t &&
                      t.timePoint
                        ? (a.timePoint = '取消定时')
                        : (a.timePoint = '请选择'),
                      (a.columns = S()),
                      (a.showTimeSelect = !0);
                  });
              },
              T = (function () {
                var e = (0, r.A)(
                  (0, c.A)().m(function e(t, o) {
                    var i, n, r, s, d, u, l, p;
                    return (0, c.A)().w(function (e) {
                      while (1)
                        switch (e.n) {
                          case 0:
                            return (
                              m(),
                              (n = { cloudTimerId: t.cloudTimerId, timerStatus: t.timerStatus }),
                              (e.n = 1),
                              (0, ie.zU)(n)
                            );
                          case 1:
                            (r = e.v),
                              v(),
                              'SUCCESS' ===
                                (null === r ||
                                void 0 === r ||
                                null === (i = r.data) ||
                                void 0 === i ||
                                null === (i = i.payload) ||
                                void 0 === i
                                  ? void 0
                                  : i.status) ||
                                ((d =
                                  null === (s = r.data) || void 0 === s || null === (s = s.payload) || void 0 === s
                                    ? void 0
                                    : s.errorCode),
                                'taskOnceTimeInvalid' === d
                                  ? t.timerStatus &&
                                    ((a.cloudTimerId = t.cloudTimerId),
                                    (a.actionStr = o),
                                    (a.updateDataObj = JSON.parse(JSON.stringify(t))),
                                    (l =
                                      (null === (u = t.timerCycleDetail[0]) || void 0 === u ? void 0 : u.timePoint) ||
                                      ''),
                                    (p = he()().format('HH:mm')),
                                    (a.updateDataObj.timerCycleDays =
                                      l < p ? he()().add(1, 'day').format('YYYY-MM-DD') : he()().format('YYYY-MM-DD')),
                                    (a.dialogVisible = !0))
                                  : A(d));
                          case 2:
                            return e.a(2);
                        }
                    }, e);
                  }),
                );
                return function (t, a) {
                  return e.apply(this, arguments);
                };
              })(),
              C = (function () {
                var e = (0, r.A)(
                  (0, c.A)().m(function e(t) {
                    var o, i, n, r;
                    return (0, c.A)().w(function (e) {
                      while (1)
                        switch (e.n) {
                          case 0:
                            return m(), (i = [t.cloudTimerId]), (e.n = 1), (0, ie.VT)(i);
                          case 1:
                            if (
                              ((n = e.v),
                              'SUCCESS' !==
                                (null === n ||
                                void 0 === n ||
                                null === (o = n.data) ||
                                void 0 === o ||
                                null === (o = o.payload) ||
                                void 0 === o
                                  ? void 0
                                  : o.status))
                            ) {
                              e.n = 2;
                              break;
                            }
                            (a.showTimeSelect = !1), v(), (e.n = 4);
                            break;
                          case 2:
                            if (
                              'dataNotFound' !==
                              (null === n ||
                              void 0 === n ||
                              null === (r = n.data) ||
                              void 0 === r ||
                              null === (r = r.payload) ||
                              void 0 === r
                                ? void 0
                                : r.errorCode)
                            ) {
                              e.n = 3;
                              break;
                            }
                            return (0, h.d1)({ brandTheme: 'york', message: '此定时已被删除' }), v(), e.a(2);
                          case 3:
                            (0, h.d1)({ brandTheme: 'york', message: '系统繁忙，请重试' });
                          case 4:
                            return e.a(2);
                        }
                    }, e);
                  }),
                );
                return function (t) {
                  return e.apply(this, arguments);
                };
              })(),
              j = { 请选择: 0, 取消定时: 0 },
              S = function () {
                var e,
                  t = ['请选择'];
                null !== (e = a.quickTimedList[0]) &&
                  void 0 !== e &&
                  null !== (e = e.timerCycleDetail[0]) &&
                  void 0 !== e &&
                  e.timePoint &&
                  (t = ['取消定时']);
                for (var o = 1; o <= 48; o++) {
                  var i = o / 2 + '小时';
                  t.push(i), (j[i] = 1e3 * o * 60 * 30);
                }
                return t;
              },
              E = function (e, t) {
                a.timePoint = t;
              },
              w = (0, s.A)(function () {
                if ((m(), '请选择' === a.timePoint || '取消定时' === a.timePoint))
                  a.cloudTimerId ? C({ cloudTimerId: a.cloudTimerId }) : (a.showTimeSelect = !1);
                else {
                  var e = he()(j[a.timePoint] + new Date().getTime()).format('YYYY-MM-DD HH:mm'),
                    t = {
                      timerWay: 2,
                      timerCycle: 1,
                      timerCycleDays: e.split(' ')[0],
                      timerCycleDetail: [
                        {
                          seqNumber: 0,
                          timePoint: e.split(' ')[1],
                          actions: [{ index: 0, command: g.Ny.POWER, params: { onAndOff: { value: i.value } } }],
                        },
                      ],
                    };
                  a.cloudTimerId ? O(t) : _(t);
                }
              }, 1500),
              _ = (function () {
                var e = (0, r.A)(
                  (0, c.A)().m(function e(t) {
                    var o, i, n, r;
                    return (0, c.A)().w(function (e) {
                      while (1)
                        switch (e.n) {
                          case 0:
                            return m(), (e.n = 1), (0, ie.f0)(t);
                          case 1:
                            (i = e.v),
                              'SUCCESS' ===
                              (null === i ||
                              void 0 === i ||
                              null === (o = i.data) ||
                              void 0 === o ||
                              null === (o = o.payload) ||
                              void 0 === o
                                ? void 0
                                : o.status)
                                ? ((0, h.d1)({ brandTheme: 'york', message: '定时成功' }),
                                  (a.showTimeSelect = !1),
                                  (a.showTimeAdd = !1),
                                  (a.isAdd = !0),
                                  v())
                                : ((r =
                                    null === (n = i.data) || void 0 === n || null === (n = n.payload) || void 0 === n
                                      ? void 0
                                      : n.errorCode),
                                  A(r),
                                  (a.showTimeSelect = !1),
                                  (a.isAdd = !0));
                          case 2:
                            return e.a(2);
                        }
                    }, e);
                  }),
                );
                return function (t) {
                  return e.apply(this, arguments);
                };
              })(),
              O = (function () {
                var e = (0, r.A)(
                  (0, c.A)().m(function e(t) {
                    var o, i, n, r;
                    return (0, c.A)().w(function (e) {
                      while (1)
                        switch (e.n) {
                          case 0:
                            return (t.cloudTimerId = a.cloudTimerId), (e.n = 1), (0, ie.fF)(t);
                          case 1:
                            (i = e.v),
                              'SUCCESS' ===
                              (null === i ||
                              void 0 === i ||
                              null === (o = i.data) ||
                              void 0 === o ||
                              null === (o = o.payload) ||
                              void 0 === o
                                ? void 0
                                : o.status)
                                ? ((0, h.d1)({ brandTheme: 'york', message: '定时成功' }),
                                  (a.showTimeSelect = !1),
                                  (a.showTimeAdd = !1),
                                  (a.dialogVisible = !1),
                                  (a.isAdd = !0),
                                  v())
                                : ((r =
                                    null === (n = i.data) || void 0 === n || null === (n = n.payload) || void 0 === n
                                      ? void 0
                                      : n.errorCode),
                                  A(r),
                                  (a.showTimeSelect = !1),
                                  (a.dialogVisible = !1));
                          case 2:
                            return e.a(2);
                        }
                    }, e);
                  }),
                );
                return function (t) {
                  return e.apply(this, arguments);
                };
              })(),
              A = function (e) {
                'taskOutRange' === e
                  ? (0, h.d1)({ brandTheme: 'york', message: '定时数量已达上限，请删除后再进行添加' })
                  : 'taskOnceTimeInvalid' === e
                  ? (0, h.d1)({ brandTheme: 'york', message: '一次性任务必须大于当前时间，请重新选择' })
                  : 'taskTimeConflicts' === e
                  ? (0, h.d1)({ brandTheme: 'york', message: '选定时间已设置定时，请修改时间后再试' })
                  : 'taskOutRangeShortcut' === e
                  ? ((0, h.d1)({
                      brandTheme: 'york',
                      message: '快捷定时任务单个设备仅允许定义一个，请删除后再进行添加',
                    }),
                    v())
                  : 'dataNotFound' === e
                  ? ((0, h.d1)({ brandTheme: 'york', message: '此定时已被删除，无法编辑' }), (a.showTimeAdd = !1), v())
                  : (0, h.d1)({ brandTheme: 'york', message: '系统繁忙，请重试' });
              },
              D = function () {
                (a.showTimeAdd = !0), (a.cloudTimerId = '');
              },
              I = function (e, t, o) {
                (a.showTimeAdd = !0),
                  (a.editInfo = e),
                  (a.editInfo.actionCopy = t),
                  (a.editInfo.powerStatus = o),
                  (a.isAdd = !1),
                  (a.cloudTimerId = e.cloudTimerId);
              },
              x = function () {
                (a.showTimeAdd = !1), (a.isAdd = !0);
              },
              N = (0, s.A)(function () {
                var e;
                m();
                var o = null === (e = t.value) || void 0 === e ? void 0 : e.getCloudTimeData();
                if (!o.isOpen && !o.isClose)
                  return (0, h.d1)({ brandTheme: 'york', message: '请设置定时详情后保存' }), !1;
                var i = o.repeatType,
                  n = 2,
                  c = '';
                if ('1' === i) {
                  n = 1;
                  var r = o.isOpen ? o.onTime : o.offTime,
                    s = he()().format('HH:mm');
                  c = r < s ? he()().add(1, 'day').format('YYYY-MM-DD') : he()().format('YYYY-MM-DD');
                } else if ('5' === i) {
                  var d = [];
                  g.lA.forEach(function (e) {
                    e.isSelect && d.push((e.id + 1).toString());
                  }),
                    (c = d.join(','));
                } else
                  g.f5.forEach(function (e) {
                    e.status === i && (c = e.value);
                  });
                var u = [],
                  l = [];
                if (o.isOpen) {
                  var p = o.commands,
                    f = [],
                    v = o.topInfo.EXECUTECOMMOND.filter(function (e) {
                      return e.isSelect;
                    });
                  if (!v.length) return (0, h.d1)({ brandTheme: 'york', message: '请选择要开启的控制指令' }), !1;
                  v.forEach(function (e) {
                    e.code === g.Wr.SetTemperature &&
                      (f.push({ index: f.length, command: g.Ny.POWER, params: { onAndOff: { value: '1' } } }),
                      u.push(ye.kqkt)),
                      e.code === g.Wr.SetVentilationWindSwitch &&
                        (f.push({
                          index: f.length,
                          command: g.Wr.SetVentilationWindSwitch,
                          params: { ventilationWindSwitch: { value: '1' } },
                        }),
                        u.push(ye.kqxf)),
                      e.code === g.Wr.SetCleanerPower &&
                        (f.push({
                          index: f.length,
                          command: g.Wr.SetCleanerPower,
                          params: { onAndOff: { value: '1' } },
                        }),
                        u.push(ye.kqjh));
                  }),
                    p.forEach(function (e) {
                      var t,
                        a =
                          null === (t = o.topInfo.EXECUTECOMMOND) || void 0 === t
                            ? void 0
                            : t.find(function (t) {
                                var a;
                                return null === t || void 0 === t || null === (a = t.realtedCode) || void 0 === a
                                  ? void 0
                                  : a.includes(e.code);
                              }),
                        i = null === a || void 0 === a ? void 0 : a.logName;
                      e.rightValue &&
                        null !== a &&
                        void 0 !== a &&
                        a.isSelect &&
                        (f.push({ index: f.length, command: e.code, params: e.params }), u.push(ye[i]));
                    });
                  var y = { seqNumber: 0, timePoint: o.onTime, actions: f };
                  l.push(y);
                }
                if (o.isClose) {
                  var b = [],
                    T = o.bottomInfo.EXECUTECOMMOND.filter(function (e) {
                      return e.isSelect;
                    });
                  if (!T.length) return (0, h.d1)({ brandTheme: 'york', message: '请选择要关闭的控制指令' }), !1;
                  T.forEach(function (e) {
                    e.code === g.Wr.SetTemperature &&
                      (b.push({ index: b.length, command: g.Ny.POWER, params: { onAndOff: { value: '0' } } }),
                      u.push(ye.gbkt)),
                      e.code === g.Wr.SetVentilationWindSwitch &&
                        (b.push({
                          index: b.length,
                          command: g.Wr.SetVentilationWindSwitch,
                          params: { ventilationWindSwitch: { value: '0' } },
                        }),
                        u.push(ye.gbxf)),
                      e.code === g.Wr.SetCleanerPower &&
                        (b.push({
                          index: b.length,
                          command: g.Wr.SetCleanerPower,
                          params: { onAndOff: { value: '0' } },
                        }),
                        u.push(ye.gbjh));
                  });
                  var C = { seqNumber: 1, timePoint: o.offTime, actions: b };
                  l.push(C);
                }
                var j = { timerWay: 1, timerCycle: n, timerCycleDays: c, timerCycleDetail: l };
                if (!c) return (0, h.d1)({ brandTheme: 'york', message: '请选择自定义时间' }), !1;
                a.cloudTimerId ? O(j) : _(j);
              }, 1500);
            return {
              __sfc: !0,
              timeAddCardRef: t,
              data: a,
              store: o,
              powerStatus: i,
              quickTimed: u,
              updateText: l,
              checkNet: m,
              getCommands: p,
              getTimersList: v,
              SelectTime: y,
              onChangeSwitch: T,
              clickDeleteBtn: C,
              listMapping: j,
              getColumns: S,
              onTimeChange: E,
              confirms: w,
              addTimers: _,
              updateTimers: O,
              showErrorInfo: A,
              addTimeTask: D,
              gotoEdit: I,
              onClickCloseAdd: x,
              confirmsAdd: N,
              NavBar: d.A,
              TimedCard: k,
              TimeAddCard: se,
              BaseText: X,
              POWER_ON_OFF: g.iW,
              PopUpSheet: M,
              BottomButtonHisenseGreen: ge,
            };
          },
        },
        Ce = Te,
        je = (0, E.A)(Ce, o, i, !1, null, '204bfce5', null),
        Se = je.exports;
    },
    44504: function (e, t, a) {
      e.exports = a.p + 'img/arrow.9cf99d12.png';
    },
  },
]);
