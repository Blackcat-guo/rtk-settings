# RTK 省 Token · DSH Web 设置页

为 DSH Harness Web 界面提供的 RTK 设置页插件（Cordis bundle）。它把「运行情况」「版本选择与更新」等内容挂到 DSH 设置对话框的 `settings.section` 槽位，id `rtk`，order 90，标签「RTK 省 Token」。

> 这是 **Web 版**；dsh-go 手机 App 的原生面板版见 [`local-rtk`](https://github.com/Blackcat-guo/local-rtk)。两套界面指向同一个 `rtk` 二进制，互不影响。

## 功能

- 设置页展示 RTK 运行状态：本机安装状态、版本、节省 Token 统计（`rtk gain`），每 4 秒刷新一次，切回页面时立即刷新
- 版本选择与更新：列出可安装的版本，按固定 tag 安装或安装最新版
- 展示安装命令、官网链接与配置路径提示
- 服务端提供四条 API：`GET /rtk-plugin/state`、`GET /rtk-plugin/releases`、`POST /rtk-plugin/install`、`GET /rtk-plugin/gain`

## 安装

在宿主机上执行（需 danger-full-access 或相应授权）：

```sh
dsh plugin --profile web add /path/to/rtk-settings
```

或通过插件管理器的 `install_bundle` 安装本地绝对路径。安装后**重启引擎**（客户端资源受 immutable 缓存影响），再打开 Web GUI → 设置 → **RTK 省 Token**。

## 前置条件

- DSH `>=0.2.1-rc.2 <0.3.0-0`
- RTK CLI：`/usr/local/bin/rtk`，安装方式见 [rtk-ai/rtk](https://github.com/rtk-ai/rtk)

## 文件结构

- `index.js` — 宿主侧插件，注册 `webServer` 路由
- `client.js` — Web 客户端组件，注册 `settings.section:rtk:90` 槽位
- `cordis.patch.yml` — Cordis 装配
- `locale/{zh,en}.json` — 中英文文案
- `icon.svg` — 设置页图标
