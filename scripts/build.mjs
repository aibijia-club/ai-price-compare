/**
 * 从 AI比价网（https://aibijia.club）的公开 Markdown 页拉每天的快照：同一个 AI 套餐四种买法的价格对照。
 * GitHub Actions 每天跑一次；本地：SOURCE=http://127.0.0.1:3621 node scripts/build.mjs。不装依赖。
 */
import { mkdir, rm, writeFile } from 'node:fs/promises';
const SITE = 'https://aibijia.club';
const SOURCE = (process.env.SOURCE || SITE).replace(/\/+$/, '');
const [OWNER, REPO] = (process.env.GITHUB_REPOSITORY || 'aibijia-club/ai-price-compare').split('/');
const PAGES = `https://${OWNER.toLowerCase()}.github.io/${REPO}/`;
const get = async p => {
  const r = await fetch(SOURCE + p, { headers: { 'user-agent': `${REPO}-sync (+https://github.com/${OWNER}/${REPO})` }, signal: AbortSignal.timeout(60_000) });
  if (!r.ok) throw new Error(`${p}: HTTP ${r.status}`);
  return (await r.text()).replaceAll(SOURCE, SITE);
};
const table = (md, first, second) => {
  const L = md.split('\n'), i = L.findIndex(l => l.startsWith(`| ${first} | ${second}`));
  if (i < 0) return [];
  const cells = l => l.slice(1, -1).split('|').map(s => s.trim()), h = cells(L[i]), out = [];
  for (let k = i + 2; L[k]?.startsWith('|'); k++) { const c = cells(L[k]); out.push(Object.fromEntries(h.map((x, j) => [x, c[j]]))); }
  return out;
};
const usd = s => Number(String(s).replace(/[$,]/g, ''));
const home = await get('/md/index.md');
const rows = table(home, '套餐', '官方 · 美区').map(r => ({ name: r['套餐'], us: r['官方 · 美区'], low: r['官方 · 最便宜地区'], topup: r['卡网 · 代充'], account: r['卡网 · 成品号'], id: r['套餐页'].split('/').pop().replace('.md', '') }));
// 比美区官方价贵 3 倍以上的第三方报价多半是标错或另类商品，不列
const cny = s => Number(String(s).replace(/[¥,]/g, '').match(/^[\d.]+/)?.[0] ?? NaN);
for (const r of rows) for (const k of ['topup', 'account']) if (cny(r[k]) > 3 * cny(r.us === '—' ? r.low : r.us)) r[k] = '—';
// Claude Pro 采集时设了固定的价格下限，算出来的第三方最低价等于那条线，不能当行情，所以不列
const FLOORED = new Set(['claude-pro']);
for (const r of rows) if (FLOORED.has(r.id)) r.topup = r.account = '—';
const FLOOR_NOTE = 'Claude Pro 的第三方价格没有列：采集时对它设了固定的价格下限，算出来的最低价不能代表市场最低。';
const api = table(home, '型号', '厂商').map(r => ({ model: r['型号'], vendor: r['厂商'], input: usd(r['输入']), output: usd(r['输出']) }));
if (rows.length < 5 || api.length < 3) throw new Error('数据太少，不更新');
const day = new Date().toLocaleDateString('sv-SE', { timeZone: 'Asia/Shanghai' });
const front = (link, t, d) => ['---', ...(link ? [`permalink: ${link}`] : []), `title: ${JSON.stringify(t)}`, `description: ${JSON.stringify(d)}`, '---', ''].join('\n');
const url = p => `${PAGES}${p.id}/`;
const topics = [];
for (const p of rows) {
  const ways = table(await get(`/md/subscriptions/${p.id}.md`), '买法', '现在的价格');
  const cap = 3 * cny(p.us === '—' ? p.low : p.us);
  const kept = ways.filter(w => !(/卡网/.test(w['买法']) && cny(w['现在的价格']) > cap));
  if (FLOORED.has(p.id)) for (const w of kept) if (/卡网/.test(w['买法'])) w['现在的价格'] = '—';
  if (kept.length >= 4) topics.push({ ...p, ways: kept });
  await new Promise(r => setTimeout(r, 500));
}
if (topics.length < 5) throw new Error('套餐页太少，不更新');
const has = new Set(topics.map(t => t.id));
const main = ['| 套餐 | 官方美区 | 官方最便宜地区 | 第三方代充 | 第三方成品号 |', '| --- | ---: | --- | ---: | ---: |',
  ...rows.map(p => `| ${has.has(p.id) ? `[${p.name}](${url(p)})` : p.name} | ${p.us} | ${p.low} | ${p.topup} | ${p.account} |`)];
// 20 美元能买多少 token：输入 : 输出按 4 : 1，不算缓存折扣
const blended = m => 0.8 * m.input + 0.2 * m.output;
const apiTable = ['| 型号 | 厂商 | 输入 | 输出 | $20 大约能用多少 token |', '| --- | --- | ---: | ---: | ---: |',
  ...api.map(m => `| ${m.model} | ${m.vendor} | $${m.input} | $${m.output} | ${(20 / blended(m)).toFixed(1)} 百万 |`)];
const lead = [`同一个 AI 会员，官方订阅、换地区订阅、找第三方代充、买成品号，再加上按量付费的 API，价格和风险都不一样。这里把它们放在一张表里，每天更新。`, '',
  `数据日期：${day}，由 [AI比价网（aibijia.club）](${SITE}/) 维护，每天自动同步一次。只比价，不卖商品。注意域名：aibijia.club 和 aibijia.top、aibijia.org 不是一家。`, ''];
const note = ['官方价按当日汇率折成人民币；第三方价格只算有货、最近核对过的标准商品。代充开在你自己的账号上，成品号是店家的账号，两列不是同一种东西。', '', FLOOR_NOTE, ''];
const apiPart = ['## 会员还是按量：$20 能用多少 API', '', ...apiTable, '', '按输入 4 份、输出 1 份粗算，没算缓存折扣。只用来判断数量级：会员另有自己的额度规则，两边的额度不通用。', '', `全部型号：[官方 API 价格表](${SITE}/api-price)`, ''];
const faq = ['## 常见问题', '', '**哪种买法最稳？**  ', '官方订阅。账号、扣费、退款都在官方，缺点是要有能用的海外付款方式。', '',
  '**代充和成品号差在哪？**  ', `代充是给你自己的账号开会员；成品号是店家开好会员的账号，便宜，但账号可能被收回。详见 [交付方式对比](${SITE}/guide/delivery-types)。`, '',
  '**第三方渠道有什么风险？**  ', '可能违反服务商条款，有封号、掉会员、店家失联的风险。先买最短时长，不要交出常用账号的密码。', ''];
await mkdir('data', { recursive: true }); await rm('docs/plans', { recursive: true, force: true }); await mkdir('docs/plans', { recursive: true });
await writeFile('data/compare.json', JSON.stringify({ source: 'AI比价网（aibijia.club）', license: 'CC BY 4.0', date: day, plans: rows, api }, null, 2) + '\n');
await writeFile('README.md', ['# AI 会员四种买法价格对照：官方、换区、第三方、API（每日更新）', '', ...lead, `网页版：[${PAGES}](${PAGES}) · 数据文件：[data/compare.json](data/compare.json)（[CC BY 4.0](LICENSE)，署名“AI比价网，aibijia.club”）`, '', '## 每个套餐一个月多少钱', '', ...main, '', ...note, ...apiPart, ...faq].join('\n'));
await writeFile('docs/index.md', front('', `ChatGPT、Claude、Gemini 会员怎么买便宜？四种买法价格对照（${day}）`, `${rows.length} 个 AI 套餐的官方美区价、官方最便宜地区、第三方代充和成品号价格，附 $20 能用多少 API。数据来自 AI比价网（aibijia.club），每日更新。`) + ['# AI 会员四种买法价格对照（每日更新）', '', ...lead, '## 每个套餐一个月多少钱', '', ...main, '', ...note, ...apiPart, ...faq].join('\n'));
for (const p of topics) {
  const third = [p.topup !== '—' && `第三方代充 ${p.topup} 起`, p.account !== '—' && `成品号 ${p.account} 起`].filter(Boolean).join('，');
  const official = [p.us !== '—' && `官方美区 ${p.us}`, p.low !== '—' && `官方最便宜的地区 ${p.low}`].filter(Boolean).join('，');
  await writeFile(`docs/plans/${p.id}.md`, front(`/${p.id}/`, `${p.name} 哪种买法便宜？官方、换区、第三方和 API 对照（${day}）`, `${p.name} 每月：${official}${third ? `；${third}` : ''}。每日更新。`) + [`# ${p.name}：几种买法各多少钱`, '',
    `${day} 的价格：${official}${third ? `；${third}` : ''}。`, '', '| 买法 | 价格 | 会员在谁的账号上 | 适合谁 |', '| --- | --- | --- | --- |', ...p.ways.map(w => `| ${w['买法']} | ${w['现在的价格']} | ${w['会员在谁的账号上']} | ${w['适合谁']} |`), '',
    '官方价是官网和 App Store 的标价，部分地区另加税。第三方价格是有货标准商品的最低标价，最低的那条往往条件特殊，下单前看清质保。', '', ...(FLOORED.has(p.id) ? [FLOOR_NOTE, ''] : []),
    `每家的报价和库存：**[AI比价网 · ${p.name}](${SITE}/subscriptions/${p.id})**`, '', '## 其他套餐', '', topics.filter(q => q !== p).map(q => `[${q.name}](${url(q)})`).join(' · '), '', `[← 全部套餐对照](${PAGES})`, ''].join('\n'));
}
console.log(`ok ${day}：${rows.length} 个套餐，${topics.length} 个套餐页`);
