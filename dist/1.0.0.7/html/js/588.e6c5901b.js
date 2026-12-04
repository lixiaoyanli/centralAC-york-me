'use strict';
(self['webpackChunkcentralAC_hitachi'] = self['webpackChunkcentralAC_hitachi'] || []).push([
  [588],
  {
    38957: function (t, e, a) {
      t.exports = a.p + 'img/inverted-triangle.9180f1be.png';
    },
    77986: function (t, e, a) {
      a.r(e),
        a.d(e, {
          default: function () {
            return b;
          },
        });
      var i = function () {
          var t = this,
            e = t._self._c,
            i = t._self._setupProxy;
          return e('div', { staticClass: 'temperature-detail-page' }, [
            e(
              'div',
              { staticClass: 'page-hero' },
              [
                e('img', { staticClass: 'page-hero-bg', attrs: { src: i.topBgImg, 'aria-hidden': 'true' } }),
                e(i.NavBar, [t._v(t._s(i.currentIndicatorLabel))]),
                e('div', { staticClass: 'hero-body' }, [
                  e(
                    'div',
                    {
                      staticClass: 'current-temp',
                      class: { 'current-temp--with-label': 'airQuality' === i.currentIndicatorCode },
                    },
                    [
                      e('span', { staticClass: 'temp-value' }, [t._v(t._s(i.displayTemp))]),
                      e('span', { staticClass: 'temp-unit' }, [t._v(t._s(i.currentIndicatorUnit))]),
                    ],
                  ),
                  'airQuality' === i.currentIndicatorCode
                    ? e('div', { staticClass: 'current-label' }, [t._v('当前')])
                    : t._e(),
                  i.showChartSection
                    ? e('div', { staticClass: 'statistic-info' }, [
                        e('div', { staticClass: 'statistic-item' }, [
                          t._v('今日最高：' + t._s(i.formatDecimal(i.statisticData.valueMax))),
                        ]),
                        e('div', { staticClass: 'statistic-item' }, [
                          t._v('今日最低：' + t._s(i.formatDecimal(i.statisticData.valueMin))),
                        ]),
                        e('div', { staticClass: 'statistic-item' }, [
                          t._v('今日平均：' + t._s(i.formatDecimal(i.statisticData.valueAvg))),
                        ]),
                      ])
                    : t._e(),
                  i.scaleLabels.length > 0
                    ? e('div', { staticClass: 'comfort-scale' }, [
                        e('div', { staticClass: 'scale-track' }, [
                          e('img', {
                            staticClass: 'scale-indicator',
                            style: i.indicatorStyle,
                            attrs: { src: a(38957), alt: '指示器' },
                          }),
                          e('div', { staticClass: 'scale-bar' }),
                        ]),
                        e(
                          'div',
                          { staticClass: 'scale-labels' },
                          t._l(i.scaleLabels, function (a, i) {
                            return e('span', { key: i }, [t._v(t._s(a))]);
                          }),
                          0,
                        ),
                      ])
                    : t._e(),
                ]),
              ],
              1,
            ),
            'airQuality' === i.currentIndicatorCode
              ? e('div', [
                  e('div', { staticClass: 'air-quality-description' }, [
                    t._v(
                      ' 室内空气清洁指数反映的是您家中空气质量的综合状态。我们根据约克小方检测的PM2.5、CO₂、TVOC计算得出，数值越高，空气质量越好。 ',
                    ),
                  ]),
                  e('div', { staticClass: 'level-title' }, [t._v('空气清洁指数等级划分')]),
                  t._m(0),
                ])
              : t._e(),
            i.showChartSection
              ? e(
                  'div',
                  { staticClass: 'page-body' },
                  [
                    e('div', { staticClass: 'trend-title-row', on: { click: i.onTipClick } }, [
                      e('span', { staticClass: 'trend-title' }, [t._v(t._s(i.currentIndicatorLabel))]),
                      e('img', { staticClass: 'trend-tip-icon', attrs: { src: i.questionImg, alt: '说明' } }),
                    ]),
                    e(i.HistoryChart, {
                      attrs: { indicatorCode: i.currentIndicatorCode, showTooltip: !0, unit: i.currentIndicatorUnit },
                    }),
                  ],
                  1,
                )
              : t._e(),
          ]);
        },
        l = [
          function () {
            var t = this,
              e = t._self._c;
            t._self._setupProxy;
            return e('div', { staticClass: 'level-box' }, [
              e('div', { staticClass: 'level-item level1' }, [t._v('优：100')]),
              e('div', { staticClass: 'level-item level2' }, [t._v('良：50-99')]),
              e('div', { staticClass: 'level-item level3' }, [t._v('差：0-49')]),
            ]);
          },
        ],
        n = a(9217),
        r = a(24634),
        u =
          (a(28706),
          a(2008),
          a(48980),
          a(62062),
          a(18111),
          a(22489),
          a(61701),
          a(2892),
          a(32637),
          a(9868),
          a(26099),
          a(475)),
        s = a(91488),
        o = a.n(s),
        c = a(7822),
        v = a(62412),
        d = a(4962),
        C = a(4426),
        p = a(61631),
        m = a(9548),
        f = a(58695),
        h = a(52875),
        y = a(94058),
        S = a.p + 'img/top_bg_img.5d020dde.png',
        _ = a(49220),
        g = {
          __name: 'AirQualityDetailPage',
          setup: function (t) {
            var e = (0, c.lq)(),
              a = {
                realTemperature: {
                  label: '温度',
                  stateCode: m.Sh.REAL_TEMPERATURE,
                  functionCode: m.Hs.REAL_TEMPERATURE,
                  unit: '℃',
                  levelStateCode: null,
                  levelFunctionCode: null,
                },
                humidity: {
                  label: '湿度',
                  stateCode: m.Sh.Humidity,
                  functionCode: m.Hs.Humidity,
                  unit: '%',
                  levelStateCode: null,
                  levelFunctionCode: null,
                },
                pm25: {
                  label: 'PM2.5',
                  stateCode: m.Sh.PM25,
                  functionCode: m.Hs.PM25,
                  unit: 'μg/m³',
                  levelStateCode: m.Sh.PM25Level,
                  levelFunctionCode: m.Hs.PM25Level,
                },
                co2: {
                  label: 'CO₂',
                  stateCode: m.Sh.CO2,
                  functionCode: m.Hs.CO2,
                  unit: 'ppm',
                  levelStateCode: m.Sh.CO2Level,
                  levelFunctionCode: m.Hs.CO2Level,
                },
                tvoc: {
                  label: 'TVOC',
                  stateCode: m.Sh.TVOC,
                  functionCode: m.Hs.TVOC,
                  unit: 'mg/m³',
                  levelStateCode: m.Sh.TVOCLevel,
                  levelFunctionCode: m.Hs.TVOCLevel,
                },
                airQuality: {
                  label: '清洁指数',
                  stateCode: m.Sh.AirQuality,
                  functionCode: m.Hs.AirQuality,
                  unit: '',
                  levelStateCode: m.Sh.AirQualityLevel,
                  levelFunctionCode: m.Hs.AirQualityLevel,
                },
              },
              i = (0, u.EW)(function () {
                return e.query.indicatorCode || 'realTemperature';
              }),
              l = (0, u.EW)(function () {
                return a[i.value] || a.realTemperature;
              }),
              s = (0, u.EW)(function () {
                return l.value.label;
              }),
              g = (0, u.EW)(function () {
                return l.value.unit;
              }),
              L = (0, u.EW)(function () {
                return 'airQuality' !== i.value;
              }),
              T = (0, p.I5)(m.Sh.REAL_TEMPERATURE, m.Hs.REAL_TEMPERATURE),
              A = T.status,
              b = (0, p.I5)(m.Sh.Humidity, m.Hs.Humidity),
              I = b.status,
              E = (0, p.I5)(m.Sh.PM25, m.Hs.PM25),
              O = E.status,
              M = (0, p.I5)(m.Sh.CO2, m.Hs.CO2),
              H = M.status,
              P = (0, p.I5)(m.Sh.TVOC, m.Hs.TVOC),
              Q = P.status,
              w = (0, p.I5)(m.Sh.AirQuality, m.Hs.AirQuality),
              x = w.status,
              D = (0, p.I5)(m.Sh.PM25Level, m.Hs.PM25Level),
              N = D.status,
              R = D.options,
              V = (0, p.I5)(m.Sh.CO2Level, m.Hs.CO2Level),
              W = V.status,
              k = V.options,
              F = (0, p.I5)(m.Sh.TVOCLevel, m.Hs.TVOCLevel),
              B = F.status,
              U = F.options,
              q = (0, p.I5)(m.Sh.AirQualityLevel, m.Hs.AirQualityLevel),
              Y = q.status,
              K = q.options,
              $ = (0, u.EW)(function () {
                var t,
                  e = { realTemperature: A, humidity: I, pm25: O, co2: H, tvoc: Q, airQuality: x };
                return null === (t = e[i.value]) || void 0 === t ? void 0 : t.value;
              }),
              j = (0, u.EW)(function () {
                var t = { realTemperature: null, humidity: null, pm25: N, co2: W, tvoc: B, airQuality: Y };
                return t[i.value];
              }),
              z = (0, u.EW)(function () {
                var t = {
                  realTemperature: null,
                  humidity: null,
                  pm25: null === R || void 0 === R ? void 0 : R.value,
                  co2: null === k || void 0 === k ? void 0 : k.value,
                  tvoc: null === U || void 0 === U ? void 0 : U.value,
                  airQuality: null === K || void 0 === K ? void 0 : K.value,
                };
                return t[i.value];
              }),
              G = (0, u.EW)(function () {
                var t = z.value;
                if (!t || !Array.isArray(t) || 0 === t.length) {
                  var e = { realTemperature: ['低温', '舒适', '高温'], humidity: ['干燥', '舒适', '潮湿'] };
                  return e[i.value] || [];
                }
                return t
                  .map(function (t) {
                    return t.name;
                  })
                  .filter(Boolean);
              }),
              J = (0, u.EW)(function () {
                var t = $.value;
                if (void 0 === t || null === t || '' === t) return null;
                var e = Number(t);
                return Number.isNaN(e) || (0, f.$M)(l.value.stateCode, e) ? null : e;
              }),
              X = (0, u.EW)(function () {
                return null === J.value ? '--' : String(J.value);
              }),
              Z = function (t, e) {
                if (!e || !Array.isArray(e) || 0 === e.length) return 50;
                var a = e.findIndex(function (e) {
                  return String(e.value) === String(t);
                });
                if (-1 === a) return 50;
                var i = e.length;
                return 1 === i ? 50 : (a / (i - 1)) * 100;
              },
              tt = function (t) {
                return t < 18 ? 0 : t <= 26 ? 1 : 2;
              },
              et = function (t) {
                return t < 30 ? 0 : t <= 60 ? 1 : 2;
              },
              at = 21.75,
              it = (0, u.EW)(function () {
                var t = 50;
                if ('realTemperature' === i.value) {
                  var e = J.value;
                  if (null !== e) {
                    var a = tt(e);
                    t = (a / 2) * 100;
                  }
                } else if ('humidity' === i.value) {
                  var l = J.value;
                  if (null !== l) {
                    var n = et(l);
                    t = (n / 2) * 100;
                  }
                } else {
                  var r = j.value,
                    u = null === r || void 0 === r ? void 0 : r.value,
                    s = z.value;
                  void 0 !== u && null !== u && Array.isArray(s) && (t = Z(u, s));
                }
                var o = { left: 'calc('.concat(t, '% - ').concat(at, 'px)') };
                return (
                  t > 70 && (o.marginLeft = '-'.concat(at, 'px')), t < 30 && (o.marginLeft = ''.concat(at, 'px')), o
                );
              }),
              lt = {
                realTemperature: {
                  title: '温湿度百科',
                  desc: '人体感受到的温度取决于多项因素，例如气温、热辐射、湿度、风速、人体活动和健康状况、着装等。其中温度和湿度是影响人体舒适度的两个重要因素。',
                },
                humidity: {
                  title: '温湿度百科',
                  desc: '人体感受到的温度取决于多项因素，例如气温、热辐射、湿度、风速、人体活动和健康状况、着装等。其中温度和湿度是影响人体舒适度的两个重要因素。',
                },
                pm25: {
                  title: 'PM2.5百科',
                  desc: 'PM2.5 指≤2.5 微米的细颗粒物，可侵入肺泡，损害呼吸、心血管系统，诱发支气管炎、哮喘、冠心病等。来源分自然（扬尘、火山、森林火灾等）与人为（工业燃料燃烧、机动车尾气、焚烧扬尘）；室内主要来自二手烟、烹饪油烟。',
                },
                tvoc: {
                  title: 'TVOC百科',
                  desc: 'TVOC 为总挥发性有机化合物，有刺激性气味，且有些化合物具有毒性。会刺激身体，引发头晕胸闷、恶心不适，严重可损伤肝脏及造血系统。',
                },
                co2: {
                  title: 'CO₂百科',
                  desc: 'CO₂即二氧化碳，约占大气体积的0.04%(400ppm)，室内主要来源于人体呼吸。浓度过高易犯困、头痛恶心，超过5000ppm 环境请勿久留。',
                },
              },
              nt = (0, u.EW)(function () {
                return lt[i.value] || lt.realTemperature;
              }),
              rt = (function () {
                var t = (0, r.A)(
                  (0, n.A)().m(function t() {
                    return (0, n.A)().w(
                      function (t) {
                        while (1)
                          switch ((t.p = t.n)) {
                            case 0:
                              return (
                                (t.p = 0),
                                (t.n = 1),
                                C.or.confirm({
                                  title: nt.value.title,
                                  dialogContentList: [{ desc: nt.value.desc }],
                                  showCancelButton: !1,
                                  confirmButtonText: '我知道了',
                                  brandTheme: 'york',
                                })
                              );
                            case 1:
                              t.n = 3;
                              break;
                            case 2:
                              (t.p = 2), t.v;
                            case 3:
                              return t.a(2);
                          }
                      },
                      t,
                      null,
                      [[0, 2]],
                    );
                  }),
                );
                return function () {
                  return t.apply(this, arguments);
                };
              })(),
              ut = (0, u.KR)({ valueMax: null, valueMin: null, valueAvg: null }),
              st = (function () {
                var t = (0, r.A)(
                  (0, n.A)().m(function t() {
                    var e, a, l, r, u, s, c, v;
                    return (0, n.A)().w(
                      function (t) {
                        while (1)
                          switch ((t.p = t.n)) {
                            case 0:
                              return (
                                (t.p = 0),
                                (a = {
                                  indicatorCode: i.value,
                                  dateCode: o()().format('YYYY-MM-DD'),
                                  valueNow: $.value,
                                }),
                                (t.n = 1),
                                (0, h.cC)(a)
                              );
                            case 1:
                              (l = t.v),
                                'SUCCESS' ===
                                  (null === l ||
                                  void 0 === l ||
                                  null === (e = l.data) ||
                                  void 0 === e ||
                                  null === (e = e.payload) ||
                                  void 0 === e
                                    ? void 0
                                    : e.status) &&
                                  ((c = l.data.payload.statisticData || {}),
                                  (ut.value = {
                                    valueMax: null !== (r = c.valueMax) && void 0 !== r ? r : null,
                                    valueMin: null !== (u = c.valueMin) && void 0 !== u ? u : null,
                                    valueAvg: null !== (s = c.valueAvg) && void 0 !== s ? s : null,
                                  })),
                                (t.n = 3);
                              break;
                            case 2:
                              (t.p = 2), (v = t.v), _.error('获取统计数据失败:', v);
                            case 3:
                              return t.a(2);
                          }
                      },
                      t,
                      null,
                      [[0, 2]],
                    );
                  }),
                );
                return function () {
                  return t.apply(this, arguments);
                };
              })(),
              ot = function (t) {
                if (null === t || void 0 === t || '' === t) return '--';
                var e = Number(t);
                return Number.isNaN(e) ? '--' : Number.isInteger(e) ? String(e) : e.toFixed(1);
              };
            return (
              (0, u.wB)(i, function () {
                st();
              }),
              (0, u.sV)(function () {
                st();
              }),
              {
                __sfc: !0,
                route: e,
                indicatorCodeMap: a,
                currentIndicatorCode: i,
                currentIndicatorConfig: l,
                currentIndicatorLabel: s,
                currentIndicatorUnit: g,
                showChartSection: L,
                realTempStatus: A,
                humidityStatus: I,
                pm25Status: O,
                co2Status: H,
                tvocStatus: Q,
                airQualityStatus: x,
                pm25LevelStatus: N,
                pm25LevelOptions: R,
                co2LevelStatus: W,
                co2LevelOptions: k,
                tvocLevelStatus: B,
                tvocLevelOptions: U,
                airQualityLevelStatus: Y,
                airQualityLevelOptions: K,
                currentIndicatorStatus: $,
                currentLevelStatus: j,
                currentLevelOptions: z,
                scaleLabels: G,
                tempNumber: J,
                displayTemp: X,
                mapLevelToPercent: Z,
                getTemperatureLevelIndex: tt,
                getHumidityLevelIndex: et,
                INDICATOR_OFFSET: at,
                indicatorStyle: it,
                encyclopediaContent: lt,
                currentEncyclopedia: nt,
                onTipClick: rt,
                statisticData: ut,
                fetchStatisticData: st,
                formatDecimal: ot,
                NavBar: v.A,
                HistoryChart: d.A,
                questionImg: y,
                topBgImg: S,
              }
            );
          },
        },
        L = g,
        T = a(81656),
        A = (0, T.A)(L, i, l, !1, null, '2a3c2103', null),
        b = A.exports;
    },
  },
]);
