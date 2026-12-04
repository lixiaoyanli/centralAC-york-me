export function removeHTMLTags(str) {
  // 先将<br/>替换为一个不常用的字符串
  str = str.replace(/<br\/?>/gi, '__BR__');
  // 移除所有的HTML标签以及标签内部的内容
  str = str.replace(/<[^>]*>.*?<\/[^>]*>/g, '');
  // 移除所有的不完整的HTML标签
  str = str.replace(/<[^>]*>/g, '');
  // 再将__BR__替换回<br/>
  str = str.replace(/__BR__/g, '<br/>');
  return str;
}
export function removeQuotes(str) {
  if (
    // eslint-disable-next-line quotes
    (str[0] === "'" && str[str.length - 1] === "'") ||
    (str[0] === '"' && str[str.length - 1] === '"')
  ) {
    return str.slice(1, -1);
  }
  return str;
}
