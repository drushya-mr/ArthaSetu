(function(g){
 const KEY="arthasetu_ledger_v1"; let records=[], undoStack=[];
 const money=n=>"₹"+Number(n||0).toLocaleString("en-IN",{maximumFractionDigits:2});
 function save(){localStorage.setItem(KEY,JSON.stringify(records));}
 function init(){try{records=JSON.parse(localStorage.getItem(KEY))||[]}catch{records=[]}render();}
 function add(type,amount,description,customer=null){
   const r={id:Date.now()+"_"+Math.random().toString(36).slice(2,7),type,amount:Number(amount)||0,description,customer,date:new Date().toISOString()};
   undoStack.push(records.slice());records.unshift(r);save();render();return r;
 }
 function remove(id){undoStack.push(records.slice());records=records.filter(r=>r.id!==id);save();render();}
 function undo(){if(!undoStack.length){g.ArthaUI.toast("Nothing to undo.");return;}records=undoStack.pop();save();render();g.ArthaUI.toast("Last action undone.");}
 function totals(list=records){return list.reduce((a,r)=>{if(r.type==="sale")a.sales+=r.amount;if(r.type==="expense")a.expenses+=r.amount;if(r.type==="credit")a.credit+=r.amount;if(r.type==="repayment")a.repaid+=r.amount;return a;},{sales:0,expenses:0,credit:0,repaid:0});}
 function outstanding(name){return records.filter(r=>r.customer?.toLowerCase()===name.toLowerCase()).reduce((n,r)=>n+(r.type==="credit"?r.amount:r.type==="repayment"?-r.amount:0),0);}
 function customers(){return [...new Set(records.filter(r=>r.customer).map(r=>r.customer))].map(name=>({name,credit:records.filter(r=>r.customer===name&&r.type==="credit").reduce((a,r)=>a+r.amount,0),paid:records.filter(r=>r.customer===name&&r.type==="repayment").reduce((a,r)=>a+r.amount,0),balance:outstanding(name)}));}
 function list(){return records.slice();}
 function render(){
  const total=totals(), outstandingValue=Math.max(0,total.credit-total.repaid);
  set("kpi-sales-amount",money(total.sales));set("kpi-expenses-amount",money(total.expenses));set("kpi-profit-amount",money(total.sales-total.expenses));set("kpi-credit-amount",money(outstandingValue));
  renderList("recent-activity-list",records.slice(0,6));renderList("ledger-full-list",records);
  const c=document.getElementById("credit-customer-list");
  if(c)c.innerHTML=customers().map(x=>`<article class="credit-card ${x.balance>0?'has-balance':''}"><div class="credit-card-header"><strong>👤 ${esc(x.name)}</strong><span class="badge badge-credit">${money(x.balance)} due</span></div><div class="credit-details-grid"><div><small>Total credit</small><strong>${money(x.credit)}</strong></div><div><small>Paid</small><strong>${money(x.paid)}</strong></div><div><small>Balance</small><strong>${money(x.balance)}</strong></div></div><div class="credit-card-actions"><button class="btn-repay" data-customer-repay="${esc(x.name)}" data-balance="${x.balance}">💵 Record repayment</button></div></article>`).join("")||'<p class="empty-state">No customer credit records yet.</p>';
  g.ArthaReports?.render();
  const goal=Number(localStorage.getItem("arthasetu_goal"))||1000, pct=Math.max(0,Math.min(100,Math.round(((total.sales-total.expenses)/goal)*100)));
  const fill=document.getElementById("goal-progress-fill"), percent=document.getElementById("goal-percent-display");
  if(fill)fill.style.width=pct+"%"; if(percent)percent.textContent=pct+"%";
 }
 function renderList(id,arr){
  const el=document.getElementById(id);if(!el)return;
  el.innerHTML=arr.map(r=>`<li class="record-item record-${r.type}"><div class="record-left"><div class="record-header-line"><span class="badge badge-${r.type}">${r.type}</span><span class="record-name">${r.customer?'👤 '+esc(r.customer):'Business'}</span></div><div class="record-text-desc">${esc(r.description)}</div><div class="record-time">${new Date(r.date).toLocaleString()}</div></div><div class="record-right"><strong class="record-amount">${money(r.amount)}</strong><button class="btn-delete" title="Delete record" data-delete-id="${r.id}">🗑️</button></div></li>`).join("")||'<li class="empty-state">No transactions recorded yet.</li>';
 }
 function set(id,v){const el=document.getElementById(id);if(el)el.textContent=v}
 function seed(){records=[
  {id:"demo1",type:"sale",amount:850,description:"Sample daily sales",customer:null,date:new Date().toISOString()},
  {id:"demo2",type:"expense",amount:250,description:"Vegetable purchase",customer:null,date:new Date().toISOString()},
  {id:"demo3",type:"credit",amount:200,description:"Credit given to Lakshmi",customer:"Lakshmi",date:new Date().toISOString()}
 ];save();render();}
 function clear(){undoStack.push(records.slice());records=[];save();render();}
 g.ArthaLedger={init,add,remove,undo,totals,customers,outstanding,list,render,seed,clear,money};
 function esc(s){return String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));}
})(window);
