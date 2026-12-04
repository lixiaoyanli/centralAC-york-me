# Spec Delta

## Purpose

将空气质量展示组件按设备类型拆分为空气盒子和非空气盒子两个组件,提升代码可维护性和扩展性,同时保持现有功能的向后兼容。

## MODIFIED Requirements

### Requirement: 空气质量组件动态加载

系统应根据设备类型动态加载对应的空气质量展示组件,分为空气盒子和非空气盒子两类。

#### Scenario: 空气盒子空气质量组件加载

- **WHEN** 设备 categoryCode 为 `connector.device.type.detector.airQuality`
- **THEN** 系统加载 `AirBoxAirQuality.vue` 组件,展示空气盒子的空气质量网格

#### Scenario: 其他设备空气质量组件加载

- **WHEN** 设备 categoryCode 不为 `connector.device.type.detector.airQuality`
- **THEN** 系统加载 `OtherDeviceAirQuality.vue` 组件,展示线控器、Cat1 设备等的空气质量网格

## ADDED Requirements

### Requirement: 空气盒子空气质量组件

系统应提供独立的空气盒子空气质量展示组件,固定展示5项空气质量指标。

#### Scenario: 空气盒子空气质量指标展示

- **WHEN** 空气盒子设备在线
- **THEN** 空气质量组件固定展示5项指标:室内温度、室内湿度、室内TVOC、室内PM2.5、室内CO2

#### Scenario: 空气盒子空气质量指标颜色显示

- **WHEN** 空气盒子空气质量指标有数值
- **THEN** 根据指标数值显示对应颜色(绿色=优/舒适,橙色=一般/良,红色=差/不舒适,蓝色=低温/潮湿)

#### Scenario: 空气盒子空气质量离线状态

- **WHEN** 空气盒子设备离线
- **THEN** 空气质量组件整体透明度降低为0.4,并禁用点击交互

#### Scenario: 空气盒子空气质量点击进入详情

- **WHEN** 用户点击空气盒子空气质量指标项
- **THEN** 跳转到对应的空气质量详情页,展示该指标的详细信息和历史数据

#### Scenario: 空气盒子空气质量有效值判断

- **WHEN** 空气盒子空气质量指标值超出有效值区间
- **THEN** 该指标值丢弃处理,显示 "--"

### Requirement: 其他设备空气质量组件

系统应提供其他设备空气质量展示组件,动态展示有效的空气质量指标。

#### Scenario: 其他设备空气质量指标展示

- **WHEN** 其他设备有空气质量指标数据
- **THEN** 空气质量组件动态展示有效的指标,最多展示5项(室内温度、湿度、TVOC、PM2.5、CO2)

#### Scenario: 其他设备空气质量指标过滤

- **WHEN** 其他设备的某项空气质量指标无数据
- **THEN** 该指标不展示,只展示有数据的指标

#### Scenario: 其他设备空气质量指标颜色显示

- **WHEN** 其他设备空气质量指标有数值
- **THEN** 根据指标数值显示对应颜色,与空气盒子颜色规则一致

#### Scenario: 其他设备空气质量不支持点击

- **WHEN** 用户点击其他设备空气质量指标项
- **THEN** 不触发任何操作,不跳转到详情页

#### Scenario: 其他设备空气质量显示条件

- **WHEN** 其他设备没有 TVOC 或 PM2.5 数据
- **THEN** 空气质量组件不显示

### Requirement: 空气质量组件引用更新

系统应更新 DeviceStatus 组件中对 AirQuality 组件的引用,改为根据设备类型动态加载对应的子组件。

#### Scenario: 空气盒子状态组件引用空气质量组件

- **WHEN** 空气盒子状态组件需要展示空气质量
- **THEN** 引用 `AirBoxAirQuality.vue` 组件

#### Scenario: 其他设备状态组件引用空气质量组件

- **WHEN** 其他设备状态组件需要展示空气质量
- **THEN** 引用 `OtherDeviceAirQuality.vue` 组件

#### Scenario: 空气质量组件功能不受影响

- **WHEN** 完成组件拆分和引用更新
- **THEN** 空气质量展示功能与之前保持一致,无功能变化
