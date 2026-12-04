import { JHKDialogCmd } from '@/components/jhkui';
import { execute } from '@/utils/Device/control';
import { IS_EXECUTE } from '@/constants/constants';
import store from '@/store';
const noop = () => {};
export const checkPowerOffConfirm = ({ onSuccess = noop, onError = noop } = {}) => {
  let deviceName = '空调';
  if (store.getters.isFreshairsystemCentral) {
    deviceName = '新风机';
  } else if (store.getters.isWaterModule) {
    deviceName = '设备';
  }
  const message = `${deviceName}已关机，请先开机后再次开启此功能。`;

  JHKDialogCmd.confirm({
    message,
    confirmButtonText: '仅开机',
    showCancelButton: true,
    cancelButtonText: '取消',
    brandTheme: 'york',
  })
    .then(() => {
      onSuccess();
    })
    .catch(() => {
      onError();
    });
};
export function controlPower(funObj = {}) {
  checkPowerOffConfirm({
    onSuccess() {
      // 发送开机指令
      const actions = [
        {
          command: 'connector.device.command.Power',
          params: {
            onAndOff: {
              value: '1',
            },
          },
        },
      ];
      execute(actions, IS_EXECUTE);
      store.commit('setDeviceStatusItem', {
        code: 'powerStatus',
        value: '1',
      });
    },
    ...funObj,
  });
}
