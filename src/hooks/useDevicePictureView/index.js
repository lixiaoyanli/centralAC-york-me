import { useGetFunctionViewDetail } from '@/hooks/useFiveDimensional/useFiveDimenalFunctions';
import { computed } from 'vue';
import store from '@/store';

const appearance = computed(() => {
  return store.getters.appearance || '1';
});

const powerStatus = computed(() => {
  return store.state.deviceStatus?.powerStatus || '0';
});

const getFirstSupported = (supportedArray) => {
  const supportedArrayStatus = supportedArray
    .map((item) => {
      const { status: status } = useGetFunctionViewDetail(item.stateCode, item.functionCode);
      if (status?.value) {
        return {
          ...item,
          status,
        };
      }
    })
    .filter((_) => _);
  const firstSupported = computed(() => {
    return supportedArrayStatus.find((item) => {
      return item.statusOptions.includes(item?.status?.value);
    });
  });
  return firstSupported;
};
/**
 * 获取资源维度信息
 * @param { supportedArray, actionPic, resourceType }
 * supportedArray: Array,支持的列表，用于根据状态动态展示
 * actionPic: Number,是否用来制作精灵图,1-是、2-不是
 * resourceType: Number,资源类型，1-图片，2-动图，3-视频，4-文本
 * @returns 返回资源维度信息{}
 * 1. 无精灵图：根据appearance、powerStatus两个资源维度，比如：
 * 柜机关机：返回{ appearance: '1', powerStatus: '0' }
 * 2. 有精灵图：根据appearance、actionPic、workMode三个资源维度，比如：
 * 柜机制冷静图：返回{ appearance: '1', actionPic: '2', workMode: '2' }
 * 柜机制冷精灵图：返回{ appearance: '1', actionPic: '1', workMode: '2' }
 */
export default function getResourceDimensions({ supportedArray, actionPic, resourceType = 1 } = {}) {
  const firstSupported = getFirstSupported(supportedArray);

  const powerStatusItem = computed(() => {
    if (firstSupported.value?.stateCode !== 'powerStatus' && firstSupported.value?.isSuportPowerStatus) {
      return { powerStatus: powerStatus.value };
    }
    return {};
  });
  if (resourceType === 1 && firstSupported?.value?.stateCode && firstSupported?.value?.status.value) {
    if (firstSupported?.value?.hasActionPic) {
      return {
        appearance: appearance.value,
        ...powerStatusItem.value,
        [firstSupported?.value?.stateCode]: firstSupported?.value?.status.value,
        actionPic: actionPic,
      };
    }
    return {
      appearance: appearance.value,
      ...powerStatusItem.value,
      [firstSupported?.value?.stateCode]: firstSupported?.value?.status.value,
    };
  }
  return {};
}
