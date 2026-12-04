const fs = require('node:fs');
const crypto = require('node:crypto');
const path = require('node:path');

const sha256 = crypto.createHash('sha256');
const md5 = crypto.createHash('md5');

async function calc(filepath) {
  const fsStream = fs.createReadStream(filepath);
  return new Promise((resolve, reject) => {
    fsStream.on('readable', () => {
      const data = fsStream.read();
      if (data) {
        sha256.update(data);
        md5.update(data);
      } else {
        // 数据接收完毕后，输出hash值
        resolve({
          filepath,
          md5: md5.digest('hex'),
          sha256: sha256.digest('hex'),
        });
      }
    });
    fsStream.on('error', reject);
  });
}

async function generateTag({ outputDir = '', filename, prefix = '' }) {
  try {
    if (!filename) {
      throw new Error('no filename');
    }
    const filepath = path.resolve(outputDir, filename);
    console.log(filepath);
    if (!fs.existsSync(filepath)) {
      throw new Error('no such file');
    }
    const result = await calc(filepath);
    // console.log(result, prefix);
    fs.writeFileSync(path.resolve(outputDir, `${prefix}-sha256.txt`), result.sha256);
    fs.writeFileSync(path.resolve(outputDir, `${prefix}-md5.txt`), result.md5);
    fs.writeFileSync(path.resolve(outputDir, `${prefix}-time.txt`), new Date().toISOString());
    return true;
  } catch (error) {
    console.warn(error);
    return false;
  }
}

module.exports = generateTag;
