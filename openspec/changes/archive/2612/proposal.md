# Proposal

## Why

约克 2612 接入的多联机、水模块、水温控制器、Cat.1 氟盘管水箱、Cat.1 多联全热 0x8D 和 i-YES 新风存在不同的前端能力边界。当前规划把部分已有逻辑重复列为新增，同时遗漏水箱实际温度和同品类不同产品的滤网分流，需要按设备重新明确实施范围，避免重复开发或设备逻辑串用。

## What Changes

- 按 `categoryCode + productCode + 功能视图能力` 区分设备行为，避免 `fully_heated_8d_york` 与 `Default_york` 共用品类码时相互影响。
- i-YES/NB 多联机、i-YES/NB 水模块和 NB 水温控制器保持现有逻辑，仅执行回归验证。
- Cat.1 氟盘管水箱根据生活热水温控能力属性决定是否展示水箱温度，并读取 `domesticTankWaterTemp` 作为实际水温；缺失、非数值或超出 `-50～99℃` 时显示 `--`。
- 保留模式温度控制、模式冲突、自清洁和高温除菌相关实施任务。对昨天已手动完成的代码先核查实际行为，再补齐缺口或确认完成。
- Cat.1 多联全热 0x8D 按产品使用新风侧初效、新风侧高效、回风侧初效、芯体和湿膜五种滤网；顶部提醒按异常状态组合，详情页展示全部受支持滤网。
- i-YES 新风 `Default_york` 沿用 Cat.1 单滤网逻辑，只使用 `FilterStatus/filterStatus`，并根据状态 1/2分别显示待清洁或待更换。
- “滤网待维护”及其他未确认的新风 functionCode/stateCode 暂不实现，等待协议补充后再更新规划。
- 不新增 API，不改变云端功能视图、互斥关系和设备端联动职责。

## Capabilities

### New Capabilities

- `frontend-mapping`: 定义约克 2612 各设备的前端识别、状态展示、温度控制、水箱实际温度和滤网分流行为。

### Modified Capabilities

无。

## Impact

- **常量与设备识别**：`src/constants/functionCode.js`、`src/constants/commonConstants.js`
- **水箱温度状态**：`src/components/deviceStatus/DeviceStatus.vue`
- **模式和状态核查**：`src/hooks/useWorkModeOperate/index.js`、`src/components/deviceStatus/DeviceStatus.vue`
- **滤网提醒与详情**：`src/components/notifyPage/NotifyPage.vue`、`src/pages/filter/NewFilterDetailPage.vue`、`src/pages/filter/costants.js`
- **设备白名单与资源映射**：拟物图、故障和设置相关映射文件
- **外部依赖**：云端功能视图必须准确下发设备能力；待维护、新风温度及其他专属状态需等待最终协议
