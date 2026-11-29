(function(g){
 let period="today";
 function filtered(){
  const now=new Date(), start=new Date(now);
  if(period==="today")start.setHours(0,0,0,0);
  if(period==="week"){start.setDate(now.getDate()-((now.getDay()+6)%7));start.setHours(0,0,0,0);}
  if(period==="month"){start.setDate(1);start.setHours(0,0,0,0);}
  return g.ArthaLedger.list().filter(r=>new Date(r.date)>=start);
 }
 function render(){
  const rows=filtered(),t=g.ArthaLedger.totals(rows),all=g.ArthaLedger.totals();
  const vals={"report-sales-amount":g.ArthaLedger.money(t.sales),"report-expenses-amount":g.ArthaLedger.money(t.expenses),"report-profit-amount":g.ArthaLedger.money(t.sales-t.expenses),"report-credit-amount":g.ArthaLedger.money(Math.max(0,all.credit-all.repaid))};
  Object.entries(vals).forEach(([id,v])=>{const e=document.getElementById(id);if(e)e.textContent=v});
  const list=document.getElementById("report-period-list");if(list)list.innerHTML=rows.map(r=>`<li class="record-item record-${r.type}"><div class="record-left"><span class="badge badge-${r.type}">${r.type}</span><div class="record-text-desc">${r.description}</div><small>${new Date(r.date).toLocaleString()}</small></div><strong>${g.ArthaLedger.money(r.amount)}</strong></li>`).join("")||'<li class="empty-state">No transactions in this period.</li>';
  const title=document.getElementById("report-sales-title");if(title)title.textContent=period==="today"?"Today's Sales":period==="week"?"This Week's Sales":"This Month's Sales";
  renderChart();
 }
 function renderChart(){
  const host=document.getElementById("chart-svg-container");if(!host)return;
  const days=[];for(let i=6;i>=0;i--){const d=new Date();d.setDate(d.getDate()-i);const key=d.toDateString();const rows=g.ArthaLedger.list().filter(r=>new Date(r.date).toDateString()===key);const t=g.ArthaLedger.totals(rows);days.push({label:d.toLocaleDateString("en-IN",{weekday:"short"}),sales:t.sales,expenses:t.expenses});}
  const max=Math.max(100,...days.flatMap(x=>[x.sales,x.expenses]))*1.15;
  host.innerHTML=`<svg class="interactive-chart-svg" viewBox="0 0 640 240" role="img" aria-label="Seven day sales and expenses chart">${[0,.25,.5,.75,1].map(v=>`<line x1="45" y1="${200-v*165}" x2="620" y2="${200-v*165}" stroke="#e5deb8" stroke-dasharray="3,3"/><text x="39" y="${204-v*165}" text-anchor="end" font-size="10" fill="#6b7280">₹${Math.round(max*v)}</text>`).join("")}${days.map((d,i)=>{const x=58+i*82;const hs=d.sales/max*165,he=d.expenses/max*165;return `<g class="chart-day-group"><rect x="${x}" y="${200-hs}" width="27" height="${hs}" rx="4" fill="#0b5d46"><title>Sales ₹${d.sales}</title></rect><rect x="${x+30}" y="${200-he}" width="27" height="${he}" rx="4" fill="#b91c1c"><title>Expenses ₹${d.expenses}</title></rect><text x="${x+28}" y="226" text-anchor="middle" font-size="12" fill="#1f2937">${d.label}</text></g>`}).join("")}</svg>`;
 }
 function setPeriod(p){period=p;document.querySelectorAll("[data-report-timeframe]").forEach(b=>b.classList.toggle("active",b.dataset.reportTimeframe===p));render();}
 g.ArthaReports={render,setPeriod,filtered};
})(window);
