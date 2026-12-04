# Spec Delta

## Purpose

定义约克 2612 各接入设备在智控页中的设备识别、拟物图、模式温控、水箱实际温度、状态显示和滤网分流行为，确保同品类不同产品使用各自能力且不影响已有设备。

## ADDED Requirements

### Requirement: 设备能力隔离

系统 SHALL 使用设备品类、产品和功能视图能力确定前端行为，`fully_heated_8d_york` 与 `Default_york` 不得因共用品类码而使用对方的专属逻辑。

#### Scenario: 0x8D 使用专属逻辑
- **WHEN** categoryCode 为 `connector.device.type.freshairsystem.central` 且 productCode 为 `fully_heated_8d_york`
- **THEN** 系统使用 Cat.1 多联全热 0x8D 的专属状态和五滤网逻辑

#### Scenario: i-YES 新风使用单滤网逻辑
- **WHEN** categoryCode 为 `connector.device.type.freshairsystem.central` 且 productCode 为 `Default_york`
- **THEN** 系统使用 i-YES 新风的单滤网逻辑，且不展示 0x8D 专属能力

#### Scenario: 未知产品不进入专属分支
- **WHEN** categoryCode 为新风机且 productCode 不是已识别产品
- **THEN** 系统不得推测设备能力或进入 0x8D、i-YES 新风专属分支

### Requirement: 拟物图场景码映射

系统 SHALL 为 Cat.1 多联全热 0x8D 和 i-YES 新风返回功能设计指定的拟物图场景码。

#### Scenario: 多联全热设备显示拟物图
- **WHEN** categoryCode 为 `connector.device.type.freshairsystem.central` 且 productCode 为 `fully_heated_8d_york`
- **THEN** 系统返回 `FreshAirMainPageTopPic` 并加载对应拟物图资源

#### Scenario: i-YES 新风设备显示拟物图
- **WHEN** categoryCode 为 `connector.device.type.freshairsystem.central` 且 productCode 为 `Default_york`
- **THEN** 系统返回 i-YES 新风对应的拟物图场景码

### Requirement: 模式温度控制

系统 SHALL 复用现有模式温度控制行为，只允许凉爽新风和温暖新风调节温度，并对不支持调温的模式显示当前模式名称。

#### Scenario: 凉爽新风模式允许调温
- **WHEN** 当前模式为凉爽新风（21）且功能视图支持温度控制
- **THEN** 系统允许用户操作温度卡片、加减按钮和滑块

#### Scenario: 温暖新风模式允许调温
- **WHEN** 当前模式为温暖新风（22）且功能视图支持温度控制
- **THEN** 系统允许用户操作温度卡片、加减按钮和滑块

#### Scenario: 节能新风模式禁止调温
- **WHEN** 当前模式为节能新风（12）且用户操作温度控制
- **THEN** 系统阻止操作并提示「节能新风模式不支持设定温度」

#### Scenario: 智慧调湿模式禁止调温
- **WHEN** 当前模式为智慧调湿（20）且用户操作温度控制
- **THEN** 系统阻止操作并提示「智慧调湿模式不支持设定温度」

#### Scenario: i-YES 新风隐藏温湿度
- **WHEN** `Default_york` 的功能视图不支持温度和湿度控制
- **THEN** 系统不展示温度和湿度控制入口

### Requirement: Cat.1 氟盘管水箱实际温度

系统 SHALL 根据生活热水温控功能中的展示能力属性决定是否显示水箱温度，并使用 `domesticTankWaterTemp` 作为实际温度值。

#### Scenario: 可写温控功能支持水箱温度
- **WHEN** `DomesticHotWaterTemperatureControl` 的 `water_tank_temp_avalable` 为 1，设备开机且当前为生活热水模式
- **THEN** 系统显示 `domesticTankWaterTemp` 对应的水箱实际温度

#### Scenario: 只读温控功能支持水箱温度
- **WHEN** `DomesticHotWaterTemperatureControl.readOnly` 的 `set_temp_fixed` 为 1，设备开机且当前为生活热水模式
- **THEN** 系统显示 `domesticTankWaterTemp` 对应的水箱实际温度

#### Scenario: 水箱实际温度有效
- **WHEN** 水箱温度值为 `-50～99℃` 范围内的数值
- **THEN** 系统按 `水箱温度:30℃` 格式显示实际值

#### Scenario: 水箱实际温度无效
- **WHEN** 水箱温度缺失、不是数值或超出 `-50～99℃`
- **THEN** 系统显示 `水箱温度:--`

#### Scenario: 不满足展示条件
- **WHEN** 展示能力属性不为 1，或者当前不是生活热水模式
- **THEN** 系统不展示水箱温度

#### Scenario: 生活热水设定温度不作为实际水温
- **WHEN** 系统展示水箱实际温度
- **THEN** 系统不得使用 `domesticHotWaterSetTemperature` 作为展示值

### Requirement: 0x8D 五滤网详情

系统 SHALL 为 `fully_heated_8d_york` 使用新风侧初效、新风侧高效、回风侧初效、芯体和湿膜五种滤网状态源，并展示全部受支持滤网。

#### Scenario: 五滤网状态源
- **WHEN** 用户进入 `fully_heated_8d_york` 的滤网详情页
- **THEN** 系统从 `VentilationFilterStatus`、`EfficientVentilationFilterStatus`、`RETURN_AIR`、`COREBODYSTATUS` 和 `WETFILMSTATUS` 组装滤网列表

#### Scenario: 不使用通用滤网代替新风侧初效滤网
- **WHEN** 系统组装 `fully_heated_8d_york` 的滤网列表
- **THEN** 系统使用 `VentilationFilterStatus` 作为新风侧初效滤网，不得使用通用 `FilterStatus` 代替

#### Scenario: 展示正常滤网
- **WHEN** 五种滤网中存在功能视图支持且状态正常的滤网
- **THEN** 详情页仍展示该滤网及其正常状态

#### Scenario: 不支持的滤网不展示
- **WHEN** 某种滤网未被功能视图支持
- **THEN** 详情页不展示该滤网

### Requirement: 滤网顶部提醒

系统 SHALL 仅收集当前产品支持的异常滤网状态，并按待更换优先于待清洁的顺序生成去重后的提醒文案。

#### Scenario: 只有待清洁状态
- **WHEN** 当前产品只有需清洁的异常滤网
- **THEN** 系统显示「滤网待清洁」

#### Scenario: 只有待更换状态
- **WHEN** 当前产品只有需更换的异常滤网
- **THEN** 系统显示「滤网待更换」

#### Scenario: 同时存在待更换和待清洁
- **WHEN** 当前产品同时存在需更换和需清洁的异常滤网
- **THEN** 系统显示「滤网待更换、待清洁」

#### Scenario: Default_york 单滤网状态
- **WHEN** productCode 为 `Default_york` 且 `filterStatus` 为 1、2或 0
- **THEN** 系统分别显示「滤网待清洁」、「滤网待更换」或不显示滤网提醒

#### Scenario: 关闭本次滤网提醒
- **WHEN** 用户点击滤网提醒的关闭按钮
- **THEN** 当前智控页实例内不再显示滤网提醒，退出并重新进入智控页后恢复判断

### Requirement: 滤网复位

系统 SHALL 使用滤网复位能力处理当前产品的异常滤网，并在成功后显示需求指定的提示。

#### Scenario: 复位成功
- **WHEN** 用户执行一键复位且设备返回执行成功
- **THEN** 系统显示「空调滤网状态已复位」，并等待设备后续上报最终状态

#### Scenario: 无复位能力
- **WHEN** 功能视图不支持滤网复位
- **THEN** 系统不得下发复位指令

### Requirement: 待维护协议边界

系统 SHALL 在待维护协议未确认前不把状态值 3解释为待维护，也不得新增推测性的待维护 functionCode/stateCode。

#### Scenario: 收到未定义的滤网状态值 3
- **WHEN** 某滤网状态上报值 3且该状态位协议未定义值 3语义
- **THEN** 系统不得显示「待维护」文案

#### Scenario: 协议后续补充
- **WHEN** 协议明确待维护来自指定状态值或独立状态位
- **THEN** 应先更新 OpenSpec 规划制品，再实施对应产品范围内的待维护逻辑

### Requirement: 已有状态逻辑核查

系统 SHALL 保留模式冲突、自清洁和高温除菌的现有正确行为，并补齐核查中发现的缺口。

#### Scenario: 模式冲突优先显示
- **WHEN** 设备上报模式冲突并同时存在其他二级状态
- **THEN** 系统优先显示「模式冲突」

#### Scenario: 自清洁结束
- **WHEN** 自清洁状态值为 3
- **THEN** 系统不显示自清洁运行或冷却文案

#### Scenario: 高温除菌结束
- **WHEN** 高温除菌状态值为 3
- **THEN** 系统不显示高温除菌运行或冷却文案

### Requirement: 既有设备回归

系统 SHALL 保持不需要改造的多联机、水模块和水温控制器现有行为不变。

#### Scenario: 多联机回归
- **WHEN** i-YES 或 NB/NB（4G）多联机进入智控页
- **THEN** 原有拟物图、模式、状态、风速、风向和功能视图判断保持不变

#### Scenario: 水模块回归
- **WHEN** i-YES 或 NB/NB（4G）0x1E 水模块进入智控页
- **THEN** 原有模式、状态和附加功能展示保持不变

#### Scenario: 水温控制器回归
- **WHEN** NB/NB（4G）0x4E 水温控制器进入智控页
- **THEN** 原有设定温度、辅热和附加功能行为保持不变
