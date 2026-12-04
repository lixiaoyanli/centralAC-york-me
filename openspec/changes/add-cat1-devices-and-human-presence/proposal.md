# Proposal

## Why

当前项目需要扩展设备支持范围,新增三种 Cat1 接入设备类型(多联机、水模块、水温控制器),并完善人感功能的支持。同时需要优化状态区域组件的代码结构,将不同设备类型的状态展示逻辑拆分为独立组件,提升代码可维护性和扩展性。此外,设置页面需要优化控制器设置的显示逻辑。

## What Changes

### 新增设备类型支持

- 新增 Cat1 接入多联机设备类型 `hitachi_cat1_ac_yorkCat1` (categoryCode: `connector.device.type.aircondition.central`)
- 新增 Cat1 水模块设备类型 `hitachi_cat1_water_york` (categoryCode: `connector.device.type.waterheatcenter`)
- 新增 Cat1 水温控制器设备类型 `waterModeTempControllerYork` (categoryCode: `connector.device.type.watersystem.central`)

### 人感功能扩展

- 新增智慧人感功能 `connector.device.function.SenseSwitch`
- 新增风吹人功能 `connector.device.function.WindBlowHum`
- 新增风避人功能 `connector.device.function.WindShelterHum`
- 人感相关组件 `src/components/humanPresence` 需要增加新功能的判断逻辑

### 状态区域组件重构

- 将 `src/components/deviceStatus/DeviceStatus.vue` 拆分为四个独立组件:
  - `AirBoxStatus.vue` - 空气盒子状态区
  - `LineControllerStatus.vue` - 线控器状态区(WiFi线控器、彩屏线控器)
  - `Cat1ACStatus.vue` - Cat1多联机状态区
  - `Cat1WaterStatus.vue` - Cat1水模块状态区
- Cat1多联机状态区特殊逻辑:关机时室内温度、室内湿度均显示 `--`
- Cat1水模块状态区特殊逻辑:
  - 状态展示优先级:已离线 > 高温除菌运行中 > XX模式运行中 > 已关机
  - 二级状态最多同时展示2个,优先级:辅热 > 水泵 > 除霜
  - 关机状态:水泵、除霜状态不展示,出水温度、回水温度展示 `--`

### 设置页面优化

- `src/pages/setting/SettingUp.vue` 控制器设置使用 `src/constants/settingConstant.js` 中的 `isHide` 字段判断显示逻辑

## Capabilities

### New Capabilities

- `cat1-device-support`: Cat1设备类型支持(多联机、水模块、水温控制器),包括设备识别、状态展示、功能控制
- `human-presence-extension`: 人感功能扩展,支持智慧人感、风吹人、风避人三种新功能

### Modified Capabilities

- `device-status-display`: 设备状态展示逻辑重构,按设备类型拆分为独立组件,优化代码可维护性

## Impact

### 代码层面影响

- **新增文件**:
  - `src/components/deviceStatus/AirBoxStatus.vue`
  - `src/components/deviceStatus/LineControllerStatus.vue`
  - `src/components/deviceStatus/Cat1ACStatus.vue`
  - `src/components/deviceStatus/Cat1WaterStatus.vue`

- **修改文件**:
  - `src/constants/commonConstants.js` - 新增 Cat1 设备类型常量
  - `src/constants/functionCode.js` - 新增人感功能常量
  - `src/constants/humanPresence.js` - 新增人感功能码映射
  - `src/components/deviceStatus/DeviceStatus.vue` - 重构为根据设备类型动态加载子组件
  - `src/components/humanPresence/HumanPresence.vue` - 支持新人感功能判断
  - `src/pages/setting/SettingUp.vue` - 优化控制器设置显示逻辑

### 功能影响

- 现有设备功能不受影响,保持向后兼容
- 新设备类型将获得完整的状态展示和控制能力
- 人感功能将支持更多智能控制场景
- 设置页面显示逻辑更加规范和可配置
