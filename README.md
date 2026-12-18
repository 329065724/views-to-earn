# views-to-earn

用 [Remotion](https://www.remotion.dev/) 复刻的竖屏动效短片「ATTENTION: Read Caption」：四段式数字增长叙事，纯黑白灰，全片静音。

- 规格：720×1280 / 30fps / 363 帧 / 12.1s
- Composition ID：`ViewsToEarn`
- 技术栈：remotion 4.0.548（精确版本）+ react 18.3.1 + typescript 5.7.2

## 分场结构（帧号 0 基）

| 段落 | 帧范围 | 画面 |
| --- | --- | --- |
| S1 | 0–66 | 暗场：5 张玻璃手机卡分层漂浮，顶部大号计数一路滚到 `10million+`，末尾亮斑扩成白色光球转场 |
| S2a | 66–112 | 白场：手部剪影 + 深灰球/币下落叠在掌心，灰字百万级计数滚动，整体左移淡出 |
| S2b | 112–208 | 白场：圆角卡 `Money` / `Result` 放大入镜、折线箭头、两道斜向光带、两侧金币堆与前景虚化币堆上升，末尾渐黑 |
| S3 | 208–309 | 暗场：24 瓣明暗风车转盘从底部升起并加速旋转，顶部指针与 ✓ 落位，右下人群剪影，末尾转盘左移出画 |
| S4 | 296–362 | 黑场：斜向光带扫过引出左右两片发光月牙弧，`CREATE` / `TO` / `EARN` 三行依次淡入，末尾衰减至全黑 |

## 运行

```bash
npm ci
npm run studio        # 打开 Remotion Studio 预览
npm run typecheck     # tsc --noEmit
npm run still         # 抽第 160 帧静帧到 out/frame.png
```

## 渲染

```bash
npm run render
# 等价于：
npx remotion render src/index.ts ViewsToEarn out/ViewsToEarn.mp4 --concurrency=6
```

成片为静音视频；如需配乐，请在后期按段落情绪单独混音（BGM 建议 -26 ~ -28 dB 并对 300 Hz–3 kHz 人声频段做避让）。

## 目录

```text
src/
  index.ts           入口（registerRoot）
  Root.tsx           注册 ViewsToEarn 合成（720×1280 / 30fps / 363 帧）
  theme.ts           画布尺寸、帧率时长、配色常量
  utils.ts           确定性工具函数（ramp / kf 等）
  Backdrop.tsx       颗粒噪点、四角污渍、暗角
  ViewsToEarn.tsx    总调度：各场挂载区间与层序
  S1.tsx / S2A.tsx / S2B.tsx / S3.tsx / S4.tsx   五段场景组件
public/
  textures/views-to-earn-noise.png   颗粒噪点贴图
```

## 实现说明

- **确定性渲染**：所有动画都是当前帧 `useCurrentFrame()` 的纯函数，只使用 `interpolate`、`spring` 与自写缓动，不使用 CSS animation / transition、`setTimeout`、`Date.now` 或未播种随机数。
- **纯代码图形**：卡片、金币、转盘、月牙弧、人物剪影全部由 SVG + CSS 渐变 + `feGaussianBlur` 等滤镜绘制，无外部图片依赖（颗粒贴图除外）。
- **字体**：使用系统无衬线字体栈 `Arial, Helvetica, 'Helvetica Neue', sans-serif`，不加载网络字体；不同系统上字形可能略有差异。
- **色彩**：全片黑白灰；仅 S1 暗场带极轻冷调。无音频轨。

## 许可

[MIT](./LICENSE)。Remotion 本身对个人及不超过 3 人的公司免费（含商用），更大组织请参阅 https://remotion.dev/license 。