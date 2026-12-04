export function safeDecodeURIComponent(encodedString) {
  try {
    return decodeURIComponent(encodedString);
  } catch (error) {
    return encodedString;
  }
}

export function parseSearch(search) {
  if (!search) {
    return {};
  }
  if (search[0] === '?') {
    search = search.slice(1);
  }
  if (!search) {
    return {};
  }
  const pairs = search.split('&');
  return pairs.reduce((query, pair) => {
    const [key = '', value = ''] = pair.split('=').map((encodedString) => {
      return safeDecodeURIComponent(encodedString);
    });
    query[key] = value;
    return query;
  }, {});
}

export function parseUrl(url) {
  const [path = '', search = ''] = url.split('?');
  return {
    purePath: path,
    query: search.split('&').reduce((acc, kvPair) => {
      const [key, value] = kvPair.split('=').map((str) => {
        return safeDecodeURIComponent(str) || '';
      });
      if (key && value) {
        acc[key] = value;
      }
      return acc;
    }, {}),
  };
}

export function encodeUrlQuery(data) {
  if (!data) {
    return '';
  }
  const search = Object.keys(data)
    .map((key) => {
      return `${encodeURIComponent(key)}=${encodeURIComponent(data[key])}`;
    })
    .join('&');
  return search ? `?${search}` : '';
}

export function concatUrlPath(path, baseUrl = '') {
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
