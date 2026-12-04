# Tasks

## 1. 常量和工具函数准备

- [x] 1.1 在 `src/constants/commonConstants.js` 中新增 Cat1 设备类型常量(包括 categoryCode 和 productCode),并验证常量定义正确且无语法错误
- [x] 1.2 在 `src/constants/functionCode.js` 中新增风吹人、风避人功能码常量(FUNCTION_CODE.WINDBLOWHUM、WINDSHELTERHUM),并验证常量定义正确且无语法错误
- [x] 1.3 在 `src/constants/functionCode.js` 中新增风吹人、风避人状态码常量(STATE_CODE.WINDBLOWHUM、WINDSHELTERHUM),并验证常量定义正确且无语法错误
- [x] 1.4 在 `src/constants/humanPresence.js` 中新增风吹人、风避人的日志 key(包括 LOG_KEY_OPEN 和 LOG_KEY_CLOSE),并验证映射关系正确

## 2. 空气质量组件拆分与实现

- [x] 2.1 创建 `src/components/deviceStatus/AirBoxAirQuality.vue` 组件,实现空气盒子的空气质量展示(固定5项指标、有效值判断、离线状态、点击进入详情),并验证在空气盒子设备上空气质量展示正确
- [x] 2.2 创建 `src/components/deviceStatus/OtherDeviceAirQuality.vue` 组件,实现其他设备的空气质量展示(动态展示有效数据、最多5项、不支持点击),并验证在线控器设备上空气质量展示正确
- [x] 2.3 测试空气盒子的空气质量功能,包括指标展示、颜色显示、离线状态、点击跳转,并验证所有功能正常
- [x] 2.4 测试其他设备的空气质量功能,包括指标过滤、颜色显示,并验证所有功能正常

## 3. 状态组件拆分与实现

- [x] 3.1 创建 `src/components/deviceStatus/AirBoxStatus.vue` 组件,引用 `AirBoxAirQuality.vue`,实现空气盒子的状态展示(清洁指数、空气质量等级),并验证在空气盒子设备上状态展示正确
- [x] 3.2 创建 `src/components/deviceStatus/Cat1WaterStatus.vue` 组件,实现 Cat1 水模块的状态展示(一级状态优先级、二级状态最多2个、三级状态展示),并验证在 Cat1 水模块设备上状态展示正确
- [x] 3.3 在 `DeviceStatus.vue` 中实现 Cat1 多联机关机时室内温度和湿度显示 "--" 的特殊逻辑,并验证在 Cat1 多联机设备上状态展示正确
- [x] 3.4 在 `Cat1WaterStatus.vue` 中实现 Cat1 水模块的状态展示逻辑,包括一级状态优先级、二级状态最多2个、三级状态展示、关机状态特殊处理,并验证在 Cat1 水模块设备上状态展示符合需求
- [x] 3.5 重构 `src/components/deviceStatus/DeviceStatus.vue` 为根据设备类型动态加载子组件(空气盒子加载 AirBoxStatus,Cat1 水模块加载 Cat1WaterStatus,其他设备保持原有逻辑),并验证现有设备(空气盒子、线控器)的功能不受影响

## 4. 人感功能扩展

- [x] 4.1 在 `src/components/humanPresence/HumanPresence.vue` 中新增风吹人功能的判断和展示逻辑,并验证风吹人功能在支持的设备上正确展示和控制
- [x] 4.2 在 `src/components/humanPresence/HumanPresence.vue` 中新增风避人功能的判断和展示逻辑,并验证风避人功能在支持的设备上正确展示和控制
- [x] 4.3 实现风吹人和风避人的互斥关系处理,并验证开启一个功能时另一个功能自动关闭

## 5. 设置页面优化

- [x] 5.1 在 `src/constants/settingConstant.js` 中完善控制器设置的 isHide 配置,并验证配置项正确
- [x] 5.2 修改 `src/pages/setting/SettingUp.vue` 使用 isHide 字段控制控制器设置的显示,并验证设置页面的显示逻辑正确

## 6. 集成测试与验收

- [x] 6.1 测试现有设备(空气盒子、WiFi 线控器、彩屏线控器)的状态展示和空气质量展示功能不受影响,并验证所有状态信息正确展示
- [x] 6.2 测试 Cat1 多联机设备的状态展示功能,包括开关机状态、室内温度湿度显示,并验证符合需求文档
- [x] 6.3 测试 Cat1 水模块设备的状态展示功能,包括一级状态优先级、二级状态展示、三级状态展示、关机状态特殊处理,并验证符合需求文档
- [x] 6.4 测试人感功能的新增功能(风吹人、风避人),并验证在支持的设备上功能正常且互斥关系正确
- [x] 6.5 测试设置页面的控制器设置显示逻辑,并验证在不同设备类型下显示正确
