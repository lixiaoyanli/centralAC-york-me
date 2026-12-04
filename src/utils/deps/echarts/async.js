/* 异步引入 echarts */

async function getEcharts() {
  const echarts = (await import('./register')).default;
  console.log(echarts);

  return echarts;
}

export default getEcharts;
