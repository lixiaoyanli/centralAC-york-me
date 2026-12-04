import { throttle as $LoThrottle } from 'lodash-es';

const DEFAULT_OPTIONS = {
  leading: true,
  trailing: false,
};
export const useThrottle = (fun, time = 1000, options = DEFAULT_OPTIONS) => {
  return $LoThrottle(fun, time, options);
};
