import CryptoJS from 'crypto-js';
// 密钥
const key = CryptoJS.enc.Utf8.parse('4wLgPX7h2cc9bnXmrfP1GRZXiaoHGX6O');
// 偏移量
const iv = CryptoJS.enc.Utf8.parse('rUzKqj5QfiXSO5uP');

// 加密
export const encrypt = (word) => {
  // const encodeWord = encodeURI(word);
  const srcs = CryptoJS.enc.Utf8.parse(word);
  const encrypted = CryptoJS.AES.encrypt(srcs, key, {
    iv: iv,
    mode: CryptoJS.mode.CBC,
    padding: CryptoJS.pad.Pkcs7,
  });
  const encryptedWord = CryptoJS.enc.Base64.stringify(encrypted.ciphertext);
  return encryptedWord;
};

// 解密
export const decrypt = (word) => {
  try {
    const base64Word = CryptoJS.enc.Base64.parse(word);
    const srcs = CryptoJS.enc.Base64.stringify(base64Word);
    const decrypted = CryptoJS.AES.decrypt(srcs, key, {
      iv: iv,
      mode: CryptoJS.mode.CBC,
      padding: CryptoJS.pad.Pkcs7,
    });
    const decryptedStr = CryptoJS.enc.Utf8.stringify(decrypted);
    // const decodeWord = decodeURI(decryptedStr);
    return decryptedStr.toString();
  } catch (error) {
    console.log(`decrypt failed：${error}`);
    return '';
  }
};
