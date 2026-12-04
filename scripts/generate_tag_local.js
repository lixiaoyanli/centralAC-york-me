require('dotenv').config();
const generateTag = require('./generate_tag');

const appVersion = process.env.VUE_APP_VERSION;
const zipName = process.env.ZIP_NAME || require('../package.json').name;
const outputDir = `dist/${appVersion}`;
const filename = `${zipName}_${appVersion}.zip`;

generateTag({
  outputDir,
  filename,
  prefix: `${zipName}_${appVersion}`,
});
