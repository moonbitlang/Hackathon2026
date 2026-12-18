import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { createElement } from 'react';
import { renderToString } from 'react-dom/server';
import App, { registrationUrl, charterUrl } from '../.ssr/App.js';

const base = 'https://moonbitlang.github.io/Hackathon2026/';
const org = { '@type': 'Organization', name: 'MoonBit', url: 'https://www.moonbitlang.cn/' };
const series = { '@type': 'EventSeries', name: 'MoonBit 线上开源黑客松 2026–2027',
  url: base, organizer: org, image: base+'events/hackathon.jpg',
  description: '每月一期，个人或最多 3 人组队，用 MoonBit 和 AI 编程工具开发开源软件。',
  eventAttendanceMode: 'https://schema.org/OnlineEventAttendanceMode' };
const json = data => '<script type="application/ld+json">'+JSON.stringify({'@context':'https://schema.org',...data}).replaceAll('<','\\u003c')+'</script>';
const home = readFileSync('dist/index.html','utf8');
const root = '<div id="root"></div>';
if (!home.includes(root)) throw Error('Missing React root');
writeFileSync('dist/index.html',home.replace('</head>',json(series)+'</head>').replace(root,()=>'<div id="root">'+renderToString(createElement(App))+'</div>'));

const bj = 'beijing-2026-12-27/';
const dec = '2026-12/';
const luma = 'https://luma.com/pad7nm00';
const hall = '中国科学院软件研究所 · 中科院软件园区 5 号楼裙楼 4 层大报告厅';
const street = '中关村南四街 4 号';
const talks = [
 ['14:00','14:05','','开场介绍'],
 ['14:05','14:30','张宏波','MoonBit 1.0：首个为 AI 设计的编程语言及工具链'],
 ['14:30','14:55','张洪滨','RuyiAI：RISC-V 原生 AI 系统软件栈'],
 ['14:55','15:20','汪云海','Flint：面向 AI 时代的可视化语言'],
 ['15:20','15:30','','茶歇'],
 ['15:30','15:55','雷正宇','MoonBit365：新一代 AI 应用开发平台'],
 ['15:55','16:20','肖铭坤','MoonYacc 的新一代解析器后端'],
 ['16:20','16:30','','现场问答与交流']
];
const meetup = { '@type':'Event',name:'MoonBit 北京技术沙龙｜当 AI 开始编程，软件世界将如何改变？',
  startDate:'2026-12-27T14:00:00+08:00',endDate:'2026-12-27T16:30:00+08:00',
  organizer:org, eventStatus:'https://schema.org/EventScheduled',
  eventAttendanceMode:'https://schema.org/OfflineEventAttendanceMode',
  location:{'@type':'Place',name:hall,address:{'@type':'PostalAddress',streetAddress:street,addressLocality:'海淀区',addressRegion:'北京市',addressCountry:'CN'}},
  isAccessibleForFree:true,offers:{'@type':'Offer',price:0,priceCurrency:'CNY',url:luma},
  performer:talks.filter(t=>t[2]).map(t=>({'@type':'Person',name:t[2]})) };
const paths = [''];
function page(path,title,description,cover,schema,body) {
  const dir = 'events/'+path;
  const url = base+dir;
  const image = base+'events/'+cover;
  const up = path ? '../' : './';
  paths.push(dir);
  mkdirSync('dist/'+dir,{recursive:true});
  writeFileSync('dist/'+dir+'index.html',`<!doctype html>
<html lang="zh-CN"><head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${title}</title><meta name="description" content="${description}">
<link rel="canonical" href="${url}"><link rel="stylesheet" href="${up}site.css">
<link rel="icon" href="${up}../favicon.svg">
<meta property="og:type" content="website"><meta property="og:title" content="${title}">
<meta property="og:description" content="${description}"><meta property="og:image" content="${image}">
<meta property="og:url" content="${url}"><meta name="twitter:card" content="summary_large_image">
${json({...schema,url,description,image})}</head>
<body><header><a href="${up}"><img src="${up}../moonbit-logo.png" width="32" height="32" alt="">MoonBit <span>活动日历</span></a><a href="${up}../">黑客松官网 ↗</a></header>
<main>${body}</main><footer><a href="${up}">全部活动</a><a href="https://www.moonbitlang.cn/">MoonBit 官网 ↗</a></footer></body></html>`);
}
const bjTitle='2026 年 12 月 27 日北京 AI 编程线下沙龙｜MoonBit 北京技术沙龙';
const decTitle='2026 年 12 月 MoonBit 线上开源黑客松｜报名、项目支持与验收';
page(bj,bjTitle,'12 月 27 日周日 14:00–16:30，北京海淀中科院软件所免费技术沙龙。五场分享涵盖 MoonBit 1.0、RISC-V、数据可视化、AI 应用和解析器开发。','beijing.png',meetup,`
<section class="hero"><div><small>北京 · 海淀　/　免费线下活动</small>
<h1>MoonBit 北京技术沙龙</h1>
<p>当 AI 开始编程，软件世界将如何改变？</p>
<b>2026 年 12 月 27 日（周日）<br>14:00–16:30 · 北京时间</b>
<p>北京市海淀区${street}<br>${hall}</p>
<a class="cta" href="${luma}">在 Luma 免费报名 ↗</a></div>
<a href="../beijing-agenda.png" aria-label="放大查看完整议程海报"><img src="../beijing.png" alt="当 AI 开始编程，软件世界将如何改变？北京技术沙龙"></a></section>
<section><small>12 / 27　·　北京线下 Meetup</small><h2>五场分享，现场问答</h2>
<p>当 AI 写下第一行代码，编程语言和工具链要提供哪些支持？从 RISC-V 系统软件到可视化语言，五位讲者将分享各自的做法。欢迎带上你在开发中遇到的问题。</p>
<ol>${talks.map(([a,b,n,t])=>`<li><time>${a}–${b}</time><div>${n?'<strong>'+n+'</strong>':''}${t}</div></li>`).join('')}</ol>
<div class="actions"><a class="cta" href="${luma}">免费报名 ↗</a><a href="../beijing-agenda.png">查看嘉宾海报 ↗</a></div></section>
<aside>想在线上动手做项目？ <a href="../${dec}">参加 MoonBit 十二月黑客松 →</a></aside>`);
page(dec,decTitle,'线上参赛，个人或最多 3 人组队。十二月赛初审通过后发价值 300 元的 MoonBit365 Token，通过项目验收再获 500 元现金。','hackathon.jpg',
 {'@type':'WebPage',name:decTitle,about:series},`
<section class="hero"><div><small>2026 年 12 月　/　线上开源赛</small>
<h1>MoonBit 黑客松<br>十二月赛</h1>
<p>用 MoonBit 和 AI 编程工具，做一个解决真实问题的开源项目。可独立参赛，也可组队，每队最多 3 人。</p>
<div class="actions"><a class="cta" href="${registrationUrl}">飞书报名 ↗</a><a href="${charterUrl}">赛事章程 ↗</a></div>
<p class="note">报名和验收截止时间以当期官方通知为准。</p></div><img src="../hackathon.jpg" alt="MoonBit 线上开源黑客松，每月一期"></section>
<section><small>十二月赛　/　项目支持</small><h2>通过初审和验收，分别能获得什么？</h2>
<div class="pair"><article><h3>价值 300 元的 Token</h3>初审通过后的第二天发放 MoonBit365 Token，用于项目开发。</article><article><h3>500 元现金</h3>开发完成并通过本期项目验收后发放。</article></div>
<h3>72,000 元是如何计算的？</h3><p>季度、半年度、年度一等奖分别为 12,000 元、24,000 元和 36,000 元。三次评选相互独立，各获一次一等奖可累计获得 72,000 元，团队奖金由成员均分。</p>
<p>已报名成功的参赛者可推荐他人。被推荐人申报时填写推荐人的 GitHub ID，报名成功并经审核确认后，推荐人每人次获 50 元，最多计 5 人。</p></section>
<section><h2>从报名到验收</h2><ol>
<li><time>01　报名</time><div>提交飞书报名表，<b>加入赛事交流群并将群昵称改为 GitHub ID</b>，以免影响奖金发放。<a href="../../wechat-event-group-qr.png">查看入群二维码 ↗</a></div></li>
<li><time>02　开发</time><div>在公开仓库持续提交代码。原创、移植和已有项目均可参与。移植须注明来源和许可证，已有项目须有当期实质新增工作。</div></li>
<li><time>03　验收</time><div>以 MoonBit 为主要实现语言，提供 README、可运行示例和必要测试，并保留可追溯的提交记录。</div></li></ol>
<a class="cta" href="../../">查看完整赛制与季度获奖名单 →</a></section>
<aside>想和开发者面对面交流？ <a href="../${bj}">12 月 27 日北京技术沙龙 →</a></aside>`);
page('','MoonBit 活动日历｜线下技术沙龙与线上开源黑客松','查找 MoonBit 开发者活动，了解北京线下技术分享和线上开源黑客松的日程、报名方式与奖励。','beijing.png',
 {'@type':'CollectionPage',name:'MoonBit 活动日历',hasPart:[bj,dec].map(path=>({'@type':'WebPage',url:base+'events/'+path}))},`
<section class="hub"><small>MOONBIT　/　2026.12</small><h1>开发者活动日历</h1>
<div class="pair"><a href="${bj}"><img src="beijing.png" alt=""><article><small>12 月 27 日　·　北京海淀</small><h2>北京 AI 编程技术沙龙</h2><p>中科院软件所 · 14:00–16:30</p>查看议程与免费报名 →</article></a>
<a href="${dec}"><img src="hackathon.jpg" alt=""><article><small>十二月赛　·　线上</small><h2>MoonBit 开源黑客松</h2><p>个人或最多 3 人组队 · 每月一期</p>查看奖励与参赛方式 →</article></a></div></section>`);
writeFileSync('dist/sitemap.xml','<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'+paths.map(p=>'<url><loc>'+base+p+'</loc></url>').join('\n')+'\n</urlset>\n');
