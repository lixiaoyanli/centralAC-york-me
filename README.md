# basevue

## Project setup

```
npm install
```

### Compiles and hot-reloads for development

```
npm run serve
```

### Compiles and minifies for production

```
npm run build
```

### Lints and fixes files

```
npm run lint
```

### Customize configuration

See [Configuration Reference](https://cli.vuejs.org/config/).

1. 提供 corejs 按需引入
   corejs 已经是按需引入

2. 引入 normallize.css / app.css 评审过后放通用的
   已经引入 normallize.css

3. .eslintConfig .browserslist .babel 单独配置文件
   已单独配置

4. vue.config.js 里增加版本号，版本号的管理规则,
   通过 .env 管理

5. 开发环境、生产环境配置 （.env）
   使用 .env 配置
   生产环境覆盖 ： .env.production
   开发环境覆盖 ： .env.development
   新增 nodemon 监听配置项，自动重启本地服务

6. webpack 配置项
   新增了 alias
   新增了 lodash 转化
   新增 html 压缩配置

7. 按需引入的转换器（阿里）：vant
   babel 中使用 babel-plugin-import 转化 vant

8. jsconfig.js 配置通用路径
   优化 alias 配置完成

9. request.js 中 token 的获取方式优化：异步方法获取；config.data.useJson 数据优化

10. nativeRequest.js 整理用的全量（冰洗空），异步请求

11. Device.js: 更换为物模型

12. 防止跳变需要优化，考虑空调用预状态的情况（不建议使用预状态）

13. store 优化：全局，部分引入; deviceInfo 补充

14. Native 接口、物模型待确认

15. 异步加载
    完成 vconsole
    完成 echarts
