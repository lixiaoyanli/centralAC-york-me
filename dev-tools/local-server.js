const os = require('os');

/**
 * 获取当前机器的ip地址
 */
function getIpAddress() {
  const interfaces = os.networkInterfaces();

  for (const dev in interfaces) {
    const iface = interfaces[dev];

    for (let i = 0; i < iface.length; i++) {
      const { family, address, internal } = iface[i];

      if (family === 'IPv4' && address !== '127.0.0.1' && !internal) {
        return address;
      }
    }
  }
}

module.exports = {
  getIpAddress,
};
