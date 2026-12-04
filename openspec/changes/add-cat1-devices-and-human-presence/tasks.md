# Tasks

## 1. 常量和工具函数准备

- [ ] 1.1 在 `src/constants/commonConstants.js` 中新增 Cat1 设备类型常量(包括 categoryCode 和 productCode),并验证常量定义正确且无语法错误
- [ ] 1.2 在 `src/constants/functionCode.js` 中新增人感功能常量(FUNCTION_CODE.SENSESWITCH、WINDBLOWHUM、WINDSHELTERHUM),并验证常量定义正确且无语法错误
- [ ] 1.3 在 `src/constants/functionCode.js` 中新增人感状态码常量(STATE_CODE.SENSESWITCH、WINDBLOWHUM、WINDSHELTERHUM),并验证常量定义正确且无语法错误
- [ ] 1.4 在 `src/constants/humanPresence.js` 中新增人感功能码映射和日志 key(包括 LOG_KEY_OPEN 和 LOG_KEY_CLOSE),并验证映射关系正确

## 2. 状态组件拆分与实现

- [ ] 2.1 创建 `src/components/deviceStatus/AirBoxStatus.vue` 组件,实现空气盒子的状态展示(清洁指数、空气质量),并验证在空气盒子设备上状态展示正确
- [ ] 2.2 创建 `src/components/deviceStatus/LineControllerStatus.vue` 组件,实现线控器的状态展示(运行模式、室内温度、设定温度),并验证在线控器设备上状态展示正确
- [ ] 2.3 创建 `src/components/deviceStatus/Cat1ACStatus.vue` 组件,实现 Cat1 多联机的状态展示,包括关机时室内温度和湿度显示 "--",并验证在 Cat1 多联机设备上状态展示正确
- [ ] 2.4 创建 `src/components/deviceStatus/Cat1WaterStatus.vue` 组件,实现 Cat1 水模块的状态展示,包括一级状态优先级、二级状态最多2个、三级状态展示、关机状态特殊处理,并验证在 Cat1 水模块设备上状态展示符合需求
- [ ] 2.5 重构 `src/components/deviceStatus/DeviceStatus.vue` 为根据设备类型动态加载子组件,并验证现有设备(空气盒子、线控器)的功能不受影响

## 3. 人感功能扩展

- [ ] 3.1 在 `src/components/humanPresence/HumanPresence.vue` 中新增智慧人感功能的判断和展示逻辑,并验证智慧人感功能在支持的设备上正确展示和控制
- [ ] 3.2 在 `src/components/humanPresence/HumanPresence.vue` 中新增风吹人功能的判断和展示逻辑,并验证风吹人功能在支持的设备上正确展示和控制
- [ ] 3.3 在 `src/components/humanPresence/HumanPresence.vue` 中新增风避人功能的判断和展示逻辑,并验证风避人功能在支持的设备上正确展示和控制
- [ ] 3.4 实现风吹人和风避人的互斥关系处理,并验证开启一个功能时另一个功能自动关闭

## 4. 设置页面优化

- [ ] 4.1 在 `src/constants/settingConstant.js` 中完善控制器设置的 isHide 配置,并验证配置项正确
- [ ] 4.2 修改 `src/pages/setting/SettingUp.vue` 使用 isHide 字段控制控制器设置的显示,并验证设置页面的显示逻辑正确

## 5. 集成测试与验收

- [ ] 5.1 测试现有设备(空气盒子、WiFi 线控器、彩屏线控器)的状态展示功能不受影响,并验证所有状态信息正确展示
- [ ] 5.2 测试 Cat1 多联机设备的状态展示功能,包括开关机状态、室内温度湿度显示,并验证符合需求文档
- [ ] 5.3 测试 Cat1 水模块设备的状态展示功能,包括一级状态优先级、二级状态展示、三级状态展示、关机状态特殊处理,并验证符合需求文档
- [ ] 5.4 测试人感功能的新增功能(智慧人感、风吹人、风避人),并验证在支持的设备上功能正常且互斥关系正确
- [ ] 5.5 测试设置页面的控制器设置显示逻辑,并验证在不同设备类型下显示正确
