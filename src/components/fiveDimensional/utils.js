export const useHumidityInfo = (defaultValue) => {
  console.log(defaultValue);
  const onSuccess = ({ value, isOpenStatus, isOutOfRange, difference } = {}) => {
    console.log(value, isOpenStatus, isOutOfRange, difference);
  };
  return {
    onSuccess,
  };
};
