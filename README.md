# 三猫桌宠

贝果、八百和肥仔的 macOS 桌宠。打开应用默认显示贝果。右键点击桌宠，在「外观」里可以切换角色。

## 安装

1. 从 [GitHub Releases](https://github.com/lrwin-zhou/three-cats-desktop-pet/releases/latest) 下载 `ThreeCatsPet-1.0.0-macOS-arm64.zip`，适用于 Apple 芯片 Mac。
2. 解压，把「三猫桌宠.app」拖到「应用程序」，然后打开。安装包使用本地签名，未做 Apple 公证。
3. 若打字或移动鼠标时桌宠没有反应，在「系统设置」→「隐私与安全性」中检查「辅助功能」和「输入监控」，为「三猫桌宠」授权。退出并重新打开应用。也可以用右键菜单「系统」里的键盘监听与权限诊断。[Apple 输入监控说明](https://support.apple.com/zh-cn/guide/mac-help/mchl4cedafb6/mac)

## 使用

- 打字时桌宠会敲键，键盘高亮对应键位并弹出键名。鼠标移动、点击和滚动时也会联动。
- 键鼠闲置 5 秒会闭眼休息，再次输入会睁眼。
- 拖动桌宠可移动，在右键菜单「外观」中可调整尺寸和透明度，在「系统」中可重置位置和切换置顶。
- 从状态栏的「陪伴与互动」可调整键鼠音效。右键菜单底部可退出。

三猫桌宠使用独立的应用标识和本地设置目录，可与嗡嗡桌宠并存。

## 从源码构建

准备 Node.js、Rust 和 [Tauri 的 macOS 构建依赖](https://v2.tauri.app/start/prerequisites/)，然后执行以下命令。

```sh
npm ci
npm run tauri:build -- --bundles app
```

应用位于 `src-tauri/target/release/bundle/macos/`。

桌宠渲染和键鼠联动基于 [KuroCat](https://github.com/qianyiai/KuroCat)。本项目保留上游 [MIT 许可证](LICENSE)。
