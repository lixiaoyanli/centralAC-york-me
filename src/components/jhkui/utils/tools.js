export const DESIGN_PIXIL_WIDTH = 375;
export const DEFAULT_DECIMAL_PLACES = 5;

export function keepDecimal(number, decimalPlaces = 2) {
  return parseFloat(Number(number).toFixed(decimalPlaces));
}

export function getRealPixel(designPixil, designPixilWidth = DESIGN_PIXIL_WIDTH, windowWidth) {
  return keepDecimal((designPixil / designPixilWidth) * (windowWidth || window.innerWidth), DEFAULT_DECIMAL_PLACES);
}
