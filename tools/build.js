// Builds index.html, hi/ and mr/ from strings.js.  Run: node tools/build.js
const fs=require('fs'),path=require('path');
const S=require('./strings.js'),art=fs.readFileSync(__dirname+'/art.svg','utf8');
const out=path.join(__dirname,'..'),URL='https://tally.kalyancommunication.com/',MAIN='https://www.kalyancommunication.com/',PH='919326170084';
const L=['en','hi','mr'],names=['English','हिन्दी','मराठी'];
const esc=s=>s.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/"/g,'&quot;');
const prices=[['rBuy',[['life',22500,67500]]],['rRent',[['m1',750,2250],['m3',2138,6413],['m12',8100,24300]]],['rTss',[['y1',4500,13500],['y2',8100,24300]]]];
const icoCall='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6.5 3h3l1.7 5-2.2 1.7a13 13 0 0 0 5.300 5.300L16 12.800l5 1.700v3A3.500 3.500 0 0 1 17.500 21 14.500 14.500 0 0 1 3 6.500 3.500 3.500 0 0 1 6.500 3z" fill="currentColor"/></svg>';
const icoChat='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2.5a9.500 9.500 0 0 0-8.200 14.300L2.500 21.500l4.800-1.300A9.500 9.500 0 1 0 12 2.500z" fill="currentColor"/><path d="M8 10h8M8 14h5" stroke="var(--hole,#fff)" stroke-width="1.8" stroke-linecap="round"/></svg>';
L.forEach((lang,n)=>{
 const t=a=>esc((typeof a==='string'?S[a]:a)[n]),up=n?'../':'',site=MAIN+(n?lang+'/':'');
 const wa=x=>`https://wa.me/${PH}?text=${encodeURIComponent(S.hello[n]+x)}`;
 const inr=x=>'₹'+x.toLocaleString('en-IN');
 const group=g=>`<div class="group"><h3>${t(g)}</h3><ul>${S.services[g].map(([a,b])=>`<li><a href="#contact" data-need="${t(a)}"><b>${t(a)}</b><span>${t(b)}</span></a></li>`).join('')}</ul></div>`;
 const opts=['g1','g2','g3'].map(g=>`<optgroup label="${t(g)}">${S.services[g].map(([a])=>`<option>${t(a)}</option>`).join('')}</optgroup>`).join('')+`<option>${t('other')}</option>`;
 const rel=i=>n===i?(i?'./index.html':'./index.html'):up+(i?L[i]+'/':'')+'index.html';
 const ld={"@context":"https://schema.org","@graph":[
  {"@type":"LocalBusiness","@id":MAIN+"#business",name:"Kalyan Communication",url:MAIN,foundingDate:"2000",telephone:"+"+PH,email:"info@kalyancommunication.com",address:{"@type":"PostalAddress",streetAddress:"242, NH753, Tirora Road, Kudwa",addressLocality:"Gondia",addressRegion:"Maharashtra",postalCode:"441614",addressCountry:"IN"},openingHours:"Mo-Sa 11:00-20:00"},
  {"@type":"Service",name:S.title[n].split(' | ')[0],provider:{"@id":MAIN+"#business"},areaServed:"IN",url:URL+(n?lang+'/':'')},
  {"@type":"FAQPage",mainEntity:S.faq.map(([q,a])=>({"@type":"Question",name:q[n],acceptedAnswer:{"@type":"Answer",text:a[n]}}))}]};
 const html=`<!DOCTYPE html>
<html lang="${lang}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${t('title')}</title>
<meta name="claude:search" content="Website for Kalyan Communication's Tally sales and service. Visitors read it in English, Hindi or Marathi, see TallyPrime services, compare Silver and Gold prices with or without GST, and send an enquiry on WhatsApp. Corporate white and deep blue style with a laptop illustration.">
<meta name="description" content="${t('desc')}">
<meta name="theme-color" content="#0b2a6b">
<link rel="canonical" href="${URL+(n?lang+'/':'')}">
${L.map((l,i)=>`<link rel="alternate" hreflang="${l}" href="${URL+(i?l+'/':'')}">`).join('\n')}
<link rel="alternate" hreflang="x-default" href="${URL}">
<link rel="icon" href="${up}favicon.svg" type="image/svg+xml">
<meta property="og:type" content="website"><meta property="og:title" content="${t('title')}"><meta property="og:description" content="${t('desc')}"><meta property="og:url" content="${URL+(n?lang+'/':'')}"><meta property="og:image" content="${URL}share.jpg">
<meta name="twitter:card" content="summary_large_image">
<link rel="stylesheet" href="${up}styles.css">
<script type="application/ld+json">${JSON.stringify(ld).replace(/</g,'\\u003c')}</script>
</head>
<body>
<header>
 <a class="brand" href="#home"><img src="${up}favicon.svg" alt="" width="40" height="40"><span>${t('brand')}<small>${t('tag')}</small></span></a>
 <nav aria-label="Main"><a href="#services">${t('nServices')}</a><a href="#prices">${t('nPrices')}</a><a href="#questions">${t('nQuestions')}</a><a href="#contact">${t('nContact')}</a></nav>
 <div class="langs" role="group" aria-label="Language / भाषा">${[2,1,0].map(i=>`<a href="${rel(i)}" lang="${L[i]}" hreflang="${L[i]}"${i===n?' aria-current="true"':''}>${names[i]}</a>`).join('')}</div>
 <a class="btn hb" href="#contact">${t('enq')}</a>
</header>
<main>
<section class="hero" id="home">
 <div class="say"><h1>${t('h1')}</h1><p>${t('lead')}</p>
  <div class="ways"><a class="btn" href="#contact">${t('enq')}</a><a class="btn alt" href="tel:+${PH}">${icoCall}93261 70084</a></div></div>
 <svg class="street" viewBox="0 0 680 470" role="img" aria-label="${t('art')}" font-family="'IBM Plex Sans',sans-serif">${art}</svg>
</section>
<section class="band" id="services"><h2>${t('sH')}</h2><p class="sub">${t('sP')}</p><div class="groups">${['g1','g2','g3'].map(group).join('')}</div></section>
<section class="band does"><h2>${t('dH')}</h2><ul>${S.does.map(([a,b])=>`<li><b>${t(a)}</b><span>${t(b)}</span></li>`).join('')}</ul></section>
<section class="band" id="prices">
 <div class="ph"><div><h2>${t('pH')}</h2><p class="sub">${t('pP')}</p></div><label class="sw"><input type="checkbox" id="gst"><i></i>${t('gst')}</label></div>
 <table><thead><tr><th scope="col">${t('plan')}</th><th scope="col"><b>Silver</b><span>${t('silver')}</span></th><th scope="col"><b>Gold</b><span>${t('gold')}</span></th></tr></thead>
 ${prices.map(([h,rows])=>`<tbody${h==='rBuy'?' class="big"':''}><tr class="sec"><th colspan="3" scope="rowgroup">${t(h)}</th></tr>${rows.map(([k,a,b])=>`<tr><th scope="row">${t(k)}</th>${[a,b].map(x=>`<td data-p="${x}">${inr(x)}</td>`).join('')}</tr>`).join('')}</tbody>`).join('')}</table>
 <div class="pn"><p>${t('pNote')}</p><a class="btn" href="${esc(wa(S.pH[n]))}" target="_blank" rel="noopener">${icoChat}${t('pAsk')}</a></div>
</section>
<section class="band how"><h2>${t('hH')}</h2><ol>${S.steps.map(([a,b])=>`<li><h3>${t(a)}</h3><p>${t(b)}</p></li>`).join('')}</ol></section>
<section class="band" id="questions"><h2>${t('qH')}</h2><div class="faq">${S.faq.map(([a,b])=>`<div><h3>${t(a)}</h3><p>${t(b)}</p></div>`).join('')}</div></section>
<section class="band contact" id="contact"><h2>${t('cH')}</h2><div class="cols">
 <form class="form" novalidate data-phone="${PH}" data-w="${esc(JSON.stringify(['wHead','wName','wMob','wCity','wNeed','wMsg'].map(k=>S[k][n])))}">
  <div class="two"><div><label for="name">${t('fName')}</label><input id="name" autocomplete="name" aria-describedby="e-name"><p class="err" id="e-name" hidden>${t('eName')}</p></div>
  <div><label for="mob">${t('fMob')}</label><input id="mob" type="tel" inputmode="numeric" autocomplete="tel" aria-describedby="e-mob"><p class="err" id="e-mob" hidden>${t('eMob')}</p></div>
  <div><label for="city">${t('fCity')}</label><input id="city" autocomplete="organization"></div>
  <div><label for="need">${t('fNeed')}</label><select id="need">${opts}</select></div></div>
  <label for="msg">${t('fMsg')}</label><textarea id="msg" rows="3"></textarea>
  <a class="btn" id="send" href="https://wa.me/${PH}" target="_blank" rel="noopener">${icoChat}${t('fSend')}</a><p>${t('fHelp')}</p>
 </form>
 <div class="visit">
  <div><h3>${t('phoneH')}</h3><a class="num" href="tel:+${PH}">93261 70084</a><br><a href="mailto:info@kalyancommunication.com">info@kalyancommunication.com</a></div>
  <div><h3>${t('visitH')}</h3><address>${t('addr')}</address><a href="https://www.google.com/maps/search/?api=1&amp;query=242%2C%20NH753%2C%20Tirora%20Road%2C%20Kudwa%2C%20Gondia%2C%20Maharashtra%20441614" target="_blank" rel="noopener">${t('map')}</a></div>
  <div><h3>${t('openH')}</h3><p>${t('open')}</p></div>
 </div></div></section>
</main>
<footer><div><b class="brand">${t('brand')}</b><p>${t('foot')}</p><a class="to" href="${site}">${t('main')}</a></div>
 <ul>${[['terms','terms'],['privacy','privacy'],['refund','refund'],['griev','grievance']].map(([k,h])=>`<li><a href="${site}#${h}">${t(k)}</a></li>`).join('')}</ul>
 <p class="copy">${t('tm')}</p></footer>
<script src="${up}app.js"></script>
</body>
</html>
`;
 const d=n?path.join(out,lang):out;fs.mkdirSync(d,{recursive:true});fs.writeFileSync(path.join(d,'index.html'),html);
});
fs.writeFileSync(out+'/CNAME','tally.kalyancommunication.com\n');
fs.writeFileSync(out+'/robots.txt',`User-agent: *\nAllow: /\nSitemap: ${URL}sitemap.xml\n`);
fs.writeFileSync(out+'/sitemap.xml',`<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${L.map((l,i)=>`<url><loc>${URL+(i?l+'/':'')}</loc></url>`).join('')}</urlset>\n`);
