# Spec Delta

## Purpose

支持 Cat1 接入的多联机、水模块、水温控制器三种设备类型,提供设备识别、状态展示和功能控制能力。

## ADDED Requirements

### Requirement: Cat1 多联机设备识别与状态展示

系统应能识别 Cat1 接入的多联机设备(hitachi_cat1_ac_yorkCat1),并根据设备状态展示对应的UI界面。

#### Scenario: Cat1 多联机设备识别

- **WHEN** 设备 categoryCode 为 `connector.device.type.aircondition.central` 且 productCode 为 `hitachi_cat1_ac_yorkCat1`
- **THEN** 系统识别该设备为 Cat1 多联机设备,使用其他设备状态组件展示

#### Scenario: Cat1 多联机关机状态展示

- **WHEN** Cat1 多联机设备处于关机状态
- **THEN** 状态区域显示"已关机",室内温度和室内湿度均显示 "--"

#### Scenario: Cat1 多联机开机状态展示

- **WHEN** Cat1 多联机设备处于开机状态
- **THEN** 状态区域显示当前运行模式、室内温度、室内湿度等状态信息

### Requirement: Cat1 水模块设备识别与状态展示

系统应能识别 Cat1 接入的水模块设备(hitachi_cat1_water_york),并根据设备状态展示对应的UI界面。

#### Scenario: Cat1 水模块设备识别

- **WHEN** 设备 categoryCode 为 `connector.device.type.waterheatcenter` 且 productCode 为 `hitachi_cat1_water_york`
- **THEN** 系统识别该设备为 Cat1 水模块设备,使用其他设备状态组件展示

#### Scenario: Cat1 水模块一级状态展示优先级

- **WHEN** Cat1 水模块设备状态发生变化
- **THEN** 系统按优先级展示一级状态:已离线(onlineStatus=0) > 高温除菌运行中(hotSterilizeSwitch=1) > XX模式运行中(workMode枚举文案) > 已关机(powerStatus=0)

#### Scenario: Cat1 水模块二级状态展示

- **WHEN** Cat1 水模块设备存在二级状态
- **THEN** 系统最多同时展示2个二级状态,优先级为:辅热(auxiliayHeatDisplay=1) > 水泵(运行中) > 除霜(defrostState=1)

#### Scenario: Cat1 水模块关机状态二级状态展示

- **WHEN** Cat1 水模块设备处于关机状态
- **THEN** 水泵、除霜状态不展示,出水温度、回水温度显示 "--"

#### Scenario: Cat1 水模块三级状态展示

- **WHEN** Cat1 水模块设备支持出水温度或回水温度
- **THEN** 系统展示"出水温度:XX℃"和"回水温度:XX℃",不支持则不展示,支持但未获取到数据显示 "--"

### Requirement: Cat1 水温控制器设备识别

系统应能识别 Cat1 接入的水温控制器设备(waterModeTempControllerYork),并提供相应的控制功能。

#### Scenario: Cat1 水温控制器设备识别

- **WHEN** 设备 categoryCode 为 `connector.device.type.watersystem.central` 且 productCode 为 `waterModeTempControllerYork`
- **THEN** 系统识别该设备为 Cat1 水温控制器设备,使用其他设备状态组件展示

### Requirement: Cat1 设备常量定义

系统应在常量文件中定义 Cat1 设备的相关常量,便于统一管理和维护。

#### Scenario: Cat1 设备 categoryCode 常量定义

- **WHEN** 开发者需要判断 Cat1 设备类型
- **THEN** 系统提供 `CATEGORY_CODE.CAT1_AC_YORK`、`CATEGORY_CODE.CAT1_WATER_YORK`、`CATEGORY_CODE.CAT1_WATER_TEMP_CONTROLLER` 等常量

#### Scenario: Cat1 设备 productCode 常量定义

- **WHEN** 开发者需要区分具体的 Cat1 设备型号
- **THEN** 系统提供 `PRODUCTCODE.HITACHI_CAT1_AC_YORKCAT1`、`PRODUCTCODE.HITACHI_CAT1_WATER_YORK`、`PRODUCTCODE.WATER_MODE_TEMP_CONTROLLER_YORK` 等常量
