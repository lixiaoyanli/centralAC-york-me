# Spec Delta

## Purpose

扩展现有人感功能,支持智慧人感、风吹人、风避人三种新的智能控制模式,提升用户体验和智能化水平。

## ADDED Requirements

### Requirement: 智慧人感功能支持

系统应支持智慧人感功能(connector.device.function.SenseSwitch),根据人体状态及位置自动调节空调运行。

#### Scenario: 智慧人感功能开关控制

- **WHEN** 用户点击智慧人感开关
- **THEN** 系统切换智慧人感功能的开启/关闭状态,并记录操作日志

#### Scenario: 智慧人感功能状态展示

- **WHEN** 智慧人感功能开启
- **THEN** 状态区域显示"智慧人感运行中",人感组件中智慧人感开关为开启状态

#### Scenario: 智慧人感功能设备判断

- **WHEN** 设备支持智慧人感功能
- **THEN** 人感组件显示智慧人感功能卡片,并根据设备功能视图判断是否展示

### Requirement: 风吹人功能支持

系统应支持风吹人功能(connector.device.function.WindBlowHum),实现风向自动跟随人体位置。

#### Scenario: 风吹人功能开关控制

- **WHEN** 用户点击风吹人开关
- **THEN** 系统切换风吹人功能的开启/关闭状态,并记录操作日志(日志key: fcrk/fcrg)

#### Scenario: 风吹人功能状态展示

- **WHEN** 风吹人功能开启
- **THEN** 人感组件中风吹人开关为开启状态,风避人功能自动关闭(互斥关系)

#### Scenario: 风吹人功能设备判断

- **WHEN** 设备支持风吹人功能
- **THEN** 人感组件显示风吹人功能卡片,并根据设备功能视图判断是否展示

### Requirement: 风避人功能支持

系统应支持风避人功能(connector.device.function.WindShelterHum),实现风向自动避开人体位置。

#### Scenario: 风避人功能开关控制

- **WHEN** 用户点击风避人开关
- **THEN** 系统切换风避人功能的开启/关闭状态,并记录操作日志(日志key: fbrk/fbrg)

#### Scenario: 风避人功能状态展示

- **WHEN** 风避人功能开启
- **THEN** 人感组件中风避人开关为开启状态,风吹人功能自动关闭(互斥关系)

#### Scenario: 风避人功能设备判断

- **WHEN** 设备支持风避人功能
- **THEN** 人感组件显示风避人功能卡片,并根据设备功能视图判断是否展示

### Requirement: 人感功能互斥关系

系统应确保风吹人和风避人功能之间的互斥关系,同一时间只能开启其中一个功能。

#### Scenario: 开启风吹人时关闭风避人

- **WHEN** 用户开启风吹人功能,且风避人功能当前为开启状态
- **THEN** 系统自动关闭风避人功能,并开启风吹人功能

#### Scenario: 开启风避人时关闭风吹人

- **WHEN** 用户开启风避人功能,且风吹人功能当前为开启状态
- **THEN** 系统自动关闭风吹人功能,并开启风避人功能

### Requirement: 人感功能常量定义

系统应在常量文件中定义新的人感功能码,便于统一管理和维护。

#### Scenario: 人感功能码常量定义

- **WHEN** 开发者需要判断人感功能
- **THEN** 系统提供 `FUNCTION_CODE.SENSESWITCH`、`FUNCTION_CODE.WINDBLOWHUM`、`FUNCTION_CODE.WINDSHELTERHUM` 等常量

#### Scenario: 人感状态码常量定义

- **WHEN** 开发者需要获取人感状态
- **THEN** 系统提供 `STATE_CODE.SENSESWITCH`、`STATE_CODE.WINDBLOWHUM`、`STATE_CODE.WINDSHELTERHUM` 等常量
