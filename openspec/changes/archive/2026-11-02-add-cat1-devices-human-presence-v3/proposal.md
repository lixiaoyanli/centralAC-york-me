# Proposal

## Why

当前项目需要扩展设备支持范围,新增三种 Cat1 接入设备类型(多联机、水模块、水温控制器),并完善人感功能的支持。同时需要优化状态区域组件和空气质量组件的代码结构,将空气盒子和其他设备的展示逻辑拆分为独立组件,提升代码可维护性。此外,设置页面需要优化控制器设置的显示逻辑。

## What Changes

### 新增设备类型支持

- 新增 Cat1 接入多联机设备类型 `hitachi_cat1_ac_yorkCat1` (categoryCode: `connector.device.type.aircondition.central`)
- 新增 Cat1 水模块设备类型 `hitachi_cat1_water_york` (categoryCode: `connector.device.type.waterheatcenter`)
- 新增 Cat1 水温控制器设备类型 `waterModeTempControllerYork` (categoryCode: `connector.device.type.watersystem.central`)

### 人感功能扩展

- 复用已有智慧人感功能常量 `FUNCTION_CODE.SENSESWITCH`
- 新增风吹人功能 `connector.device.function.WindBlowHum`
- 新增风避人功能 `connector.device.function.WindShelterHum`
- 人感相关组件 `src/components/humanPresence` 需要增加新功能的判断逻辑

### 状态区域组件重构

- 将 `src/components/deviceStatus/DeviceStatus.vue` 拆分为两个独立组件:
  - `AirBoxStatus.vue` - 空气盒子状态区
  - `OtherDeviceStatus.vue` - 其他设备状态区(WiFi线控器、彩屏线控器、Cat1多联机、Cat1水模块等)
- Cat1多联机状态区特殊逻辑:关机时室内温度、室内湿度均显示 `--`
- Cat1水模块状态区特殊逻辑:
  - 状态展示优先级:已离线 > 高温除菌运行中 > XX模式运行中 > 已关机
  - 二级状态最多同时展示2个,优先级:辅热 > 水泵 > 除霜
  - 关机状态:水泵、除霜状态不展示,出水温度、回水温度展示 `--`

### 空气质量组件重构

- 将 `src/components/deviceStatus/AirQuality.vue` 拆分为两个独立组件:
  - `AirBoxAirQuality.vue` - 空气盒子空气质量组件(固定展示5项指标,支持离线状态,支持点击进入详情页)
  - `OtherDeviceAirQuality.vue` - 其他设备空气质量组件(动态展示有效数据,最多5项,不支持点击)
- 更新 `DeviceStatus.vue` 中对 AirQuality 组件的引用,不影响现有功能

### 设置页面优化

- `src/pages/setting/SettingUp.vue` 控制器设置使用 `src/constants/settingConstant.js` 中的 `isHide` 字段判断显示逻辑

## Capabilities

### New Capabilities

- `cat1-device-support`: Cat1设备类型支持(多联机、水模块、水温控制器),包括设备识别、状态展示、功能控制
- `human-presence-extension`: 人感功能扩展,支持风吹人、风避人两种新功能

### Modified Capabilities

- `device-status-display`: 设备状态展示逻辑重构,按设备类型拆分为空气盒子和非空气盒子两个组件,优化代码可维护性
- `air-quality-display`: 空气质量展示逻辑重构,按设备类型拆分为空气盒子和非空气盒子两个组件,优化代码可维护性

## Impact

### 代码层面影响

- **新增文件**:
  - `src/components/deviceStatus/AirBoxStatus.vue`
  - `src/components/deviceStatus/OtherDeviceStatus.vue`
  - `src/components/deviceStatus/AirBoxAirQuality.vue`
  - `src/components/deviceStatus/OtherDeviceAirQuality.vue`

- **修改文件**:
  - `src/constants/commonConstants.js` - 新增 Cat1 设备类型常量
  - `src/constants/functionCode.js` - 新增风吹人、风避人功能常量(智慧人感复用已有常量)
  - `src/constants/humanPresence.js` - 新增风吹人、风避人功能码映射和日志 key
  - `src/components/deviceStatus/DeviceStatus.vue` - 重构为根据设备类型动态加载子组件,更新 AirQuality 组件引用
  - `src/components/humanPresence/HumanPresence.vue` - 支持新人感功能判断
  - `src/pages/setting/SettingUp.vue` - 优化控制器设置显示逻辑

- **保留文件**(不删除,仅不再使用):
  - `src/components/deviceStatus/AirQuality.vue` - 原空气质量组件,拆分后保留作为参考

### 功能影响

- 现有设备功能不受影响,保持向后兼容
- 新设备类型将获得完整的状态展示和控制能力
- 人感功能将支持更多智能控制场景
- 空气质量展示功能保持不变,仅重构代码结构
- 设置页面显示逻辑更加规范和可配置
