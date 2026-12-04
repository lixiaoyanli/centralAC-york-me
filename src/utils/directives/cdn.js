const CDN_PRODUCTION = window.APP_CONFIG.VUE_APP_STATIC_FILE_PATH;
const CDN_SIT = window.APP_CONFIG.VUE_APP_STATIC_TEST_FILE_PATH;

function concatUrlPath(path, baseUrl = '') {
  if (!path) {
    return baseUrl;
  }
  if (baseUrl) {
    if (path[0] === '/') {
      path = path.slice(1);
    }
    if (baseUrl[baseUrl.length - 1] === '/') {
      baseUrl = baseUrl.slice(0, -1);
    }
    return `${baseUrl}/${path}`;
  }
  return path;
}

export function useSitCdn(path) {
  return concatUrlPath(path || '', CDN_SIT);
}

export function useCdn(path) {
  return concatUrlPath(path || '', CDN_PRODUCTION);
}

export function vCdn(el, binding) {
  if (binding?.modifiers.sit) {
    el.src = useSitCdn(binding.value || '');
  } else {
    el.src = useCdn(binding.value || '');
  }
}
