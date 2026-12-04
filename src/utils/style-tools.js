import { reduce as $LoReduce, flattenDeep as $LoFlattenDeep } from 'lodash-es';
import { keepDecimal } from './tool';

export const DESIGN_PIXIL_WIDTH = 375;
export const DEFAULT_DECIMAL_PLACES = 5;

export function makeBgImageUrls(...urls) {
  urls = $LoFlattenDeep(urls);
  return $LoReduce(
    urls,
    (acc, url) => {
      if (acc) {
        return `${acc},url(${url})`;
      }
      return `url(${url})`;
    },
    '',
  );
}

export function makeBgImageString(...urls) {
  return `background-image:${makeBgImageUrls(urls)}`;
}

export function makeBgImageStyle(...urls) {
  return {
    backgroundImage: makeBgImageUrls(urls),
  };
}

export function getStylePixil(pixil) {
  return keepDecimal(pixil, DEFAULT_DECIMAL_PLACES);
}

export function getRealPixil(designPixil, designPixilWidth = DESIGN_PIXIL_WIDTH) {
  return keepDecimal((designPixil / designPixilWidth) * window.innerWidth, DEFAULT_DECIMAL_PLACES);
}
