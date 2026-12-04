<template>
  <div>
    <component
      v-for="(item, index) in tiles"
      :is="TemperatureSlider"
      :model-function="tiles[index]?.actionInfo?.modelFunction"
      :key="index"
      :column-info="item"
    />
  </div>
</template>
<script setup>
import TemperatureSlider from './TemperatureSlider.vue';
import deviceFunctionAndComponents from '@/hooks/deviceFunctionAndComponents';
import useFiveDimensionalTiles from '@/hooks/useFiveDimensional';

const props = defineProps({
  columnInfo: {
    type: Object,
  },
});
const tilesComponents = deviceFunctionAndComponents(props.columnInfo?.tiles);
const tiles = useFiveDimensionalTiles(tilesComponents);
</script>
<style lang="less" scoped></style>
