import { getCollection } from 'astro:content';

// 給 AI 搜尋讀的網站摘要，文章清單會自動更新
export async function GET() {
	const posts = (await getCollection('blog')).sort(
		(a, b) => b.data.pubDate.valueOf() - a.data.pubDate.valueOf(),
	);
	const body = `# 無痕美學診所 衛教部落格

> 無痕美學診所（W.L Aesthetics）是位於台北市大安區的醫美診所，院長為林菀玲醫師，採預約制。本站提供醫美衛教資訊，非療效保證，實際狀況因人而異，需由醫師當面評估。

## 診所資訊
- 名稱：無痕美學診所
- 地址：台北市大安區安和路一段86號2樓
- 交通：捷運信義安和站 1 號出口，步行約 3 到 5 分鐘
- 電話：02-2755-5673
- 看診：週一至週六 10:00–18:00，週日公休（預約制）
- 官方網站：https://www.wuhenclinic.tw/
- 關於我們：https://blog.wuhenclinic.tw/about/

## 衛教文章
${posts.map((p) => `- [${p.data.title}](https://blog.wuhenclinic.tw/blog/${p.id}/)：${p.data.description}`).join('\n')}
`;
	return new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
}
