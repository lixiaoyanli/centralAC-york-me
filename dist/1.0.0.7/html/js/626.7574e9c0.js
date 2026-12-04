'use strict';
(self['webpackChunkcentralAC_hitachi'] = self['webpackChunkcentralAC_hitachi'] || []).push([
  [626],
  {
    83626: function (t, a, e) {
      e.r(a),
        e.d(a, {
          default: function () {
            return y;
          },
        });
      var l = function () {
          var t = this,
            a = t._self._c,
            e = t._self._setupProxy;
          return a('div', { staticClass: 'filter-container' }, [
            a(
              'div',
              { staticClass: 'top-content' },
              [
                a(e.NavBar, { attrs: { close: !1 } }, [t._v('故障排除')]),
                a('div', { staticClass: 'middleList' }, [
                  a('div', { staticClass: 'faultContent' }, [
                    a('div', { staticClass: 'name', class: { 'no-code-name': !(e.isShowFault || e.defectCode) } }, [
                      t._v('故障名称：' + t._s(e.defectName)),
                    ]),
                    e.isShowFault || e.defectCode
                      ? a('div', { staticClass: 'code' }, [t._v('故障码：' + t._s(e.defectCode))])
                      : t._e(),
                  ]),
                  e.reason
                    ? a('div', { staticClass: 'reason', domProps: { innerHTML: t._s(''.concat(e.reason)) } })
                    : t._e(),
                ]),
              ],
              1,
            ),
            a('div', { staticClass: 'reset' }, [
              a(
                'div',
                { staticClass: 'rest-bottom' },
                [
                  a(
                    e.JHKButton,
                    {
                      staticClass: 'bottom-btn bottom-btn-outline',
                      attrs: { size: 'large' },
                      on: { click: e.reportFix },
                    },
                    [t._v('一键报修')],
                  ),
                  a(
                    e.JHKButton,
                    {
                      staticClass: 'bottom-btn bottom-btn-primary',
                      attrs: { size: 'large', type: 'primary' },
                      on: { click: e.callPhone },
                    },
                    [t._v(' 电话客服 ')],
                  ),
                ],
                1,
              ),
              a('div', { staticClass: 'ios-safe-bottom-10' }),
            ]),
          ]);
        },
        n = [],
        o = e(74953),
        u = e(9217),
        i = e(24634),
        s = (e(28706), e(475)),
        v = e(4426),
        r = e(87026),
        d = e(62412),
        c = e(866),
        f = e(39590),
        m = e(28957),
        C = e(61631),
        p = e(80548),
        _ = e(9548),
        h = {
          __name: 'FaultDetailPage',
          setup: function (t) {
            var a,
              e =
                null === (a = c.Ay.data) || void 0 === a || null === (a = a.query) || void 0 === a
                  ? void 0
                  : a.categoryCode,
              l = (0, C.I5)(f.o[f.M[e]], f.M[e]),
              n = l.currentOption,
              h = (0, s.KR)(''),
              T = (0, s.KR)(''),
              b = (0, s.KR)(''),
              A = null,
              y = function (t) {
                clearTimeout(A),
                  +t
                    ? (0, v.d1)({ brandTheme: 'york', message: '查询失败' })
                    : (0, v.d1)({ brandTheme: 'york', message: '故障已解除' });
              };
            (0, s.xo)(function () {
              return clearTimeout(A);
            });
            var F = (0, C.I5)(_.Sh.FAULT_STATUS, _.Hs.FAULT_STATUS),
              S = F.supported,
              k = F.status,
              g = (0, s.EW)(function () {
                return (
                  (null === S || void 0 === S ? void 0 : S.value) &&
                  (null === k || void 0 === k ? void 0 : k.value) &&
                  '1' === (null === k || void 0 === k ? void 0 : k.value)
                );
              }),
              N = (0, C.I5)(_.Sh.VENTILATIONFAULT, _.Hs.VENTILATIONFAULT),
              w = N.status,
              B = (0, s.EW)(function () {
                return (null === w || void 0 === w ? void 0 : w.value) === p.TF;
              }),
              L = (function () {
                var t = (0, i.A)(
                  (0, u.A)().m(function t(a, e) {
                    var l, o, i, s, v, r, d, c;
                    return (0, u.A)().w(
                      function (t) {
                        while (1)
                          switch ((t.p = t.n)) {
                            case 0:
                              if (!g.value) {
                                t.n = 5;
                                break;
                              }
                              return (t.p = 1), (t.n = 2), (0, m.y)(a);
                            case 2:
                              if (
                                ((s = t.v),
                                'SUCCESS' !==
                                  (null === (l = s.data) || void 0 === l || null === (l = l.payload) || void 0 === l
                                    ? void 0
                                    : l.status))
                              ) {
                                t.n = 3;
                                break;
                              }
                              return (
                                (T.value =
                                  null === (v = s.data) ||
                                  void 0 === v ||
                                  null === (v = v.payload) ||
                                  void 0 === v ||
                                  null === (v = v.commonFault) ||
                                  void 0 === v
                                    ? void 0
                                    : v.faultName),
                                (b.value =
                                  null === (r = s.data) ||
                                  void 0 === r ||
                                  null === (r = r.payload) ||
                                  void 0 === r ||
                                  null === (r = r.commonFault) ||
                                  void 0 === r
                                    ? void 0
                                    : r.faultDesc),
                                (h.value = a),
                                t.a(2)
                              );
                            case 3:
                              return (
                                (h.value =
                                  (null === n || void 0 === n || null === (o = n.value) || void 0 === o
                                    ? void 0
                                    : o.code) || a),
                                (T.value =
                                  (null === n || void 0 === n || null === (i = n.value) || void 0 === i
                                    ? void 0
                                    : i.name) || ''),
                                (b.value = ''),
                                t.a(2, !1)
                              );
                            case 4:
                              return (
                                (t.p = 4),
                                t.v,
                                (h.value =
                                  (null === n || void 0 === n || null === (d = n.value) || void 0 === d
                                    ? void 0
                                    : d.code) || a),
                                (T.value =
                                  (null === n || void 0 === n || null === (c = n.value) || void 0 === c
                                    ? void 0
                                    : c.name) || ''),
                                (b.value = ''),
                                t.a(2, !1)
                              );
                            case 5:
                              if (!e) {
                                t.n = 6;
                                break;
                              }
                              return (T.value = p.nB.defectName), (b.value = p.nB.reason), (h.value = ''), t.a(2, !1);
                            case 6:
                              y();
                            case 7:
                              return t.a(2);
                          }
                      },
                      t,
                      null,
                      [[1, 4]],
                    );
                  }),
                );
                return function (a, e) {
                  return t.apply(this, arguments);
                };
              })();
            (0, s.wB)(
              [
                function () {
                  var t;
                  return null === n || void 0 === n || null === (t = n.value) || void 0 === t ? void 0 : t.code;
                },
                function () {
                  return null === B || void 0 === B ? void 0 : B.value;
                },
              ],
              function (t) {
                var a = (0, o.A)(t, 2),
                  e = a[0],
                  l = a[1];
                L(e, l);
              },
              { immediate: !0 },
            );
            var U = function () {
                (0, r.DU)('4006206607');
              },
              I = function () {
                var t =
                  null !== h && void 0 !== h && h.value && null !== T && void 0 !== T && T.value
                    ? '【故障代码'
                        .concat(null === h || void 0 === h ? void 0 : h.value, '】')
                        .concat(null === T || void 0 === T ? void 0 : T.value)
                    : '';
                (0, r.Ns)({ categoryCode: e, serviceRemark: t });
              };
            return {
              __sfc: !0,
              categoryCode: e,
              currentfault: n,
              defectCode: h,
              defectName: T,
              reason: b,
              timer: A,
              showErrorMessage: y,
              support: S,
              faultCentralValue: k,
              isShowFault: g,
              ventilationFaultStatus: w,
              isVentilationStatusFault: B,
              getFault: L,
              callPhone: U,
              reportFix: I,
              NavBar: d.A,
              JHKButton: v.gZ,
            };
          },
        },
        T = h,
        b = e(81656),
        A = (0, b.A)(T, l, n, !1, null, '4d76e2d5', null),
        y = A.exports;
    },
  },
]);
