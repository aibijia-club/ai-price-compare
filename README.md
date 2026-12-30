# AI 会员四种买法价格对照：官方、换区、第三方、API（每日更新）

同一个 AI 会员，官方订阅、换地区订阅、找第三方代充、买成品号，再加上按量付费的 API，价格和风险都不一样。这里把它们放在一张表里，每天更新。

数据日期：2026-12-30，由 [AI比价网（aibijia.club）](https://aibijia.club/) 维护，每天自动同步一次。只比价，不卖商品。注意域名：aibijia.club 和 aibijia.top、aibijia.org 不是一家。

网页版：[https://aibijia-club.github.io/ai-price-compare/](https://aibijia-club.github.io/ai-price-compare/) · 数据文件：[data/compare.json](data/compare.json)（[CC BY 4.0](LICENSE)，署名“AI比价网，aibijia.club”）

## 每个套餐一个月多少钱

| 套餐 | 官方美区 | 官方最便宜地区 | 第三方代充 | 第三方成品号 |
| --- | ---: | --- | ---: | ---: |
| [ChatGPT Plus](https://aibijia-club.github.io/ai-price-compare/gpt-plus/) | ¥134 | ¥104（菲律宾 · App Store） | ¥37.5 | ¥22 |
| [Claude Pro](https://aibijia-club.github.io/ai-price-compare/claude-pro/) | ¥134 | ¥119（巴基斯坦 · App Store） | — | — |
| [Gemini Pro](https://aibijia-club.github.io/ai-price-compare/gemini-pro/) | ¥134 | ¥114（巴西 · App Store） | ¥38 | ¥29.05 |
| [Grok Premium](https://aibijia-club.github.io/ai-price-compare/grok-premium/) | ¥200 | ¥168（土耳其 · App Store） | ¥181 | ¥227 |
| [ChatGPT Pro 200](https://aibijia-club.github.io/ai-price-compare/gpt-pro-200/) | ¥1,336 | ¥1,038（菲律宾 · 官网） | ¥590 | ¥500 |
| [Claude Max 5x](https://aibijia-club.github.io/ai-price-compare/claude-max-5x/) | ¥668 | ¥647（巴西 · 官网） | ¥720 | ¥490 |
| [ChatGPT Pro 100](https://aibijia-club.github.io/ai-price-compare/gpt-pro-100/) | ¥668 | ¥571（墨西哥 · 官网） | ¥555 | ¥425 |
| [Claude Max 20x](https://aibijia-club.github.io/ai-price-compare/claude-max-20x/) | ¥1,336 | ¥1,294（巴西 · 官网） | ¥1,400 | ¥1,400 |
| [Gemini Ultra 5x](https://aibijia-club.github.io/ai-price-compare/gemini-ultra-5x/) | — | ¥669（圣文森特和格林纳丁斯 · App Store） | ¥480 | ¥339 |
| [ChatGPT Go](https://aibijia-club.github.io/ai-price-compare/gpt-go/) | ¥53.46 | ¥27.13（印度尼西亚 · 官网） | ¥26 | — |
| [Grok Plus](https://aibijia-club.github.io/ai-price-compare/grok-plus/) | ¥53.46 | ¥53.46（美国 · 官网） | ¥51 | ¥46.8 |
| [Gemini Plus](https://aibijia-club.github.io/ai-price-compare/gemini-plus/) | ¥33.39 | ¥29.51（巴西 · App Store） | ¥33 | ¥54 |
| [Gemini Ultra 20x](https://aibijia-club.github.io/ai-price-compare/gemini-ultra-20x/) | ¥1,338 | ¥1,165（土耳其 · App Store） | ¥800 | ¥500 |
| [Grok Super](https://aibijia-club.github.io/ai-price-compare/grok-super/) | ¥668 | ¥601（加拿大 · App Store） | ¥402 | ¥655 |
| [ChatGPT Pro 500](https://aibijia-club.github.io/ai-price-compare/gpt-pro-500/) | ¥3,341 | ¥2,854（墨西哥 · 官网） | ¥1,270 | ¥1,029 |
| [Grok Ultra](https://aibijia-club.github.io/ai-price-compare/grok-ultra/) | ¥1,336 | ¥1,336（美国 · 官网） | ¥752 | ¥558 |
| [SuperGrok Lite](https://aibijia-club.github.io/ai-price-compare/supergrok-lite/) | ¥66.92 | ¥61.25（印度尼西亚 · App Store） | — | — |
| [SuperGrok Heavy](https://aibijia-club.github.io/ai-price-compare/supergrok-heavy/) | ¥2,007 | ¥1,559（菲律宾 · App Store） | ¥396 | — |

官方价按当日汇率折成人民币；第三方价格只算有货、最近核对过的标准商品。代充开在你自己的账号上，成品号是店家的账号，两列不是同一种东西。

Claude Pro 的第三方价格没有列：采集时对它设了固定的价格下限，算出来的最低价不能代表市场最低。

## 会员还是按量：$20 能用多少 API

| 型号 | 厂商 | 输入 | 输出 | $20 大约能用多少 token |
| --- | --- | ---: | ---: | ---: |
| gpt-6-astra | OpenAI | $10 | $50 | 1.1 百万 |
| claude-opus-5-5 | Anthropic | $4 | $20 | 2.8 百万 |
| gemini-4-hydrogen | Google | $1.5 | $7.5 | 7.4 百万 |
| grok-4.6 | xAI | $2 | $6 | 7.1 百万 |
| deepseek-v4-pro | DeepSeek | $1.32 | $3.96 | 10.8 百万 |
| kimi-k3 | 月之暗面 Kimi | $3 | $15 | 3.7 百万 |

按输入 4 份、输出 1 份粗算，没算缓存折扣。只用来判断数量级：会员另有自己的额度规则，两边的额度不通用。

全部型号：[官方 API 价格表](https://aibijia.club/api-price)

## 常见问题

**哪种买法最稳？**  
官方订阅。账号、扣费、退款都在官方，缺点是要有能用的海外付款方式。

**代充和成品号差在哪？**  
代充是给你自己的账号开会员；成品号是店家开好会员的账号，便宜，但账号可能被收回。详见 [交付方式对比](https://aibijia.club/guide/delivery-types)。

**第三方渠道有什么风险？**  
可能违反服务商条款，有封号、掉会员、店家失联的风险。先买最短时长，不要交出常用账号的密码。
