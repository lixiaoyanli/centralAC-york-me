# Spec Delta

## Purpose

将设备状态展示组件按设备类型拆分为独立组件,提升代码可维护性和扩展性,同时保持现有功能的向后兼容。

## MODIFIED Requirements

### Requirement: 设备状态区域组件动态加载

系统应根据设备类型动态加载对应的状态展示组件,而不是在一个组件中通过条件判断实现所有设备类型的状态展示。

#### Scenario: 空气盒子状态组件加载

- **WHEN** 设备 categoryCode 为 `connector.device.type.detector.airQuality`
- **THEN** 系统加载 `AirBoxStatus.vue` 组件,展示清洁指数和空气质量状态

#### Scenario: 线控器状态组件加载

- **WHEN** 设备 categoryCode 为 `connector.device.type.VRVWifiWireController` 或 `connector.device.type.MultiACWireController`
- **THEN** 系统加载 `LineControllerStatus.vue` 组件,展示线控器的状态信息

#### Scenario: Cat1 多联机状态组件加载

- **WHEN** 设备 categoryCode 为 `connector.device.type.aircondition.central` 且 productCode 为 `hitachi_cat1_ac_yorkCat1`
- **THEN** 系统加载 `Cat1ACStatus.vue` 组件,展示 Cat1 多联机的状态信息

#### Scenario: Cat1 水模块状态组件加载

- **WHEN** 设备 categoryCode 为 `connector.device.type.waterheatcenter` 且 productCode 为 `hitachi_cat1_water_york`
- **THEN** 系统加载 `Cat1WaterStatus.vue` 组件,展示 Cat1 水模块的状态信息

## ADDED Requirements

### Requirement: 空气盒子状态组件

系统应提供独立的空气盒子状态展示组件,展示清洁指数和空气质量等级。

#### Scenario: 空气盒子清洁指数展示

- **WHEN** 空气盒子设备支持清洁指数功能
- **THEN** 状态组件展示"清洁指数 XX",并根据数值显示对应颜色(100=绿,≥50=橙,<50=红)

#### Scenario: 空气盒子空气质量等级展示

- **WHEN** 空气盒子设备支持空气质量等级功能
- **THEN** 状态组件展示"空气质量:XX",并支持点击跳转到空气质量详情页

#### Scenario: 空气盒子离线状态展示

- **WHEN** 空气盒子设备离线
- **THEN** 状态组件展示"已离线"文案,保持清洁指数和空气质量展示区域

### Requirement: 线控器状态组件

系统应提供独立的线控器状态展示组件,展示线控器的运行状态和设定温度。

#### Scenario: 线控器开机状态展示

- **WHEN** 线控器设备开机
- **THEN** 状态组件展示当前运行模式、室内温度、设定温度等状态信息

#### Scenario: 线控器关机状态展示

- **WHEN** 线控器设备关机
- **THEN** 状态组件展示"已关机"文案,以及室内温度等状态信息

#### Scenario: 线控器设定温度展示

- **WHEN** 线控器设备开机且支持设定温度功能
- **THEN** 状态组件在右上角展示设定温度,彩屏线控器在节能新风模式下不显示设定温度

### Requirement: Cat1 多联机状态组件

系统应提供独立的 Cat1 多联机状态展示组件,与线控器状态展示类似,但关机时温度湿度显示特殊处理。

#### Scenario: Cat1 多联机开机状态展示

- **WHEN** Cat1 多联机设备开机
- **THEN** 状态组件展示当前运行模式、室内温度、室内湿度等状态信息,与线控器状态展示一致

#### Scenario: Cat1 多联机关机状态展示

- **WHEN** Cat1 多联机设备关机
- **THEN** 状态组件展示"已关机"文案,室内温度和室内湿度均显示 "--"

### Requirement: Cat1 水模块状态组件

系统应提供独立的 Cat1 水模块状态展示组件,按照特定的优先级和规则展示状态信息。

#### Scenario: Cat1 水模块一级状态展示

- **WHEN** Cat1 水模块设备状态发生变化
- **THEN** 状态组件按优先级展示一级状态:已离线 > 高温除菌运行中 > XX模式运行中 > 已关机

#### Scenario: Cat1 水模块二级状态展示

- **WHEN** Cat1 水模块设备存在二级状态(辅热、水泵、除霜)
- **THEN** 状态组件最多同时展示2个二级状态,按优先级排序:辅热 > 水泵 > 除霜

#### Scenario: Cat1 水模块三级状态展示

- **WHEN** Cat1 水模块设备支持出水温度或回水温度
- **THEN** 状态组件展示"出水温度:XX℃"和"回水温度:XX℃",不支持则不展示,支持但未获取到数据显示 "--"

#### Scenario: Cat1 水模块关机状态特殊处理

- **WHEN** Cat1 水模块设备关机
- **THEN** 水泵、除霜状态不展示,出水温度、回水温度显示 "--"

### Requirement: 设置页面控制器设置显示逻辑优化

系统应使用常量文件中的 isHide 字段控制控制器设置的显示,而不是在组件中硬编码判断逻辑。

#### Scenario: 控制器设置显示判断

- **WHEN** 设置页面加载控制器设置项
- **THEN** 系统根据 `settingConstant.js` 中的 `isHide` 字段判断是否显示控制器设置

#### Scenario: 控制器设置显示逻辑统一管理

- **WHEN** 需要修改控制器设置的显示逻辑
- **THEN** 开发者只需修改 `settingConstant.js` 中的配置,无需修改组件代码
