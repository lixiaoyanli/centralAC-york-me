import { useGetFunctionViewDetail } from '@/hooks/useFiveDimensional/useFiveDimenalFunctions';
import { FUNCTION_STATE_RELATIONSHIP } from '@/constants/functionCode';

export default function useReadonlyFunction(functionCode, functionCodeReadonly) {
  // 模式状态
  const detailFV = useGetFunctionViewDetail(FUNCTION_STATE_RELATIONSHIP[functionCode], functionCode);
  const detailFV_readonly = useGetFunctionViewDetail(
    FUNCTION_STATE_RELATIONSHIP[functionCodeReadonly],
    functionCodeReadonly,
  );
  if (detailFV?.supported?.value) {
    return {
      isControlled: true,
      ...detailFV,
    };
  }
  return {
    isControlled: false,
    ...detailFV_readonly,
  };
}
