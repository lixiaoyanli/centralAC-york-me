export const FUNCTION_CODE = {
  ONLINE: 'connector.device.function.Online',
  POWER_CONTROL: 'connector.device.function.PowerControl',
  FILTER_STATUS: 'connector.device.function.FilterStatus',
  FILTER_RESET_SWITCH: 'connector.device.function.FilterResetSwitch',
  FAULT_DETAILS: 'connector.device.function.Fault.CentralAC',
  FAULT_STATUS: 'connector.device.function.Fault',
  REAL_TEMPERATURE: 'connector.device.function.RealTemperature',
  // 新风温度
  FRESHAIRTEMP: 'connector.device.function.FreshairTemp',
  MODES: 'connector.device.function.Modes',
  MODES_READONLY: 'connector.device.function.Modes.Readonly',
  TEMPERATURECONTROL_MODES: 'connector.device.function.TemperatureControl.Modes',
  TEMPERATURECONTROL_READONLY: 'connector.device.function.TemperatureControl.Readonly',
  HUMIDITY_CONTROL: 'connector.device.function.HumidityControl',
  HUMIDITY_CONTROL_READONLY: 'connector.device.function.HumidityControl.Readonly',
  // 湿度控制-加湿
  HUMIDITY_CONTROL_HUMIDIFICATION: 'connector.device.function.HumidityControl.Humidification',
  WINDSPEED: 'connector.device.function.WindSpeed',
  WINDSPEED_READONLY: 'connector.device.function.WindSpeed.Readonly',
  // 风速固定
  WINDSPEED_FIXED: 'connector.device.function.WindSpeed.Fixed',
  // 无极风速调节功能视图
  WIND_SPEED_STEPLESS: 'connector.device.function.WindSpeed.SteplessPure',
  WIND_SPEED_STEPLESS_READONLY: 'connector.device.function.WindSpeed.SteplessPure.Readonly',
  WINDSWITCH_3D: 'connector.device.function.3DWindSwitch',
  UPDOWNWIND_HITACHI1: 'connector.device.function.UpDownWind.Direction.Hitachi1',
  UPDOWNWIND_HITACHI2: 'connector.device.function.UpDownWind.Direction.Hitachi2',
  UPDOWNWIND_HITACHI3: 'connector.device.function.UpDownWind.Direction.Hitachi3',
  // 上下风向独立控制
  UPDOWNWINDANGLE_HITACHI1_INDEPENDENT: 'connector.device.function.UpDownWindAngle.Hitachi1.Independent',
  UPDOWNWINDANGLE_HITACHI2_INDEPENDENT: 'connector.device.function.UpDownWindAngle.Hitachi2.Independent',
  UPDOWNWINDANGLE_HITACHI3_INDEPENDENT: 'connector.device.function.UpDownWindAngle.Hitachi3.Independent',
  LEFTRIGHTWINDANGLE_HITACHI1: 'connector.device.function.LeftRightWindAngle.Hitachi1',
  LEFTRIGHTWINDANGLE_HITACHI2: 'connector.device.function.LeftRightWindAngle.Hitachi2',
  // 左右风向独立控制
  LEFTRIGHTWINDANGLE_HITACHI1_INDEPENDENT: 'connector.device.function.LeftRightWindAngle.Hitachi1.Independent',
  LEFTRIGHTWINDANGLE_HITACHI2_INDEPENDENT: 'connector.device.function.LeftRightWindAngle.Hitachi2.Independent',
  LEFTRIGHTWINDANGLE_HITACHI3_INDEPENDENT: 'connector.device.function.LeftRightWindAngle.Hitachi3.Independent',
  // 导风板独立/统一控制状态
  DIRECTION_INDEPENDENT_STATUS: 'connector.device.function.DirectionIndependentStatus',
  CLEARSWITCH: 'connector.device.function.ClearSwitch',
  // 自清洁状态
  CLEARSTATUS: 'connector.device.function.ClearStatus',
  // 防霉运转与防冻与加湿后期修改
  MOULDPROOFSWITCH: 'connector.device.function.MouldProofSwitch',
  ANTIFREEZESWITCH: 'connector.device.function.AntiFreezeSwitch',
  HUMIDIFICATIONSWITCH: 'connector.device.function.HumidificationSwitch',
  COREBODYSTATUS: 'connector.device.function.CoreBodyStatus',
  WETFILMSTATUS: 'connector.device.function.WetFilmStatus',

  BACKLIGHTAUTOSWITCH: 'connector.device.function.BackLightAutoSwitch',
  BACKLIGHTSWITCH: 'connector.device.function.BackLightSwitch',
  BACKLIGHTBRIGHTNESS: 'connector.device.function.BackLightBrightness',
  PILOTLIGHTAUTOSWITCH: 'connector.device.function.PilotLightAutoSwitch',
  PILOTLIGHTSWITCH: 'connector.device.function.PilotLightSwitch',
  PILOTLIGHTBRIGHTNESS: 'connector.device.function.PilotLightBrightness',
  TOUCHSOUNDSWITCH: 'connector.device.function.TouchSoundSwitch',
  // 空气盒子：自动熄屏时间 / 屏幕亮度 / 勿扰模式
  SCREEN_OFF_START_TIME: 'connector.device.function.ScreenOffStartTime',
  BRIGHTNESS_CONTROL: 'connector.device.function.BrightnessControl',
  DO_NOT_DISTURB_MODE: 'connector.device.function.DoNotDisturbMode',
  // 按键操作锁定
  KEYLOCK: 'connector.device.function.KeyLock',
  // 云定时
  CLIOUND_TIEMR: 'connector.device.function.CloudTimer',
  // 设备定时
  POWER_TIMER_RT: 'connector.device.function.PowerTimer.rt',
  // 除霜
  DEFROSTSTATE: 'connector.device.function.DefrostState',
  // 水箱辅热
  WATERTANKHEATSTATUS: 'connector.device.function.WaterTankHeatStatus',
  // 水泵
  WATERPUMPSTATE: 'connector.device.function.WaterPumpState',
  // 户水wifi线控器温度
  TEMPERATURECONTROL_MODES_2: 'connector.device.function.TemperatureControl.Modes.2',
  // 舒润水温控器温度
  TEMPERATURECONTROL_MODES_WATER: 'connector.device.function.TemperatureControl.Modes.water',
  // OTA锁定
  CONTROLLOCKSTATUS: 'connector.device.function.ControlLockStatus',
  // 地板干燥
  FLOORDRYINGSWITCH: 'connector.device.function.FloorDrying',
  // 高温除菌
  HOTSTERILIZESWITCH: 'connector.device.function.HotSterilizeSwitch',
  // 高温除菌状态
  HOTSTERILIZESTATUS: 'connector.device.function.HotSterilizeStatus',
  // 自动水温
  AUTOWATERTEMP: 'connector.device.function.AutoWaterTemp',
  // 户水防冻
  ANTIFREEZINGSTATE: 'connector.device.function.AntifreezingState',
  // 璀璨线控器温度控制
  TEMPERATURECONTROL: 'connector.device.function.TemperatureControl',
  // 无风感
  WINDLESSSWITCH: 'connector.device.function.WindlessSwitch',
  // 自然风
  NATRUEWIND: 'connector.device.function.NatrueWind',
  // 出水与回水
  WATEROUTTEMPERATURE: 'connector.device.function.WaterOutTemperature',
  BACKWATERREALTEMPERATURE: 'connector.device.function.BackWaterRealTemperature',
  // 辅热附加功能
  HEATSWITCH: 'connector.device.function.HeatSwitch',
  // 辅热状态
  HEATSTATE: 'connector.device.function.HeatState',
  // 微正压
  MICROPOSITIVEPRESS: 'connector.device.function.MicroPositivePress',
  // 烘房除醛
  DRYROOMCLEARMETHANAL: 'connector.device.function.DryRoomClearMethanal',
  POWER: 'connector.device.command.Power',
  // 新风开关
  VentilationWindSwitch: 'connector.device.function.VentilationWindSwitch',
  // 新风故障
  VENTILATIONFAULT: 'connector.device.function.Fault.Ventilation',
  // 新风初效滤网
  VentilationFilterStatus: 'connector.device.function.VentilationFilterStatus',
  // 新风高效滤网
  EfficientVentilationFilterStatus: 'connector.device.function.EfficientVentilationFilterStatus',
  // 离家
  AWAYHOMESWITCH: 'connector.device.function.AwayHomeSwitch',
  // 节能
  POWERSAVINGSWITCH: 'connector.device.function.PowerSavingSwitch',
  // 睡眠
  SLEEPMODESWITCH: 'connector.device.function.SleepModeSwitch',
  // 壁挂炉联动
  HEATERWALLLINKED: 'connector.device.function.HeaterWallLinked',
  // 预热
  PREHEATSTATUS: 'connector.device.function.PreHeatStatus',
  // 集中控制
  CENTRALCONTROLLER: 'connector.device.function.CentralController',
  //  场景设置
  TEMPERATURECONTROLMODE: 'connector.device.function.TemperatureControlMode',
  // 指示灯-无极
  PILOTLIGHTBRIGHTNESS_STEPLESS: 'connector.device.function.PilotLightBrightness.Stepless',
  // 背光-无极
  BACKLIGHT_STEPLESS: 'connector.device.function.BackLightBrightness.Stepless',
  // 能耗统计
  POWER_CONSUMPTION: 'connector.device.function.PowerConsumptionStatistics',
  // 除湿量统计
  DEHUMIDIFICATION: 'connector.device.function.DehumidificationStatistics',
  // 回风粗效滤网
  RETURN_AIR: 'connector.device.function.ReturnAirPrimaryFilterStatus',
  // 室内湿度
  Humidity: 'connector.device.function.Humidity',
  // PM2.5
  PM25: 'connector.device.function.AirPM25',
  // PM2.5等级
  PM25Level: 'connector.device.function.PM25Level',
  // TVOC
  TVOC: 'connector.device.function.AirTVOC',
  // TVOC等级
  TVOCLevel: 'connector.device.function.TVOCLevel',
  // CO2
  CO2: 'connector.device.function.AirCO2',
  // CO2等级
  CO2Level: 'connector.device.function.CO2Level',
  // 空气清洁指数
  AirQuality: 'connector.device.function.AirQuality',
  // 空气质量等级
  AirQualityLevel: 'connector.device.function.AirQualityLevel',
  // 数据更新时间
  StatusTime: 'connector.device.function.StatusTime',
  // PM10
  PM10: 'connector.device.function.AirPM10',
  // eTVOC
  ETVOC: 'connector.device.function.AirETVOC',
  // 噪音
  Noise: 'connector.device.function.Noise',
  // 寒冷地
  COLDGROUND: 'connector.device.function.ColdAreaFunction',
  // 防凝露
  ANTICONDENSATION: 'connector.device.function.AntiCondensation',
  // 加湿中：用于顶部状态显示
  HUMIDIFYINGSTATUS: 'connector.device.function.HumidifyingStatus',
  // 模式冲突
  MODECONFLICT: 'connector.device.function.ModeConflict',
  // 干燥运转
  DRYOPSTATE: 'connector.device.function.DryOpState',
  // 强效烘干（三管机干燥运转）
  STRONGDRYING: 'connector.device.function.StrongDrying',
  // AI好空气
  AIGoodAir: 'connector.device.function.CentralAiGoodAir',
  // 人感风向跟随性
  WINDFOLLOW: 'connector.device.function.WindFollow',
  // 人感管家开关
  SENSESWITCH: 'connector.device.function.SenseSwitch',
  // 风吹人/风避人(拆分协议:独立于智慧空气)
  HUMANSENSESWITCH: 'connector.device.function.HumanSenseSwitch',
  // 风吹人
  WINDBLOWHUM: 'connector.device.function.WindBlowHum',
  // 风避人
  WINDSHELTERHUM: 'connector.device.function.WindShelterHum',
  // 人感状态
  SENSESTATE: 'connector.device.function.SenseState',
  // 地暖温度
  UNDERFLOOR_HEAT_TEMPERATURE: 'connector.device.function.FloorHeatTemperatureControl',
  // 地暖温度（只读）
  UNDERFLOOR_HEAT_TEMPERATURE_READONLY: 'connector.device.function.FloorHeatTemperatureControl.Readonly',
  // 生活热水开关
  DOMESTIC_HOT_WATER_POWER_STATUS: 'connector.device.function.DomesticHotWaterSwitch',
  // 生活热水温度
  DOMESTIC_HOT_WATER_TEMPERATURE: 'connector.device.function.DomesticHotWaterTemperatureControl',
  // 生活热水温度（只读）
  DOMESTIC_HOT_WATER_TEMPERATURE_READONLY: 'connector.device.function.DomesticHotWaterTemperatureControl.Readonly',
  // 热回收
  HEAT_RECOVERY_STATE: 'connector.device.function.HeatRecoveryState',
  // 生活水箱水温
  DOMESTIC_TANK_WATER_TEMP: 'connector.device.function.DomesticTankWaterTemp',
  // 地暖开关
  UNDERFLOOR_HEAT_POWER_STATUS: 'connector.device.function.FloorHeatSwitch',
  // 快速热水
  QUICKHOTWATERSWITCH: 'connector.device.function.QuickHotWaterSwitch',
  // 生活热水七日定时
  DOMESTICHOTWATERSCENETIMER: 'connector.device.function.DomesticHotWaterSceneTimer',
  // 分时地暖开关
  UNDERFLOORHEATINGSCENETIMER: 'connector.device.function.UnderfloorHeatingSceneTimer',
  // 风速调控方式
  WIND_SPEED_MODE: 'connector.device.function.WindSpeedControlMode',
  WIND_SPEED_MODE_READONLY: 'connector.device.function.WindSpeedControlMode.Readonly',
  // 健康开关
  HEALTH_MODE_SWITCH: 'connector.device.function.HealthModeSwitch',
};

export const STATE_CODE = {
  // 无极风速
  WIND_SPEED_STEPLESS: 'windSpeedStepless',
  WIND_SPEED_STEPLESS_READONLY: 'windSpeedStepless',
  POWER_CONTROL: 'powerStatus',
  ONLINE: 'onlineStatus',
  REAL_TEMPERATURE: 'realTemperature',
  // 新风温度
  FRESHAIRTEMP: 'freshairTemp',
  TEMPERATURECONTROL: 'setTemperature',
  WIND_SPEED: 'windSpeed',
  MODES: 'workMode',
  MODES_READONLY: 'workMode',
  // 风速固定
  WINDSPEED_FIXED: 'windSpeed.Fixed',
  HUMIDITY_CONTROL: 'setHumidity',
  HUMIDITY_CONTROL_READONLY: 'setHumidity',
  // 湿度控制-加湿
  HUMIDITY_CONTROL_HUMIDIFICATION: 'setHumidity.Humidification',
  WINDSWITCH_3D: '3DWindSwitch',
  UPDOWNWIND_HITACHI1: 'windThrottle',
  UPDOWNWIND_HITACHI2: 'windThrottle',
  UPDOWNWIND_HITACHI3: 'windThrottle',
  // 上下风向独立控制
  UPDOWNWINDANGLE_HITACHI1_INDEPENDENT: 'independentWindAngle1',
  UPDOWNWINDANGLE_HITACHI2_INDEPENDENT: 'independentWindAngle1',
  UPDOWNWINDANGLE_HITACHI3_INDEPENDENT: 'independentWindAngle1',
  LEFTRIGHTWINDANGLE_HITACHI1: 'leftRightWindAngle',
  LEFTRIGHTWINDANGLE_HITACHI2: 'leftRightWindAngle',
  // 左右风向独立控制
  LEFTRIGHTWINDANGLE_HITACHI1_INDEPENDENT: 'independentWindAngle2',
  LEFTRIGHTWINDANGLE_HITACHI2_INDEPENDENT: 'independentWindAngle2',
  LEFTRIGHTWINDANGLE_HITACHI3_INDEPENDENT: 'independentWindAngle2',
  // 导风板独立/统一控制状态（0:独立控制, 1:统一控制）
  DIRECTION_INDEPENDENT_STATUS: 'directionIndependentStatus',
  FILTER_STATUS: 'filterStatus',
  FILTER_RESET_SWITCH: 'filterResetSwitch',
  FAULT_STATUS: 'fault',
  // 故障豁免状态（1-豁免，页面可操作）
  FAULT_EXEMPT_STATUS: 'exemptionStatus',
  CLEARSWITCH: 'clearSwitch',
  // 自清洁状态
  CLEARSTATUS: 'clearStatus',
  // 空气盒子:自动熄屏时间 / 屏幕亮度 / 勿扰模式
  SCREEN_OFF_START_TIME: 'screenOffStartTime',
  BRIGHTNESS_CONTROL: 'brightness',
  DO_NOT_DISTURB_MODE: 'doNotDisturbMode',
  // 芯体与湿膜
  COREBODYSTATUS: 'coreBodyStatus',
  WETFILMSTATUS: 'wetFilmStatus',
  // 防冻结和防霉运转
  ANTIFREEZESWITCH: 'antiFreezeSwitch',
  MOULDPROOFSWITCH: 'mouldProofSwitch',
  HUMIDIFICATIONSWITCH: 'humidificationSwitch',
  BACKLIGHTAUTOSWITCH: 'backLightAuto',
  BACKLIGHTSWITCH: 'backLightSwitch',
  BACKLIGHTBRIGHTNESS: 'backLightBrightness',
  PILOTLIGHTAUTOSWITCH: 'pilotLightAuto',
  PILOTLIGHTSWITCH: 'pilotLightSwitch',
  PILOTLIGHTBRIGHTNESS: 'pilotLightBrightness',
  TOUCHSOUNDSWITCH: 'touchSoundSwitch',
  // 按键操作锁定
  KEYLOCK: 'keyLock',
  // 除霜
  DEFROSTSTATE: 'defrostState',
  // 水箱辅热
  WATERTANKHEATSTATUS: 'waterTankHeatStatus',
  // 水泵
  WATERPUMPSTATE: 'waterPumpState',
  // OTA锁定
  CONTROLLOCKSTATUS: 'controlLockStatus',
  // 地板干燥
  FLOORDRYINGSWITCH: 'floorDryingSwitch',
  // 高温除菌
  HOTSTERILIZESWITCH: 'hotSterilizeSwitch',
  // 高温除菌状态
  HOTSTERILIZESTATUS: 'hotSterilizeStatus',
  // 自动水温
  AUTOWATERTEMP: 'autoWaterTempSwitch',
  // 户水防冻
  ANTIFREEZINGSTATE: 'antifreezingState',
  // 防冻控制锁定状态
  ANTIFREEZINGCONTROLLOCKSTATUS: 'antifreezingControlLockStatus',
  // 无风感
  WINDLESSSWITCH: 'windlessSwitch',
  // 自然风
  NATRUEWIND: 'natrueWind',
  // 出水与回水 todo后期改为真实code
  WATEROUTTEMPERATURE: 'waterOutTemperature',
  BACKWATERREALTEMPERATURE: 'backWaterRealTemperature',
  // 辅热附加功能
  HEATSWITCH: 'heatSwitch',
  // 辅热状态
  HEATSTATE: 'auxiliayHeatDisplay',
  // 微正压
  MICROPOSITIVEPRESS: 'microPositivePress',
  // 新风开关
  VENTILATIONWINDSWITCH: 'ventilationWindSwitch',
  // 新风故障
  VENTILATIONFAULT: 'VentilationFault',
  // 烘房除醛
  DRYROOMCLEARMETHANAL: 'dryRoomClearMethanalOn',
  // 新风初效滤网
  VENTILATIONFILTERSTATUS: 'ventilationFilterStatus',
  // 新风高效滤网
  EFFICIENTVENTILATIONFILTERSTATUS: 'efficientVentilationFilterStatus',
  // 离家
  AWAYHOMESWITCH: 'awayHomeSwitch',
  // 睡眠
  SLEEPMODESWITCH: 'sleepModeSwitch',
  //  场景设置
  TEMPERATURECONTROLMODE: 'temperatureControlMode',
  // 预热
  PREHEATSTATUS: 'preHeatStatus',
  // 集中控制
  CENTRALCONTROLLER: 'centralController',
  // 指示灯-无极
  PILOTLIGHTBRIGHTNESS_STEPLESS: 'pilotLightBrightness',
  // 背光-无极
  BACKLIGHT_STEPLESS: 'backLightBrightness',
  POWER_CONSUMPTION: 'instantLec',
  DEHUMIDIFICATION: 'instantDehumidify',
  // 回风粗效滤网
  RETURN_AIR: 'returnAirPrimaryFilterStatus',
  Humidity: 'humidity',
  // TPM2.5
  PM25: 'pm25',
  // PM2.5等级
  PM25Level: 'pm25Level',
  // TVOC
  TVOC: 'tvoc',
  // TVOC等级
  TVOCLevel: 'tvocLevel',
  // CO2
  CO2: 'co2',
  // CO2等级
  CO2Level: 'co2Level',
  // 空气清洁指数
  AirQuality: 'airQuality',
  // 空气质量等级
  AirQualityLevel: 'airQualityLevel',
  // 数据更新时间
  StatusTime: 'statusTime',
  // PM10
  PM10: 'pm10',
  // eTVOC
  ETVOC: 'eTVOC',
  // 噪音
  Noise: 'noise',
  // 寒冷地 -> 极寒极热天
  COLDGROUND: 'coldAreaSwitch',
  // 防凝露
  ANTICONDENSATION: 'antiCondensationSwitch',
  // 加湿中
  HUMIDIFYINGSTATUS: 'humidifyingSwitch',
  // 模式冲突
  MODECONFLICT: 'modeConflict',
  // 干燥运转
  DRYOPSTATE: 'dryOpState',
  // 强效烘干
  STRONGDRYING: 'strongDrying',
  // 节能
  POWERSAVINGSWITCH: 'powerSavingSwitch',
  // AI好空气开关状态
  AIGoodAir: 'aiGoodAirOnOff',
  // 温度托管
  AiGoodAirAllowTemperature: 'aiGoodAirAllowTemperature',
  // 目标温度
  AiGoodAirTempGoal: 'aiGoodAirTempGoal',
  // 湿度托管
  AiGoodAirAllowHumidity: 'aiGoodAirAllowHumidity',
  // 人感风向跟随性
  WINDFOLLOW: 'windFollow',
  // 人感管家开关
  SENSESWITCH: 'senseSwitch',
  // 风吹人/风避人（拆分协议）
  HUMANSENSESWITCH: 'humanSenseSwitch',
  // 风吹人
  WINDBLOWHUM: 'windBlowHum',
  // 风避人
  WINDSHELTERHUM: 'windShelterHum',
  // 人感状态
  SENSESTATE: 'senseState',
  // 地暖温度
  UNDERFLOOR_HEAT_TEMPERATURE: 'floorHeatSetTemperature',
  // 生活热水温度
  DOMESTIC_HOT_WATER_TEMPERATURE: 'domesticHotWaterSetTemperature',
  // 热回收
  HEAT_RECOVERY_STATE: 'heatRecoveryState',
  // 生活水箱水温
  DOMESTIC_TANK_WATER_TEMP: 'domesticTankWaterTemp',
  // 快速热水
  QUICKHOTWATERSWITCH: 'quickHotWaterSwitch',
  // 地暖开关
  UNDERFLOOR_HEAT_POWER_STATUS: 'floorHeatSwitch',
  // 生活热水开关
  DOMESTIC_HOT_WATER_SWITCH: 'domesticHotWaterSwitch',
  //  生活热水七日定时
  DOMESTICHOTWATERSCENETIMER: 'domesticHotWaterSceneTimer',
  // 分时地暖开关
  UNDERFLOORHEATINGSCENETIMER: 'underfloorHeatingSceneTimer',
  // 风速调控方式
  WIND_SPEED_MODE: 'windSpeedControlMode',
  WIND_SPEED_MODE_READONLY: 'windSpeedControlMode',
  // 剩余时间
  REMAIN_TIME: 'remainTime',
};

// 风速调控方式枚举值（兼容 value 和 code 两种格式）
export const WIND_SPEED_MODE_VALUES = {
  // 无极调速
  STEPLESS: '1',
  // 风挡调速
  POLAR: '0',
};

// 无极风速「自动」状态码：后端确认为 'autoWindStepLess'（独立状态，值 '0'/'1'）
// 原 STEPLESS_AUTO_CODE 常量已移除，无极自动判断统一通过 autoWindValue === '1' 实现

export const COMMAND = {
  // 烘房除醛
  DRYROOMCLEARMETHANAL: 'connector.device.command.DryRoomClearMethanalSwitch',
  // 自然风
  NATRUEWIND: 'connector.device.command.SetNatrueWind',
  // 风速
  WINDSPEED: 'connector.device.command.SetWindSpeed',
  // 新风
  VENTILATIONWINDSWITCH: 'connector.device.command.SetVentilationWindSwitch',
  // 开关
  POWER: 'connector.device.command.Power',
  // 自清洁
  CLEARSWITCH: 'connector.device.command.ClearSwitch',
  // 高温除菌
  HOTSTERILIZESWITCH: 'connector.device.command.SetHotSterilizeSwitch',
  // 强效烘干
  STRONGDRYING: 'connector.device.command.setStrongDrying',
  // 新风滤网重置
  FILTER_RESET_SWITCH: 'connector.device.command.setFilterResetSwitch',
  // 场景模式
  TEMPERATURECONTROLMODE: 'connector.device.command.setTemCtrlMode',
  // 指示灯开关
  PILOTLIGHTSWITCH: 'connector.device.command.SetPilotLightSwitch',
  // 指示灯亮度（分档）
  PILOTLIGHTBRIGHTNESS: 'connector.device.command.SetPilotLightBrightness',
  // 指示灯亮度-无极
  PILOTLIGHTBRIGHTNESS_STEPLESS: 'connector.device.command.SetPilotLightBrightness.Stepless',
  // 指示灯自动
  SETPILOTLIGHTAUTO: 'connector.device.command.SetPilotLightAuto',
  // 背光灯亮度（分档）
  BACKLIGHTBRIGHTNESS: 'connector.device.command.SetBackLightBrightness',
  // 空气盒子：自动熄屏时间 / 屏幕亮度 / 勿扰模式
  SCREEN_OFF_START_TIME: 'connector.device.command.SetScreenOffStartTime',
  BRIGHTNESS_CONTROL: 'connector.device.command.BrightnessAbsolute', // 空气质量检测仪使用 BrightnessAbsolute
  DO_NOT_DISTURB_MODE: 'connector.device.command.SetDoNotDisturbMode',
  // 背光-无极
  BACKLIGHT_STEPLESS: 'connector.device.command.SetBackLightBrightness.Stepless',
  // 指示灯背光自动调节
  BACKLIGHTAUTOSWITCH: 'connector.device.command.SetBackLightAuto',
  // 触控音
  TOUCHSOUNDSWITCH: 'connector.device.command.SetTouchSoundSwitch',
  // 按键操作锁定
  KEYLOCK: 'connector.device.command.SetKeyLock',
  // 模式
  MODES: 'connector.device.command.SetModes',
  // ai好空气
  AiGoodAir: 'connector.device.command.setAiGoodAir',
  // 睡眠
  SLEEPMODESWITCH: 'connector.device.command.SleepModeSwitch',
  // 人感风向跟随
  WINDFOLLOW: 'connector.device.command.SetWindFollow',
  // 地暖开关
  UNDERFLOOR_HEAT_POWER_STATUS: 'connector.device.command.SetFloorHeatSwitch',
  // 上下风统一控制
  SETWINDTHROTTLE: 'connector.device.command.SetWindThrottle',
  // 上下风独立控制
  SETUPDOWNWINDANGLE_INDEPENDENT: 'connector.device.command.SetUpDownWindAngle.Independent',
  // 设置温度
  SetTemperature: 'connector.device.command.SetTemperature',
  // 新风开关
  SetVentilationWindSwitch: 'connector.device.command.SetVentilationWindSwitch',
  // 新风风速
  SetVentilationWindSpeed: 'connector.device.command.SetVentilationWindSpeed',
  // 新风风速-无极
  SetVentilationWindSpeedStepless: 'connector.device.command.SetVentilationWindSpeed.Stepless',
  // 净化器开关
  SetCleanerPower: 'connector.device.command.SetCleanerPower',
  // 净化器风速
  SetCleanerWindSpeed: 'connector.device.command.SetCleanerWindSpeed',
  // 净化器风速-无极
  SetCleanerWindSpeedLess: 'connector.device.command.SetCleanerWindSpeed.Stepless',
};

export const FUNCTION_STATE_RELATIONSHIP = {
  [FUNCTION_CODE.TEMPERATURECONTROL_MODES_2]: 'setTemperature',
  [FUNCTION_CODE.TEMPERATURECONTROL_MODES_WATER]: 'setTemperature',
  'connector.device.function.TemperatureControl.Readonly': 'setTemperature',
  'connector.device.function.TemperatureControl.Modes': 'setTemperature',
  'connector.device.function.TemperatureControl': 'setTemperature',
  'connector.device.function.WindSpeed': 'windSpeed',
  'connector.device.function.WindSpeed.Readonly': 'windSpeed',
  'connector.device.function.WindSpeed.Fixed': 'windSpeed.Fixed',
  'connector.device.function.Modes': 'workMode',
  'connector.device.function.Modes.Readonly': 'workMode',
  'connector.device.function.HumidityControl': 'setHumidity',
  'connector.device.function.HumidityControl.Readonly': 'setHumidity',
  'connector.device.function.HumidityControl.Humidification': 'setHumidity.Humidification',
  'connector.device.function.3DWindSwitch': '3DWindSwitch',
  'connector.device.function.UpDownWind.Direction.Hitachi1': 'windThrottle',
  'connector.device.function.UpDownWind.Direction.Hitachi2': 'windThrottle',
  'connector.device.function.UpDownWind.Direction.Hitachi3': 'windThrottle',
  // 上下风向独立控制
  'connector.device.function.UpDownWindAngle.Hitachi1.Independent': 'independentWindAngle1',
  'connector.device.function.UpDownWindAngle.Hitachi2.Independent': 'independentWindAngle1',
  'connector.device.function.UpDownWindAngle.Hitachi3.Independent': 'independentWindAngle1',
  'connector.device.function.LeftRightWindAngle.Hitachi1': 'leftRightWindAngle',
  'connector.device.function.LeftRightWindAngle.Hitachi2': 'leftRightWindAngle',
  // 左右风向独立控制
  'connector.device.function.LeftRightWindAngle.Hitachi1.Independent': 'independentWindAngle2',
  'connector.device.function.LeftRightWindAngle.Hitachi2.Independent': 'independentWindAngle2',
  'connector.device.function.LeftRightWindAngle.Hitachi3.Independent': 'independentWindAngle2',
  'connector.device.function.DirectionIndependentStatus': 'directionIndependentStatus',
  'connector.device.function.HumidificationSwitch': 'humidificationSwitch',
  'connector.device.function.SuperRemoteWind': 'superRemoteWindSwitch',
  [FUNCTION_CODE.WIND_SPEED_STEPLESS]: 'windSpeedStepless',
  [FUNCTION_CODE.WIND_SPEED_STEPLESS_READONLY]: 'windSpeedStepless',
  [FUNCTION_CODE.WIND_SPEED_MODE_READONLY]: 'windSpeedControlMode',
  [FUNCTION_CODE.VentilationWindSwitch]: STATE_CODE.VENTILATIONWINDSWITCH,
};

export const UP_DOWN_WIND_LIST = ['connector.device.function.UpDownWind', 'connector.device.function.WindThrottle'];
// 设定温度判断
export const TEMPERATURECONTROL_FUNCTION_LIST = [
  FUNCTION_CODE.TEMPERATURECONTROL_MODES,
  FUNCTION_CODE.TEMPERATURECONTROL_READONLY,
  FUNCTION_CODE.TEMPERATURECONTROL_MODES_2,
  FUNCTION_CODE.TEMPERATURECONTROL_MODES_WATER,
];
// 风速功能视图判断（覆盖有极/无极及只读版本）
export const WIND_SPEED_FUNCTION_LIST = [
  FUNCTION_CODE.WINDSPEED,
  FUNCTION_CODE.WINDSPEED_READONLY,
  FUNCTION_CODE.WINDSPEED_FIXED,
  FUNCTION_CODE.WIND_SPEED_STEPLESS,
  FUNCTION_CODE.WIND_SPEED_STEPLESS_READONLY,
];

export const CATEGORYCODE = {
  // 中央空调 NB cat1中央空调+舒润中央空调
  AIRCONDITION: 'connector.device.type.aircondition.central',
  // 新风机控制器
  FRESHAIRSYSTEM: 'connector.device.type.freshairsystem.central',
  // 水温、室温控制器
  WATERSYSTEM: 'connector.device.type.watersystem.central',
  // 璀璨控制器
  CENTRALAC: 'connector.device.type.centralAC.hitachi',
  // 多联机
  VRVWIFIWIRECONTROLLER: 'connector.device.type.VRVWifiWireController',
  // 彩屏线控器
  MULTIACWIRECONTROLLER: 'connector.device.type.MultiACWireController',
  // 青萍检测仪
  AIRQUALITY: 'connector.device.type.detector.airQuality',
};

export const PRODUCTCODE = {
  // NB 新风机
  DEFAULT: 'Default',
  // 新风机
  HITACHIDCFS: 'hitachiDcFs',
  // cat1中央空调+舒润中央空调
  HITACHI_CAT1_AC_DEFAULT: 'hitachi_cat1_ac_default',
  // cat1 新风机
  HITACHI_CAT1_FS_DEFAULT: 'hitachi_cat1_fs_default',
  // 三管制机接入需求新增
  HITACHI_CAT1_AC_V2: 'hitachi_cat1_ac_v2',
  // 室温控制器
  HITACHIROOMTEMPERATURECONTROLLER: 'hitachiRoomTemperatureController',
  // 水温控制器
  HITACHIWATERTEMPERATURECONTROLLER: 'hitachiWaterTemperatureController',
  // 璀璨控制器
  MWB415S04RLCCXM: 'mwb415s04rlccxm',
  // 多联机
  HYXCVC01B: 'HYXC-VC01B',
  // 舒润水温控制器
  WATERMODELTEMPCONTROLLER: 'waterModeTempController',
  // 红焰水温控制器
  HITACHIREDWATERTEMPCONTROLLER: 'hitachiRedWaterTempController',
  // 约克 Cat.1 多联全热 0x8D
  FULLY_HEATED_8D_YORK: 'fully_heated_8d_york',
  // 约克 i-YES 新风
  DEFAULT_YORK: 'Default_york',
  // DC紧凑型新风控制器
  HisenseKH02: '23_HisenseKH02',
  // 彩屏线控器
  YCWA17NCWQ: 'YCWA17NCWQ',
  // WIFI控制器
  YCWA15NCWQ_BQ: 'YCWA15NCWQ/BQ',
  // 空气质量检测仪（空气盒子）
  YADA115CCQ: 'YADA115CCQ',
};
// 自动除湿的workMode对应的值
export const AUTO_DEHUMIDIFICATION_VALUE = '5';
// 模式code
export const MODECODES = {
  AUTO: 'auto',
  COLD: 'Cold',
  WIND: 'Wind',
  HEAT: 'Heat',
  DEHUMIDIFICATION: 'Dehumidification',
  AUTODEHUMIDIFICATION: 'AutoDehumidification',
  DEHUMIDIFICATION2: 'Dehumidification2', //干爽除湿
  DEHUMIDIFICATION3: 'Dehumidification3', //干燥运转
  // 智慧调湿
  AUTOWETREGULAR: 'autoWetRegular',
  // 生活热水
  HOTWATER: 'HotWater',
  // 地暖+生活热水
  FLOORHEATINGHOTWATER: 'FloorHeatingHotWater',
  // 温湿双控
  COMFORTABLE: 'Comfortable',
  // 四季除湿
  ALLTIMEDEHUMIDIFICATION: 'AllTimeDehumidification',
};
export const MODEVALUES = {
  AUTO: '0',
  COLD: '1',
  DEHUMIDIFICATION: '2',
  WIND: '3',
  HEAT: '4',
  AUTODEHUMIDIFICATION: '5',
  DEHUMIDIFICATION2: '6', //干爽除湿
  DEHUMIDIFICATION3: '7', //干燥运转
  FloorHeating: '16', //地暖
  FloorHeatingAndDehumidification: '17', //地暖除湿
  FloorHeatingAndHeat: '18', //地暖制热
  Purification: '19', //净化
  // 节能新风
  SavingPowerAndFreshAir: '12',
  // 智慧调湿
  AutolletRegular: '20',
  // 凉爽新风
  CoolFreshAir: '21',
  // 温暖新风
  WarmFreshAir: '22',
  // 自动除湿
  Auto_dehumidification_value: AUTO_DEHUMIDIFICATION_VALUE,
  // 四季除湿
  AllTimeDehumidification: '11',
  // 温湿双控
  Comfortable: '8',
};
// 退出除湿模式时自动切回温度tab的workMode值
export const DEHUMIDIFICATION_AUTO_SWITCH_TAB_VALUES = [
  AUTO_DEHUMIDIFICATION_VALUE,
  MODEVALUES.AllTimeDehumidification,
  MODEVALUES.Comfortable,
];
// 进入除湿模式时自动切换至湿度tab的workMode值
export const DEHUMIDIFICATION_HUMIDITY_SWITCH_VALUES = [
  AUTO_DEHUMIDIFICATION_VALUE,
  MODEVALUES.FloorHeatingAndDehumidification,
  MODEVALUES.AllTimeDehumidification,
];
// 湿度卡片展示实际湿度值（而非“关闭”）的workMode值集合
export const HUMIDITY_ACTIVE_WORK_MODE_VALUES = [
  AUTO_DEHUMIDIFICATION_VALUE,
  MODEVALUES.FloorHeatingAndDehumidification,
  MODEVALUES.AllTimeDehumidification,
  MODEVALUES.Comfortable,
];
