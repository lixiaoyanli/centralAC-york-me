# Design

## Context

约克 2612 同时接入多联机、水模块、水温控制器、Cat.1 氟盘管水箱、Cat.1 多联全热 0x8D 和 i-YES 新风。不同设备存在相同 `categoryCode`、不同 `productCode` 的情况，不能仅按品类统一增加判断。

当前前端已有以下基础能力：

- `src/hooks/useWorkModeOperate/index.js` 已通过 `checkModeTemp()` 判断模式是否允许调温。节能新风（12）和智慧调湿（20）不允许调温，凉爽新风（21）和温暖新风（22）已允许调温。
- `src/components/deviceStatus/DeviceStatus.vue` 已有水模块三级状态和水箱温度展示框架，但当前水箱温度读取的是生活热水设定温度 `domesticHotWaterSetTemperature`，不是水箱实际温度 `domesticTankWaterTemp`。
- 水箱实际温度是否展示，应读取生活热水温控功能中的能力属性：可写功能使用 `water_tank_temp_avalable`，只读功能使用 `set_temp_fixed`。现有代码尚未接入这两个能力属性。
- 只读 functionCode 的协议值为 `connector.device.function.DomesticHotWaterTemperatureControl.readOnly`；现有常量使用 `.Readonly`，实施时需要按协议修正大小写。
- 模式冲突、自清洁状态、高温除菌状态已有常量及基础展示逻辑，应优先复用并验证。
- 新风机部分 functionCode、stateCode 和产品码尚未由协议完整确认，当前不能根据相似字段推断或写死。

本设计只描述前端差异和实现边界。需求范围见 `proposal.md`，验收行为见 `specs/frontend-mapping/spec.md`。

## Goals / Non-Goals

**Goals:**

- 按设备明确“需要更改”和“无需更改”的前端范围。
- 修正 Cat.1 氟盘管水箱的实际水箱温度读取、显示条件和异常值处理。
- 复用现有模式温度控制判断，不重复开发已经具备的逻辑。
- 避免 Cat.1 多联全热 0x8D 与 i-YES 新风因共用品类码而相互影响。
- 将尚未确认的新风机 functionCode、stateCode 明确标记为待协议补充。

**Non-Goals:**

- 本次不猜测、不新增尚未确认的新风机 functionCode 和 stateCode。
- 不修改云端功能视图、互斥关系和设备端联动逻辑。
- 不为明确标记“无需更改”的设备增加设备专属分支。
- 不重构现有智控页组件或状态展示框架。

## Decisions

### 1. 设备识别与能力判断

设备差异判断遵循以下顺序：

1. 使用 `categoryCode` 确定设备大类。
2. 同一品类存在多个设备时，使用 `productCode` 区分具体产品。
3. 功能是否展示和是否可操作，最终以功能视图下发的能力为准。
4. 对尚未确认的 `productCode`、functionCode 和 stateCode 不设置推测性兜底。

采用该顺序可以避免 `connector.device.type.freshairsystem.central` 下的 Cat.1 多联全热 0x8D 和 i-YES 新风共用错误逻辑。

### 2. 分设备改动矩阵

| 设备 | categoryCode | productCode | 前端结论 | 处理方式 |
| --- | --- | --- | --- | --- |
| i-YES 多联机 | `connector.device.type.aircondition.central` | `Default_york` | 无需更改 | 沿用现有多联机逻辑和功能视图，仅回归验证 |
| NB/NB（4G）多联机 | `connector.device.type.aircondition.central` | `Default_york` | 无需更改 | 沿用现有多联机逻辑和功能视图，仅回归验证 |
| i-YES 水模块 0x1E | `connector.device.type.waterheatcenter` | `water_1e_york` | 无需更改 | 沿用现有水模块逻辑和功能视图，仅回归验证 |
| NB/NB（4G）水模块 0x1E | `connector.device.type.waterheatcenter` | `water_1e_york` | 无需更改 | 与 i-YES 水模块保持一致，仅回归验证 |
| NB/NB（4G）水温控制器 0x4E | `connector.device.type.watersystem.central` | `water_4e_york` | 无需更改 | 沿用现有水温控制器和附加功能逻辑，仅回归验证 |
| Cat.1 氟盘管水箱 | 待现有设备信息确认 | 待现有设备信息确认 | 需要更改 | 按生活热水温控能力属性判断展示，读取 `domesticTankWaterTemp` 实际水温，补充有效范围和显示规则 |
| Cat.1 多联全热 0x8D | `connector.device.type.freshairsystem.central` | `fully_heated_8d_york` | 需要更改 | 复用模式温控逻辑；按产品接入五滤网；拟物图和新风专属状态按协议确认结果接入 |
| i-YES 新风 | `connector.device.type.freshairsystem.central` | `Default_york` | 滤网提醒需要小改 | 温湿度无需更改；沿用 Cat.1 单滤网详情，顶部提醒按状态显示清洁/更换；新风 functionCode 待协议补充 |

### 3. i-YES 多联机

**结论：无需更改。**

- 继续使用 `YorkACMainPageTopPic`。
- 人感、附加功能、风速、风向、湿度和 0.5℃ 能力均由功能视图控制。
- 不增加基于 `Default_york` 的额外前端硬编码。
- 验证 0x8D 的状态优先级和新风逻辑不会影响多联机原有顺序。

### 4. NB/NB（4G）多联机

**结论：无需更改。**

- 继续使用现有多联机智控页和 `YorkACMainPageTopPic`。
- 防冻结、防霉运转和人感等能力继续以功能视图为准。
- 不因新风机共用状态常量而调整多联机的二级状态顺序。

### 5. i-YES 水模块 0x1E

**结论：无需更改。**

- 继续使用现有水模块智控交互和 `WaterModuleMainPageTopPic`。
- 地暖、生活热水、附加功能和辅热是否展示继续由功能视图决定。
- 不新增 i-YES 专属判断，仅验证现有功能视图配置结果。

### 6. NB/NB（4G）水模块和水温控制器

#### 6.1 水模块 0x1E

**结论：无需更改。**

- 与 i-YES 水模块保持相同的现有实现。
- 仅验证功能视图、状态区和已有模式逻辑。

#### 6.2 水温控制器 0x4E

**结论：无需更改。**

- 继续使用 `WaterSystemYorkPageTopPic`。
- 现有附加功能保持不变。
- 辅热、模式和设定温度继续按水温控制器已有逻辑展示。

### 7. Cat.1 氟盘管水箱

**结论：需要更改水箱实际温度读取和展示。**

#### 7.1 能力和数据来源

文件：`src/components/deviceStatus/DeviceStatus.vue`、`src/constants/functionCode.js`

水箱温度能力和实际值需要分开处理：

| 类型 | functionCode | 能力属性/状态字段 | 用途 |
| --- | --- | --- | --- |
| 生活热水温度可写 | `connector.device.function.DomesticHotWaterTemperatureControl` | `water_tank_temp_avalable` | 值为 1 时支持展示水箱实际温度 |
| 生活热水温度只读 | `connector.device.function.DomesticHotWaterTemperatureControl.readOnly` | `set_temp_fixed` | 值为 1 时支持展示水箱实际温度 |
| 水箱实际温度 | 不单独依赖功能视图 functionCode | `domesticTankWaterTemp` | 三级状态展示的实际水温 |

可写和只读温控功能仍使用以下设定温度字段：

- `domesticHotWaterSetTemperature`：生活热水设定温度，范围 `[35,75]`。
- `domesticHotWaterRelativeTemperature`：生活热水相对温度，范围 `[1,10]`。
- 可写功能通过 `connector.device.command.SetDomesticHotWaterTemperature` 下发设定温度。
- 只读功能不下发控制指令。

`domesticHotWaterSetTemperature` 只用于设定温度，不得作为水箱实际温度展示。原有设定温度功能保持不变。

现有 `DOMESTIC_HOT_WATER_TEMPERATURE_READONLY` 常量的值为 `.Readonly`，与确认后的协议 `.readOnly` 大小写不同，实施时需要修正。现有 `DomesticTankWaterTemp` functionCode 不作为本需求的展示能力依据。

#### 7.2 展示条件

水箱温度展示遵循以下条件：

1. 功能视图存在生活热水温度可写或只读功能。
2. 可写功能的 `water_tank_temp_avalable` 为 1，或者只读功能的 `set_temp_fixed` 为 1。
3. 当前运行模式为生活热水。
4. Cat.1 设备开机时读取 `domesticTankWaterTemp` 并显示实际值；非生活热水模式或关机时不显示。
5. 集控器接入设备若需求要求关机保留该状态，则显示 `水箱温度:--`，不显示设备最后一次温度值。

设备识别信息未确认前，优先使用“生活热水温控能力属性 + 生活热水模式”识别展示场景，不新增未经确认的产品码判断。

#### 7.3 值格式和有效范围

- 有效值范围：`-50～99℃`，包含边界值。
- 有效值格式：`水箱温度:30℃`。
- 未获取到数据、非数值或超出范围时：`水箱温度:--`。
- 关机时不得展示缓存的旧温度。

#### 7.4 与现有水模块状态的关系

- 生活热水模式下显示水箱温度时，不同时显示出水温度和回水温度。
- 不满足水箱温度展示条件时，出水温度和回水温度继续使用现有逻辑。
- 水泵、除霜、辅热等二级状态逻辑不因本次修改改变。

### 8. Cat.1 多联全热 0x8D

**结论：复用已有模式温控判断；其他差异按已确认协议接入。**

#### 8.1 设备边界

- categoryCode：`connector.device.type.freshairsystem.central`
- productCode：`fully_heated_8d_york`
- 与 i-YES 新风共用品类码时，设备专属逻辑必须同时判断 productCode。
- `fully_heated_8d_york` 在代码常量中的最终命名需要与设备实际入参核对后再落地。

#### 8.2 拟物图

拟物图场景使用 `FreshAirMainPageTopPic`。如果 i-YES 新风与 0x8D 使用同一场景资源，可继续按 categoryCode 映射；只有资源不同时才扩展为 categoryCode 和 productCode 的组合映射，避免无必要地改变 `SCENE_CODE` 数据结构。

#### 8.3 模式温度控制

文件：`src/hooks/useWorkModeOperate/index.js`

现有逻辑已经满足：

- 凉爽新风（21）：允许调温。
- 温暖新风（22）：允许调温。
- 节能新风（12）：禁止调温并显示模式提示。
- 智慧调湿（20）：禁止调温并显示模式提示。

因此不新增 0x8D 专属温控分支，不改写 `setTemperatureSupported` 和 `checkModeTemp`。实施阶段仅验证：

- 功能视图只在支持温度控制时下发温度卡片。
- `FiveDimensionalColumn.vue` 和 `TemperatureSlider.vue` 均调用现有检查逻辑。
- i-YES 新风不会因共用品类码而展示温度入口。

#### 8.4 二级状态

0x8D 目标优先级为：模式冲突 > 辅热 > 除霜运转 > 防冻结 > 防霉运转 > 防凝露 > 寒冷地 > 微正压，最多展示两项。

当前模式冲突及部分状态已有常量或展示逻辑，应先核对实际 functionCode/stateCode，再决定是复用还是补充。未经协议确认不得使用相似常量代替 0x8D 状态位。

#### 8.5 自清洁和高温除菌状态

现有 `ClearStatus`、`HotSterilizeStatus` 已支持运行中、冷却中，值 3 会恢复为空状态。该部分不重复新增，只做 0、1、2、3 状态回归验证。

0x8D 自清洁、高温除菌的控制 functionCode、stateCode 和联动指令仍以协议补充为准。

#### 8.6 五滤网

文件：`src/components/notifyPage/NotifyPage.vue`、`src/pages/filter/NewFilterDetailPage.vue`、`src/pages/filter/costants.js`

0x8D 使用以下五种滤网，不使用通用的 `FilterStatus/filterStatus` 代替新风侧初效滤网：

| 滤网 | functionCode/stateCode 常量 | 状态语义 |
| --- | --- | --- |
| 新风侧初效滤网 | `VentilationFilterStatus` / `VENTILATIONFILTERSTATUS` | 0 正常、1 需更换 |
| 新风侧高效滤网 | `EfficientVentilationFilterStatus` / `EFFICIENTVENTILATIONFILTERSTATUS` | 0 正常、1 需清洁、2 需更换，最终以协议为准 |
| 回风侧初效滤网 | `RETURN_AIR` | 0 正常、1 需更换 |
| 芯体 | `COREBODYSTATUS` | 0 正常、1 需清洁、2 需更换，最终以协议为准 |
| 湿膜 | `WETFILMSTATUS` | 0 正常、1 需清洁、2 需更换，最终以协议为准 |

顶部提醒按 `categoryCode + productCode` 选择 0x8D 的五个状态源，只收集异常状态并去重。组合文案不依赖代码遍历顺序，按“待更换 > 待清洁”的显式优先级排序：

- 只有待清洁：`滤网待清洁`。
- 只有待更换：`滤网待更换`。
- 同时存在：`滤网待更换、待清洁`。

需求示例中的“待清洁、待更换”与优先级描述相反，本设计以明确写出的“待更换 > 待清洁”为准；如产品要求固定按示例顺序展示，需在实现前再次确认。

详情页按 0x8D 产品组装上述五项，并继续以功能视图 `supported` 过滤。页面展开后展示所有受支持的滤网，包括状态正常的滤网。当前详情页第一项使用通用 `FilterStatus`，实施时应替换为 `VentilationFilterStatus`。

一键复位继续使用：

- functionCode：`connector.device.function.FilterResetSwitch`
- stateCode：`filterResetSwitch`
- 成功提示：`空调滤网状态已复位`

复位成功后只将当前产品实际支持的滤网状态更新为 0，最终状态仍以设备后续上报为准。

“待维护”仍为协议待确认项。本阶段不把状态值 3解释为待维护，也不新增推测性的 functionCode/stateCode。协议确认后按以下情况处理：

- 确认 0x8D 不支持待维护：保持当前两类异常文案，不开发待维护逻辑。
- 确认某个既有状态的值 3表示待维护：只扩展协议指定的状态位。
- 确认待维护来自独立状态位：新增协议提供的常量，并仅接入 0x8D 产品分支。

#### 8.7 新风温度及其他新风状态

新风温度、风速运行状态、寒冷地及其他 0x8D 专属状态的 functionCode/stateCode 尚未完整确认。本阶段只保留展示规则和扩展位置，不新增常量、不接入状态读取。

协议补充后，再按以下步骤实施：

1. 核对是否已有同语义常量。
2. 已有且协议完全一致时复用。
3. 不存在时新增明确命名的 functionCode/stateCode。
4. 仅在 `fully_heated_8d_york` 设备分支接入专属展示。

### 9. i-YES 新风

**结论：温湿度控制和附加功能无需更改；单滤网顶部提醒需要小改；其他 functionCode 等待协议补充。**

- categoryCode：`connector.device.type.freshairsystem.central`
- productCode：`Default_york`
- 不支持温度和湿度控制，功能视图不下发对应能力时，五维区域沿用现有隐藏逻辑。
- 不增加“新风品类允许温控”的统一判断，避免误开放 i-YES 新风温度入口。
- 不支持附加功能和空气质量，继续由功能视图和编排结果控制展示。
- 风速、故障和专属状态涉及的 functionCode/stateCode 在协议补充前不新增映射。
- 已确认且与现有通用能力完全一致的开关、模式只读能力可继续复用，但不得把候选名称写成最终协议。

#### 9.1 单滤网

`Default_york` 沿用 Cat.1 单滤网逻辑，只使用：

- functionCode：`connector.device.function.FilterStatus`
- stateCode：`filterStatus`
- 状态：0 正常、1 需清洗、2 需更换

详情页继续根据功能视图只展示一个滤网，现有电话预约、一键复位和成功提示可以复用。为了避免与同品类的 0x8D 五滤网混用，顶部提醒和详情页均应通过 `categoryCode + productCode` 明确选择单滤网数据源。

当前顶部提醒在只有一个滤网时固定返回“滤网待清洁”，需要改为按状态显示：

- `filterStatus = 1`：`滤网待清洁`。
- `filterStatus = 2`：`滤网待更换`。
- `filterStatus = 0`：不显示滤网提醒。

`Default_york` 不接入待维护状态。点击关闭后当前页面实例内不再提醒，退出智控页后再次进入时恢复提醒。复位成功继续显示 `空调滤网状态已复位`。

### 10. 2610 补充项

#### 10.1 模式冲突

现有代码已定义模式冲突常量并接入二级状态。此次不重复新增，需核对协议中 `modeConflict`、`mode_confict` 等命名，以最终物模型为准。

#### 10.2 自清洁和高温除菌结束状态

现有逻辑仅对状态值 1、2显示文案，状态值 3自然恢复为空状态。此次无需更改，仅验证结束状态不残留文案。

#### 10.3 云端配置项

以下能力继续由云端配置，前端无需写死：

- 人感互斥和联动关系。
- 湿度范围、步长和默认值。
- 附加功能可用模式及互斥关系。
- PM2.5、CO2 等级枚举或阈值。

### 11. 数据流

#### 11.1 水箱实际温度

```text
读取生活热水温度可写/只读功能视图
            ↓
检查 water_tank_temp_avalable 或 set_temp_fixed 是否为 1
            ↓
判断当前是否为生活热水模式
            ↓
判断开关机及接入类型
            ↓
读取 deviceStatus.domesticTankWaterTemp
            ↓
校验数值是否在 -50～99℃
            ↓
显示实际温度、--，或隐藏该状态
```

#### 11.2 0x8D 模式温度控制

```text
功能视图展示温度控制卡片
            ↓
用户点击卡片、加减按钮或滑块
            ↓
调用现有 checkModeTemp()
            ↓
模式 21/22：允许操作
模式 12/20：阻止操作并显示 Toast
```

#### 11.3 滤网产品分流

```text
读取 categoryCode + productCode
            ↓
fully_heated_8d_york：选择五滤网状态源
Default_york：只选择 FilterStatus/filterStatus
            ↓
按每个状态位的协议语义转换为待清洁/待更换
            ↓
顶部只展示异常状态并按优先级组合
详情页展示全部受支持滤网（含正常状态）
            ↓
复位成功后提示“空调滤网状态已复位”
```

#### 11.4 新风协议待补充项

```text
协议未确认
    ↓
不新增 functionCode/stateCode
    ↓
保留现有功能视图兜底，不展示未知能力
    ↓
协议补充后按 productCode 接入并回归其他设备
```

### 12. API 与错误处理

本次不新增 API。设备能力、状态和产品信息继续来自现有功能视图、设备详情及编排接口。

异常处理规则：

- 功能视图缺少某项能力时，不展示对应功能。
- 水箱实际温度缺失、非数值或越界时显示 `--`。
- 未知 productCode 不进入设备专属分支。
- 新风 functionCode/stateCode 未确认时不建立推测性映射。
- 接口请求失败继续使用项目统一的 `interfaceHandleError()` 处理。

### 13. 验证策略

| 设备 | 验证重点 |
| --- | --- |
| i-YES 多联机 | 原有拟物图、状态、三档风速和温度控制无回归 |
| NB/NB（4G）多联机 | 原有状态顺序、人感、风向和功能视图判断无回归 |
| i-YES 水模块 0x1E | 原有模式、状态区和附加功能隐藏逻辑无回归 |
| NB/NB（4G）水模块 0x1E | 与 i-YES 水模块行为一致 |
| NB/NB（4G）水温控制器 0x4E | 设定温度整数展示、辅热和附加功能无回归 |
| Cat.1 氟盘管水箱 | 读取实际水温；生活热水模式显示；缺失、越界和关机状态符合规则 |
| Cat.1 多联全热 0x8D | 21/22 可调温，12/20 拦截；按产品展示五种滤网；异常文案按优先级组合；复位提示正确；设备专属状态不影响其他产品 |
| i-YES 新风 | 不展示温湿度和附加功能；只展示一个 `FilterStatus` 滤网；状态 1/2分别提示待清洁/待更换；不误用 0x8D 分支 |

## Risks / Trade-offs

- **[风险] Cat.1 氟盘管水箱的 categoryCode/productCode 尚未明确** → 先使用生活热水温控功能中的 `water_tank_temp_avalable`/`set_temp_fixed` 能力属性和生活热水模式控制展示；设备信息确认后再决定是否增加产品码限定。
- **[风险] 0x8D 与 i-YES 新风共用品类码** → 所有设备专属逻辑同时校验 productCode，不按新风品类整体开放功能。
- **[风险] 新风 functionCode/stateCode 未确认** → 本阶段不新增推测性常量，协议补充后单独实施。
- **[风险] 0x8D“待维护”状态和五种滤网的完整状态语义未确认** → 当前只实现已明确的正常、待清洁、待更换；不把值 3写成待维护，联调前逐项核对状态枚举。
- **[风险] `spec.md` 和 `tasks.md` 已将值 3待维护写成确定需求** → 后续同步改为协议待确认，并补充 0x8D 五滤网与 `Default_york` 单滤网的差异场景。
- **[风险] 当前 OpenSpec 规范和任务仍将部分已有逻辑描述为新增** → 后续同步修订 `spec.md` 和 `tasks.md`，避免实施阶段重复开发。
- **[权衡] 使用功能视图识别 Cat.1 水箱减少了对未知产品码的依赖** → 若其他水模块也下发同一能力，将按相同规则展示，符合能力驱动原则，但仍需通过联调确认。

## Migration Plan

1. 修正只读 functionCode 的 `.readOnly` 大小写，并接入 `water_tank_temp_avalable`/`set_temp_fixed` 能力判断。
2. 将 Cat.1 氟盘管水箱展示值改为 `domesticTankWaterTemp`，补充有效范围判断。
3. 补充 `fully_heated_8d_york` 和 `Default_york` 精确产品识别，限定滤网数据源。
4. 将 0x8D 详情页调整为五滤网状态源，并修正顶部组合排序和统一复位提示。
5. 将 `Default_york` 单滤网顶部提醒改为根据状态 1/2显示待清洁或待更换。
6. 对标记“无需更改”的设备执行回归验证，不增加代码分支。
7. 验证 0x8D 现有模式温度控制行为和 i-YES 新风入口隐藏行为。
8. 待维护及其他新风 functionCode/stateCode 协议补充后，再更新设计、规范和任务并实施对应映射。
9. 若上线验证出现设备识别错误，回滚新增的产品分流、水箱温度能力判断和读取改动，恢复原状态展示；不影响原有生活热水设定及 Cat.1 单滤网功能。

## Open Questions

- Cat.1 氟盘管水箱最终使用的 categoryCode 和 productCode 是什么？
- `fully_heated_8d_york`、`Default_york` 是否与设备详情接口实际返回值完全一致？
- 新风温度、风速运行状态、寒冷地及其他专属状态的最终 functionCode/stateCode 是什么？
- 0x8D 是否不支持“待维护”？如果支持，它是某个既有状态的值 3，还是独立 stateCode？
- 0x8D 五种滤网各自的最终状态枚举是否与当前二元/三元映射一致？
- 0x8D 与 i-YES 新风是否始终共用 `FreshAirMainPageTopPic`，还是需要按 productCode 区分资源？
