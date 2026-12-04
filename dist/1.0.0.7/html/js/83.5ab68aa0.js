'use strict';
(self['webpackChunkcentralAC_hitachi'] = self['webpackChunkcentralAC_hitachi'] || []).push([
  [83],
  {
    12765: function (t, e, n) {
      n.d(e, {
        A: function () {
          return x;
        },
      });
      var o = function () {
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
        a = [],
        r = (n(2892), n(475)),
        i = n(57737),
        s = n(7822),
        l = n(7180),
        u = n(45929);
      n(28706), n(51629), n(62062), n(18111), n(7588), n(61701), n(79432), n(26099), n(23500);
      function c(t) {
        return null !== t && 'object' === (0, u.A)(t);
      }
      function f(t) {
        return function (e, n, o) {
          return 'string' !== typeof n ? (n = '') : '/' !== n.charAt(n.length - 1) && (n += '/'), t(e, n, o);
        };
      }
      function v(t, e, n) {
        var o = t._modulesNamespaceMap[n];
        return o;
      }
      function p(t) {
        return d(t)
          ? Array.isArray(t)
            ? t.map(function (t) {
                return { key: t, val: t };
              })
            : Object.keys(t).map(function (e) {
                return { key: e, val: t[e] };
              })
          : [];
      }
      function d(t) {
        return Array.isArray(t) || c(t);
      }
      var h = f(function (t, e, n) {
          var o = {};
          return (
            p(n).forEach(function (n) {
              var a = n.key,
                i = n.val;
              o[a] = (0, r.EW)(function () {
                var n = t.state,
                  o = t.getters;
                if (e) {
                  var a = v(t, 'mapState', e);
                  if (!a) return;
                  (n = a.context.state), (o = a.context.getters);
                }
                return 'function' === typeof i ? i.call(null, n, o) : n[i];
              });
            }),
            o
          );
        }),
        m = f(function (t, e, n) {
          var o = {};
          return (
            p(n).forEach(function (n) {
              var a = n.key,
                r = n.val;
              o[a] = function () {
                var n = [],
                  o = arguments.length;
                while (o--) n[o] = arguments[o];
                var a = t.commit;
                if (e) {
                  var i = v(t, 'mapMutations', e);
                  if (!i) return;
                  a = i.context.commit;
                }
                return 'function' === typeof r ? r.apply(null, [a].concat(n)) : a.apply(t, [r].concat(n));
              };
            }),
            o
          );
        }),
        y = f(function (t, e, n) {
          var o = {};
          return (
            p(n).forEach(function (n) {
              var a = n.key,
                i = n.val;
              (i = e + i),
                (o[a] = (0, r.EW)(function () {
                  if (!e || v(t, 'mapGetters', e)) return t.getters[i];
                }));
            }),
            o
          );
        }),
        g = f(function (t, e, n) {
          var o = {};
          return (
            p(n).forEach(function (n) {
              var a = n.key,
                r = n.val;
              o[a] = function () {
                var n = [],
                  o = arguments.length;
                while (o--) n[o] = arguments[o];
                var a = t.dispatch;
                if (e) {
                  var i = v(t, 'mapActions', e);
                  if (!i) return;
                  a = i.context.dispatch;
                }
                return 'function' === typeof r ? r.apply(null, [a].concat(n)) : a.apply(t, [r].concat(n));
              };
            }),
            o
          );
        });
      function A(t) {
        var e = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        return {
          mapState: h.bind(null, t, e),
          mapGetters: y.bind(null, t, e),
          mapMutations: m.bind(null, t, e),
          mapActions: g.bind(null, t, e),
        };
      }
      function b(t, e) {
        var n = e.namespace,
          o = e.getters,
          a = e.states,
          r = e.mutations,
          i = e.actions,
          s = A(t, n),
          u = s.mapState,
          c = s.mapGetters,
          f = s.mapMutations,
          v = s.mapActions;
        return (0, l.A)(
          (0, l.A)((0, l.A)((0, l.A)({}, a ? u(a) : null), o ? c(o) : null), r ? f(r) : null),
          i ? v(i) : null,
        );
      }
      var w = b,
        C = n(62412),
        k = {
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
              o = t,
              a = (0, s.Pj)(),
              l = (0, r.EW)(function () {
                return a.getters.statusBarStyle || {};
              }),
              u = (0, r.EW)(function () {
                return a.getters.onlineStatus;
              }),
              c = w(a, {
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
              f = c.scrollTop,
              v = c.setLayoutsItem,
              p = (0, r.KR)(),
              d = function (t) {
                v({ layoutName: 'aiControl', key: 'scrollTop', value: t || 0 });
              },
              h = (0, i.A)(d, 200),
              m = function () {
                var t,
                  e,
                  n =
                    null !== (t = null === (e = p.value) || void 0 === e ? void 0 : e.scrollTop) && void 0 !== t
                      ? t
                      : 0;
                0 === f.value || 0 === n ? (h.cancel(), d(n)) : h(n),
                  o.recordTopMark && window.sessionStorage.setItem(o.recordTopMark, n);
              },
              y = (0, r.EW)(function () {
                return f.value > 0 ? 'page-nav-bar page-nav-bar-show-color' : 'page-nav-bar';
              }),
              g = function (t, e) {
                d(0), n('changeTab', t, e);
              };
            return (
              (0, r.sV)(function () {
                var t, e;
                if (
                  (d(
                    null !== (t = null === (e = p.value) || void 0 === e ? void 0 : e.scrollTop) && void 0 !== t
                      ? t
                      : 0,
                  ),
                  o.recordTopMark)
                ) {
                  var n = window.sessionStorage.getItem(o.recordTopMark);
                  (p.value.scrollTop = n), h(Number(n));
                }
              }),
              {
                __sfc: !0,
                store: a,
                navbarStyle: l,
                onlineStatus: u,
                props: o,
                emit: n,
                scrollTop: f,
                setLayoutsItem: v,
                scrollRef: p,
                updateScrollTopNow: d,
                updateScrollTop: h,
                handleScroll: m,
                navbarClass: y,
                handleChangeTab: g,
                NavBar: C.A,
              }
            );
          },
        },
        S = k,
        _ = n(81656),
        T = (0, _.A)(S, o, a, !1, null, '4b11e6a4', null),
        x = T.exports;
    },
    45656: function (t, e, n) {
      n.r(e),
        n.d(e, {
          default: function () {
            return lt;
          },
        });
      var o = function () {
          var t = this,
            e = t._self._c,
            n = t._self._setupProxy;
          return e(n.Aircondition, { attrs: { categoryCode: n.categoryCode, enterCode: n.enterCode } });
        },
        a = [],
        r = function () {
          var t = this,
            e = t._self._c,
            n = t._self._setupProxy;
          return e(n.BaseLayout, {
            attrs: {
              close: n.close,
              navList: n.navList,
              'scroll-style': n.controlPageStlye,
              'show-safe-bottom': !1,
              'static-style': n.controlPageStaticStlye,
              recordTopMark: 'HomePage',
            },
            scopedSlots: t._u([
              {
                key: 'nav-bar-left',
                fn: function () {
                  return [e('img', { staticClass: 'nav-bar-left', attrs: { src: ''.concat(n.backPng) } })];
                },
                proxy: !0,
              },
              {
                key: 'nav-bar-right',
                fn: function () {
                  return [
                    e('img', {
                      staticClass: 'setting-icon',
                      attrs: { src: ''.concat(n.ellipsisPng), alt: 'right' },
                      on: {
                        click: function (t) {
                          return t.stopPropagation(), n.handlEllipsis.apply(null, arguments);
                        },
                      },
                    }),
                  ];
                },
                proxy: !0,
              },
              {
                key: 'default',
                fn: function () {
                  return t._l(n.state.navList, function (t) {
                    return e(t.componentName, {
                      directives: [
                        {
                          name: 'show',
                          rawName: 'v-show',
                          value: t.isShowComponent,
                          expression: 'item.isShowComponent',
                        },
                      ],
                      key: t.id,
                      tag: 'component',
                    });
                  });
                },
                proxy: !0,
              },
            ]),
          });
        },
        i = [],
        s = (n(44114), n(475)),
        l = n(7822),
        u = n(12765),
        c = function () {
          var t = this,
            e = t._self._c,
            n = t._self._setupProxy;
          return e('div', { staticClass: 'device-home-context' }, [
            n.showTop
              ? e(
                  'div',
                  { staticClass: 'top-columns', class: { 'air-box-top-columns': n.isAirBoxDevice } },
                  [
                    t._l(n.topColumns, function (t) {
                      return e(null === t || void 0 === t ? void 0 : t.relatedComponent, {
                        key: null === t || void 0 === t ? void 0 : t.templateId,
                        tag: 'component',
                        attrs: { 'column-info': t },
                      });
                    }),
                    n.showBottom ? t._e() : e('div', { staticClass: 'ios-safe-bottom-10' }),
                  ],
                  2,
                )
              : t._e(),
            n.showBottom
              ? e(
                  'div',
                  { staticClass: 'bottom-columns', style: n.bottomColumnsStyle },
                  [
                    t._l(n.bottomColumns, function (t) {
                      return e(null === t || void 0 === t ? void 0 : t.relatedComponent, {
                        key: null === t || void 0 === t ? void 0 : t.templateId,
                        tag: 'component',
                        attrs: { 'column-info': t },
                      });
                    }),
                    e('div', { staticClass: 'ios-safe-bottom-10' }),
                  ],
                  2,
                )
              : t._e(),
          ]);
        },
        f = [],
        v = (n(74423), n(15086), n(18111), n(13579), n(26099), n(21699), n(53828)),
        p = n(19558),
        d = n(9217),
        h = n(24634),
        m = n(14822),
        y = n(36654),
        g = n(77552),
        A = n(32362),
        b = n(7180),
        w =
          (n(2008),
          n(50113),
          n(51629),
          n(25276),
          n(22489),
          n(20116),
          n(7588),
          n(27495),
          n(47764),
          n(25440),
          n(23500),
          n(62953),
          function () {
            var t,
              e,
              n = new Promise(function (n, o) {
                (t = n), (e = o);
              });
            return (n.resolve = t), (n.reject = e), n;
          }),
        C = function () {
          var t = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
            e = w(),
            n = setTimeout(function () {
              e.resolve({ timeout: !0 });
            }, t);
          return (
            (e.timer = n),
            (e.cancel = function () {
              clearTimeout(n), e.reject({ cancel: !0 });
            }),
            e
          );
        },
        k = function () {
          var t = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
            e = w(),
            n = setTimeout(function () {
              e.reject({ timeout: !0 });
            }, t);
          return (
            (e.timer = n),
            (e.cancel = function () {
              clearTimeout(n), e.reject({ cancel: !0 });
            }),
            e
          );
        },
        S = n(49220),
        _ = ['key'],
        T = {
          info: function () {
            var t;
            (t = S).log.apply(t, arguments);
          },
        },
        x = {
          getCurrentPath: function () {
            return location.hash.replace(/^#/, '');
          },
        },
        L = function () {
          return !1;
        },
        P = function () {
          return { online: !1, ing: !1, show: L };
        },
        D = { showMaxWaitTime: 1e4, initMinDelay: 200 },
        E = function () {
          var t = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [],
            e = [];
          return (
            t.forEach(function (t) {
              e.push((0, b.A)({ key: t }, P()));
            }),
            e
          );
        },
        I = (0, y.A)(function t() {
          var e = this,
            n = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
            o = n.keyList,
            a = void 0 === o ? [] : o,
            r = n.bindPath,
            i = void 0 === r ? '' : r;
          (0, g.A)(this, t),
            (0, A.A)(this, 'keyList', []),
            (0, A.A)(this, 'list', []),
            (0, A.A)(this, 'showSalt', 0),
            (0, A.A)(this, 'bindPath', ''),
            (0, A.A)(this, 'setItem', function () {
              var t = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
                n = t.key,
                o = (0, m.A)(t, _),
                a = e.list.find(function (t) {
                  return t.key === n;
                });
              if (!a) throw 'DialogQueueManager: key '.concat(n, ' not found');
              Object.assign(a, o);
            }),
            (0, A.A)(this, 'setOnline', function (t) {
              var n = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
                o = n.show,
                a = n.online,
                r = void 0 === a || a,
                i = { key: t, online: r };
              o && (i.show = o), e.setItem(i);
            }),
            (0, A.A)(
              this,
              'show',
              (0, h.A)(
                (0, d.A)().m(function t() {
                  var n,
                    o,
                    a,
                    r,
                    i,
                    s,
                    l,
                    u,
                    c,
                    f,
                    v,
                    m = arguments;
                  return (0, d.A)().w(
                    function (t) {
                      while (1)
                        switch ((t.p = t.n)) {
                          case 0:
                            if (
                              ((n = m.length > 0 && void 0 !== m[0] ? m[0] : {}),
                              (o = n.delay),
                              (a = void 0 === o ? D.initMinDelay : o),
                              !e.bindPath)
                            ) {
                              t.n = 1;
                              break;
                            }
                            if (((r = x.getCurrentPath()), 0 === r.indexOf(e.bindPath))) {
                              t.n = 1;
                              break;
                            }
                            return t.a(2, !1);
                          case 1:
                            return e.showSalt++, (i = e.showSalt), (t.p = 2), (t.n = 3), C(a);
                          case 3:
                            if (e.showSalt === i) {
                              t.n = 4;
                              break;
                            }
                            throw 'DialogQueueManager: 展示方法已发生变化,阻止执行1';
                          case 4:
                            if (
                              ((s = e.list.filter(function (t) {
                                return t.online;
                              })),
                              0 !== s.length)
                            ) {
                              t.n = 5;
                              break;
                            }
                            throw 'DialogQueueManager: 没有可用的dialog';
                          case 5:
                            if (
                              ((l = s.some(function (t) {
                                return t.ing;
                              })),
                              !l)
                            ) {
                              t.n = 6;
                              break;
                            }
                            throw 'DialogQueueManager: 其他dialog正在展示';
                          case 6:
                            (u = (0, d.A)().m(function t() {
                              var n, o, r, l;
                              return (0, d.A)().w(
                                function (t) {
                                  while (1)
                                    switch ((t.p = t.n)) {
                                      case 0:
                                        return (
                                          (n = s[f]),
                                          (t.p = 1),
                                          (t.n = 2),
                                          Promise.race([
                                            (0, h.A)(
                                              (0, d.A)().m(function t() {
                                                var e, o;
                                                return (0, d.A)().w(function (t) {
                                                  while (1)
                                                    switch (t.n) {
                                                      case 0:
                                                        return (e = C(a)), (t.n = 1), n.show();
                                                      case 1:
                                                        if (((o = t.v), !1 !== o)) {
                                                          t.n = 2;
                                                          break;
                                                        }
                                                        return t.a(2, o);
                                                      case 2:
                                                        return (t.n = 3), e;
                                                      case 3:
                                                        return t.a(2, o);
                                                    }
                                                }, t);
                                              }),
                                            )(),
                                            k(D.showMaxWaitTime),
                                          ])
                                        );
                                      case 2:
                                        if (((o = t.v), e.showSalt === i)) {
                                          t.n = 3;
                                          break;
                                        }
                                        throw 'DialogQueueManager: 展示方法已发生变化,阻止执行2,' + n.key;
                                      case 3:
                                        if (!1 !== o) {
                                          t.n = 4;
                                          break;
                                        }
                                        return (n.ing = !1), t.a(2, 0);
                                      case 4:
                                        if ('function' !== typeof o) {
                                          t.n = 6;
                                          break;
                                        }
                                        return (
                                          (n.ing = !0),
                                          T.info('决定展示', n.key),
                                          (t.n = 5),
                                          o({
                                            next: (function () {
                                              var t = (0, h.A)(
                                                (0, d.A)().m(function t() {
                                                  return (0, d.A)().w(function (t) {
                                                    while (1)
                                                      switch (t.n) {
                                                        case 0:
                                                          return (t.n = 1), C(0);
                                                        case 1:
                                                          return (t.n = 2), e.next();
                                                        case 2:
                                                          return t.a(2);
                                                      }
                                                  }, t);
                                                }),
                                              );
                                              function n() {
                                                return t.apply(this, arguments);
                                              }
                                              return n;
                                            })(),
                                          })
                                        );
                                      case 5:
                                        return (r = t.v), 'function' === typeof r && (n.onClose = r), t.a(2, 1);
                                      case 6:
                                        throw 'DialogQueueManager: show方法返回值不是function或false';
                                      case 7:
                                        return (
                                          (t.p = 7),
                                          (l = t.v),
                                          (n.ing = !1),
                                          T.info('队列元素show方法执行失败', l),
                                          t.a(2, 0)
                                        );
                                      case 8:
                                        return t.a(2);
                                    }
                                },
                                t,
                                null,
                                [[1, 7]],
                              );
                            })),
                              (f = 0);
                          case 7:
                            if (!(f < s.length)) {
                              t.n = 11;
                              break;
                            }
                            return t.d((0, p.A)(u()), 8);
                          case 8:
                            if (((c = t.v), 0 !== c)) {
                              t.n = 9;
                              break;
                            }
                            return t.a(3, 10);
                          case 9:
                            if (1 !== c) {
                              t.n = 10;
                              break;
                            }
                            return t.a(3, 11);
                          case 10:
                            f++, (t.n = 7);
                            break;
                          case 11:
                            t.n = 13;
                            break;
                          case 12:
                            (t.p = 12), (v = t.v), T.info('队列展示异常：', v);
                          case 13:
                            return t.a(2);
                        }
                    },
                    t,
                    null,
                    [[2, 12]],
                  );
                }),
              ),
            ),
            (0, A.A)(
              this,
              'next',
              (0, h.A)(
                (0, d.A)().m(function t() {
                  var n;
                  return (0, d.A)().w(
                    function (t) {
                      while (1)
                        switch ((t.p = t.n)) {
                          case 0:
                            return (t.p = 0), (t.n = 1), e.hide();
                          case 1:
                            return (t.n = 2), e.show({ delay: 0 });
                          case 2:
                            t.n = 4;
                            break;
                          case 3:
                            (t.p = 3), (n = t.v), T.info('DialogQueueManager.next.error', n);
                          case 4:
                            return t.a(2);
                        }
                    },
                    t,
                    null,
                    [[0, 3]],
                  );
                }),
              ),
            ),
            (0, A.A)(
              this,
              'hide',
              (0, h.A)(
                (0, d.A)().m(function t() {
                  var n, o, a, r;
                  return (0, d.A)().w(
                    function (t) {
                      while (1)
                        switch ((t.p = t.n)) {
                          case 0:
                            if (
                              ((t.p = 0),
                              (n = e.list.find(function (t) {
                                return t.ing;
                              })),
                              n)
                            ) {
                              t.n = 1;
                              break;
                            }
                            throw '没有正在展示的队列元素';
                          case 1:
                            if (((t.p = 1), (o = n.onClose), !o)) {
                              t.n = 2;
                              break;
                            }
                            return (t.n = 2), n.onClose();
                          case 2:
                            t.n = 4;
                            break;
                          case 3:
                            (t.p = 3), (a = t.v), T.info('队列元素onClose方法执行失败', a);
                          case 4:
                            (n.ing = !1), (n.online = !1), (t.n = 6);
                            break;
                          case 5:
                            (t.p = 5), (r = t.v), T.info('DialogQueueManager.close', r);
                          case 6:
                            return t.a(2);
                        }
                    },
                    t,
                    null,
                    [
                      [1, 3],
                      [0, 5],
                    ],
                  );
                }),
              ),
            ),
            (0, A.A)(this, 'reset', function () {
              e.list = E(e.keyList);
            }),
            (this.bindPath = i),
            (this.keyList = a),
            this.reset();
        }),
        O = { HALI: 'HALI', AIGOODAIR: 'AIGOODAIR_GUIDE' },
        M = new I({ keyList: [O.AIGOODAIR, O.HALI] }),
        N = n(99821),
        B = n(49220),
        W = {
          __name: 'DeviceHome',
          setup: function (t) {
            var e = (0, l.Pj)(),
              n = (0, s.EW)(function () {
                return e.getters.bottomColumnsStyle;
              });
            (0, s.sV)(function () {
              M.show();
            }),
              (0, s.hi)(function () {
                M.reset();
              });
            var o = (0, v.A)() || {},
              a = o.topColumns,
              r = o.bottomColumns,
              i = o.showBottom,
              u = o.showTop,
              c = (0, s.EW)(function () {
                return e.getters.isAirBoxDevice;
              });
            B.log('栏目分化', a, ',,,,', r, i, u);
            var f = !(
              null !== a &&
              void 0 !== a &&
              a.some(function (t) {
                return N.ZN.includes(null === t || void 0 === t ? void 0 : t.templateId);
              })
            );
            return (
              e.commit('setIsNotShowFiveDimensional', f),
              {
                __sfc: !0,
                store: e,
                bottomColumnsStyle: n,
                topColumns: a,
                bottomColumns: r,
                showBottom: i,
                showTop: u,
                isAirBoxDevice: c,
                isNotShowFiveDimensional: f,
              }
            );
          },
        },
        j = W,
        R = n(81656),
        H = (0, R.A)(j, c, f, !1, null, 'd1d61eee', null),
        Q = H.exports,
        G = n(866),
        V = (0, s.EW)(function () {
          var t, e;
          return null !==
            (t =
              null === (e = G.Ay.data) || void 0 === e || null === (e = e.deviceControlView) || void 0 === e
                ? void 0
                : e.title) && void 0 !== t
            ? t
            : '';
        }),
        F = { navList: [{ name: V || '中央空调', id: 1, isSelect: !0, componentName: Q, isShowComponent: !0 }] },
        U = F,
        q = n(97950),
        K = n.p + 'img/ellipsis_white.79d8bb85.png',
        z = n(61631),
        J = n(9548),
        Z = (n(16280), n(76918), n(72712), n(18237), n(79432), n(75918)),
        $ = n(36098),
        X = n(49220),
        Y = ['sortCommonFunctions'],
        tt = (function () {
          var t = (0, h.A)(
            (0, d.A)().m(function t(e) {
              var n, o, a, r, i, s, l, u;
              return (0, d.A)().w(
                function (t) {
                  while (1)
                    switch ((t.p = t.n)) {
                      case 0:
                        return (t.p = 0), (t.n = 1), (0, $._z)(e || Y);
                      case 1:
                        if (
                          ((n = t.v),
                          (o = n.data),
                          (a = void 0 === o ? {} : o),
                          (r = a.payload),
                          (i = void 0 === r ? {} : r),
                          'SUCCESS' !== (null === i || void 0 === i ? void 0 : i.status))
                        ) {
                          t.n = 2;
                          break;
                        }
                        (s = (null === i || void 0 === i ? void 0 : i.businessDatas) || []),
                          (l = s.reduce(function (t, e) {
                            return (t[e.businessDataType] = JSON.parse(e.businessData || '[]')), t;
                          }, {})),
                          Z.A.commit('setCloudCacheData', (0, b.A)((0, b.A)({}, Z.A.state.allCloudCacheData), l)),
                          (t.n = 3);
                        break;
                      case 2:
                        throw new Error('接口状态ERROR');
                      case 3:
                        t.n = 5;
                        break;
                      case 4:
                        (t.p = 4),
                          (u = t.v),
                          X.error('[useCloudCacheData] 获取云缓存数据失败:', u),
                          Z.A.state.allCloudCacheData || Z.A.commit('setCloudCacheData', {});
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
          return function (e) {
            return t.apply(this, arguments);
          };
        })(),
        et = {
          __name: 'Aircondition',
          props: { categoryCode: { type: String, default: '' }, enterCode: { type: String, default: '' } },
          setup: function (t) {
            var e = t,
              n = (0, s.EW)(function () {
                return '1' != e.enterCode;
              }),
              o = (0, z.I5)(J.Sh.ONLINE, J.Hs.ONLINE),
              a = o.status,
              r = (0, z.I5)(J.Sh.POWER_CONTROL, J.Hs.POWER_CONTROL),
              i = r.status,
              c = U.navList,
              f = (0, l.rd)(),
              v = (0, l.Pj)(),
              p = (0, s.Kh)({ navList: c }),
              d = (0, s.EW)(function () {
                return v.getters.controlPageStlye || {};
              }),
              h = (0, s.EW)(function () {
                return { backgroundColor: d.value.backgroundColor };
              }),
              m = function () {
                f.push({ name: 'SettingUp' });
              };
            return (
              (0, s.sV)(function () {
                tt();
              }),
              {
                __sfc: !0,
                props: e,
                close: n,
                onlineStatus: a,
                powerStatus: i,
                navList: c,
                $router: f,
                store: v,
                state: p,
                controlPageStlye: d,
                controlPageStaticStlye: h,
                handlEllipsis: m,
                BaseLayout: u.A,
                backPng: q,
                ellipsisPng: K,
              }
            );
          },
        },
        nt = et,
        ot = (0, R.A)(nt, r, i, !1, null, '11c1a1d0', null),
        at = ot.exports,
        rt = {
          __name: 'MainLauncher',
          setup: function (t) {
            var e,
              n,
              o =
                null === (e = G.Ay.data) || void 0 === e || null === (e = e.query) || void 0 === e
                  ? void 0
                  : e.categoryCode,
              a =
                null === (n = G.Ay.data) || void 0 === n || null === (n = n.query) || void 0 === n
                  ? void 0
                  : n.enterCode;
            return { __sfc: !0, categoryCode: o, enterCode: a, Aircondition: at };
          },
        },
        it = rt,
        st = (0, R.A)(it, o, a, !1, null, '7e3d0185', null),
        lt = st.exports;
    },
  },
]);
