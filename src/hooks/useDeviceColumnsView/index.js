import { forEach as $LoForEach } from 'lodash-es';
import { useStore } from '../vueApi';
import { COLUMN_TYPE, TYPE_CODE, findTemplateById } from './utils';

const SHOWBUTTON_COLUMN_TEMPLATEIDS = ['5705', '5712', '5714', '5039', '7005', '7055', '7105', '7125', '7126-york', '7128'];
export default function useDeviceColumnsView() {
  const store = useStore();
  const columns = store.state.deviceColumns?.columns;
  const deviceFunctions = store.state.deviceFunctions;
  console.log('columns', columns);
  console.log('deviceFunctions', deviceFunctions);

  const columnsView = {
    topColumns: [],
    bottomColumns: [],
    showBottom: false,
    showTop: false,
  };
  try {
    $LoForEach(columns, (column) => {
      const templateColumn = findTemplateById(column.templateId);
      if (!templateColumn) {
        console.error(`no such templateId ${column.templateId} in known columns views`);
        return;
      }

      const columnType = column.columnType;
      // 常规栏目
      if (columnType === COLUMN_TYPE.REGULAR_COLUMN) {
        const convertedTiles = column?.tiles.filter((ele) => {
          if (ele.typeCode === TYPE_CODE.MODEL_FUNCTION) {
            const modelFunction = ele.actionInfo.modelFunction;
            // 此处编排列表中modelFunction可能包含只读与可控制
            // 对应多个功能视图的情况
            const modelFunctionList = modelFunction.split(',') || [];

            // 先尝试精确匹配
            let functionView = deviceFunctions.functions.find((item) => modelFunctionList.includes(item.code));

            // 如果精确匹配失败，尝试模糊匹配（处理独立风向控制）
            if (!functionView) {
              functionView = deviceFunctions.functions.find((item) => {
                return modelFunctionList.some((configCode) => {
                  // 处理独立上下风向：配置码可能是 UpDownWind.Direction.Hitachi1，设备码是 UpDownWindAngle.Hitachi1.Independent
                  if (configCode.includes('UpDownWind') && item.code?.includes('UpDownWindAngle')) {
                    const configHitachiVersion = configCode.match(/Hitachi\d/)?.[0];
                    const deviceHitachiVersion = item.code.match(/Hitachi\d/)?.[0];
                    const matched =
                      configHitachiVersion && deviceHitachiVersion && configHitachiVersion === deviceHitachiVersion;
                    return matched;
                  }

                  // 处理独立左右风向：配置码可能是 LeftRightWindAngle.Hitachi1，设备码是 LeftRightWindAngle.Hitachi1.Independent
                  if (configCode.includes('LeftRightWindAngle') && item.code?.includes('LeftRightWindAngle')) {
                    const configHitachiVersion = configCode.match(/Hitachi\d/)?.[0];
                    const deviceHitachiVersion = item.code.match(/Hitachi\d/)?.[0];
                    const matched =
                      configHitachiVersion && deviceHitachiVersion && configHitachiVersion === deviceHitachiVersion;
                    return matched;
                  }

                  return false;
                });
              });
            }

            // 判断功能视图中是否有对应的function, 睡眠曲线锁定展示
            if (!functionView) {
              console.warn(`no such code ${modelFunction} in function views`);
              return false;
            }
            return true;
          } else if (ele.typeCode === TYPE_CODE.JUMP_LINK_URL) {
            // TODO 链接 AWE临时写死，应市删除
            return ele.actionInfo.jumpLinkUrl === 'abc';
          } else if (ele.typeCode === TYPE_CODE.FUNCTION_ENUM) {
            const modelCombFunction = ele.actionInfo.modelCombFunction;
            let modelCombFunctionList = [];
            // 首次json数据后操作
            if (typeof modelCombFunction === 'string') {
              modelCombFunctionList = JSON.parse(modelCombFunction);
              ele.actionInfo.modelCombFunction = modelCombFunctionList;
            } else {
              modelCombFunctionList = modelCombFunction;
            }
            const functionView = deviceFunctions.functions.find((item) => {
              return modelCombFunctionList.find((val) => val.function === item.code);
            });
            if (!functionView) {
              console.warn(`no such code ${modelCombFunction} in function views`);
              return false;
            }
            return true;
          } else if (ele.typeCode === TYPE_CODE.FUNCTION_STATE) {
            const modelCombFunction = ele.actionInfo.modelCombFunction;
            let modelCombFunctionList = [];
            // 首次json数据后操作
            if (typeof modelCombFunction === 'string') {
              modelCombFunctionList = JSON.parse(modelCombFunction);
              ele.actionInfo.modelCombFunction = modelCombFunctionList;
            } else {
              modelCombFunctionList = modelCombFunction;
            }
            const functionView = deviceFunctions.functions.find((item) => {
              return modelCombFunctionList.find((val) => {
                const states = item.states.map((i) => {
                  return i.code;
                });
                return val.function === item.code && states.includes(val.subFunction);
              });
            });
            // console.log(functionView)
            if (!functionView) {
              console.warn(`no such code ${modelCombFunction} in function views`);
              return false;
            }
            return true;
          }
        });
        column.tiles = convertedTiles;
        if (column.tiles.length == 0) {
          return;
        }
      }

      if (!columnsView.showBottom) {
        columnsView.showBottom = SHOWBUTTON_COLUMN_TEMPLATEIDS.includes(column.templateId);
      }
      if (columnsView.showBottom) {
        columnsView.bottomColumns.push({ ...templateColumn, ...column });
      } else {
        columnsView.topColumns.push({ ...templateColumn, ...column });
      }
    });
  } catch (error) {
    //
    // console.log(error)
  }
  columnsView.showTop = columnsView.topColumns.length > 0;

  return columnsView;
}
