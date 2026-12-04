# Tasks

## 1. 设备识别与资源映射

- [x] 1.1 在 `src/constants/functionCode.js` 中核对并补充 `fully_heated_8d_york`、`Default_york` 精确产品码常量，验证常量值与已确认入参完全一致
- [x] 1.2 核对 `src/constants/commonConstants.js` 的新风机场景映射，确保 0x8D 能取得 `FreshAirMainPageTopPic`，并通过现有资源请求入参验证映射结果
- [x] 1.3 核对 i-YES 新风是否与 0x8D 共用场景资源；若共用则保留品类映射，若不共用则按产品扩展，并验证两个产品各自返回正确场景码
- [x] 1.4 检查故障、设置及其他设备白名单是否已覆盖 `freshairsystem.central`，仅补充缺失项，并验证原有设备白名单结果不变

## 2. Cat.1 氟盘管水箱实际温度

- [x] 2.1 将生活热水温度只读 functionCode 核对为 `DomesticHotWaterTemperatureControl.readOnly`，修正现有 `.Readonly` 大小写，并验证可写与只读功能均能被功能视图识别
- [x] 2.2 接入可写功能的 `water_tank_temp_avalable` 和只读功能的 `set_temp_fixed` 能力属性，验证属性为 1时才具备水箱温度展示能力
- [x] 2.3 将水箱实际温度展示值改为设备状态中的 `domesticTankWaterTemp`，验证不再使用 `domesticHotWaterSetTemperature` 作为实际水温
- [x] 2.4 实现生活热水模式、开关机及接入类型对应的水箱温度显示条件，验证非生活热水模式与不支持能力时不展示
- [x] 2.5 增加 `-50～99℃` 有效范围校验，验证有效值按 `水箱温度:XX℃` 显示，缺失、非数值和越界值显示 `水箱温度:--`
- [x] 2.6 验证生活热水设定温度、相对温度和下发指令保持原有行为，不受实际水温展示改造影响

## 3. 昨日手动实现项核对与补齐

- [x] 3.1 核对模式冲突 functionCode/stateCode 常量及 `DeviceStatus.vue` 接入逻辑，保留已有实现并验证模式冲突在二级状态中优先显示
- [x] 3.2 核对 `ClearStatus` 功能码和状态码，若已有则不重复声明，并验证状态值 0、1、2、3分别对应无文案、运行中、冷却中、结束无文案
- [x] 3.3 核对 `HotSterilizeStatus` 功能码和状态码，若已有则不重复声明，并验证状态值 0、1、2、3分别对应无文案、运行中、冷却中、结束无文案
- [x] 3.4 核对寒冷地相关常量是否已存在；在协议未确认 0x8D 状态位前不新增推测映射，并验证现有设备行为不变
- [x] 3.5 核对模式值 12、20、21、22和现有 `setTemperatureSupported` 逻辑，验证 21/22允许调温且 12/20禁止调温，不重复增加品类分支
- [x] 3.6 核对 `FiveDimensionalColumn.vue` 与 `TemperatureSlider.vue` 的 `checkModeTemp()` 调用，验证 12/20操作时 Toast 包含正确模式名称
- [x] 3.7 核对现有二级状态列表顺序和最多展示两项的行为，验证 2612 修改不会改变多联机既有优先级

## 4. 新风滤网产品分流

- [x] 4.1 在滤网顶部提醒和详情页统一读取 `categoryCode + productCode`，验证 `fully_heated_8d_york` 与 `Default_york` 进入不同滤网配置
- [x] 4.2 为 `fully_heated_8d_york` 定义五滤网状态源：`VentilationFilterStatus`、`EfficientVentilationFilterStatus`、`RETURN_AIR`、`COREBODYSTATUS`、`WETFILMSTATUS`，验证不使用通用 `FilterStatus` 代替新风侧初效滤网
- [x] 4.3 修改 `NotifyPage.vue`，仅收集当前产品支持的异常滤网状态，并验证其他产品或未支持状态不会进入提醒文案
- [x] 4.4 将顶部滤网动作去重后按“待更换 > 待清洁”显式排序，验证单一和组合状态分别显示正确文案
- [x] 4.5 修正 `Default_york` 单滤网提醒，验证 `filterStatus=1` 显示“滤网待清洁”、`filterStatus=2` 显示“滤网待更换”、`filterStatus=0` 不提醒
- [x] 4.6 修改 `NewFilterDetailPage.vue` 的 0x8D 列表，使用五种指定状态源并保留功能视图支持的正常滤网，验证支持项数量和名称正确
- [x] 4.7 保留 `Default_york` 的 Cat.1 单滤网详情逻辑，验证页面只展示 `FilterStatus/filterStatus` 且不混入 0x8D 滤网
- [x] 4.8 核对 `src/pages/filter/costants.js` 中各滤网状态和提示文案，修正回风侧等已有状态语义冲突，并按当前已确认的 0/1/2枚举验证展示
- [x] 4.9 保留点击 X 后当前智控页实例内不再提醒、重新进入后恢复判断的行为，并验证关闭滤网提醒不改变既有离线、故障和定时提醒逻辑
- [x] 4.10 保留 `FilterResetSwitch/filterResetSwitch` 复位能力，复位成功后只更新当前产品实际支持的滤网状态，并验证最终状态可被设备后续上报覆盖
- [x] 4.11 将滤网复位成功提示统一为“空调滤网状态已复位”，验证 0x8D 五滤网和 `Default_york` 单滤网均使用该文案
- [x] 4.12 确保待维护协议未确认时不把状态值 3映射为“待维护”，验证未知值不会生成待维护提醒或复位项

## 5. 无需改造设备回归

- [x] 5.1 使用现有数据或 mock 验证 i-YES 与 NB/NB（4G）多联机的拟物图、模式、状态、风速和风向保持原有行为
- [x] 5.2 使用现有数据或 mock 验证 i-YES 与 NB/NB（4G）0x1E 水模块的模式、状态区和附加功能保持原有行为
- [x] 5.3 使用现有数据或 mock 验证 NB/NB（4G）0x4E 水温控制器的设定温度、辅热和附加功能保持原有行为
- [x] 5.4 验证 i-YES 新风不展示温湿度及 0x8D 专属能力，0x8D 模式温控和五滤网逻辑不影响 `Default_york`

## 6. 集成检查

- [x] 6.1 运行项目现有的静态检查或构建命令，验证本次修改没有语法、类型或构建错误
- [x] 6.2 检查本次 diff 中是否存在冲突标记、调试代码或无关改动，验证修改范围仅覆盖本变更
- [x] 6.3 按 `specs/frontend-mapping/spec.md` 逐项核对可执行场景，并确认所有已完成任务均有对应代码或可复现的验证结果

## Workflow follow-up

- 待协议补充新风温度、风速运行状态、寒冷地及其他专属 functionCode/stateCode 后，先更新 proposal、spec、design 和 tasks，再实施对应逻辑。
- 待协议确认 0x8D 是否支持“待维护”以及五种滤网完整状态枚举后，再决定是否增加值 3或独立状态位。
- 全部任务完成并通过评审后归档该变更。
