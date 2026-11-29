(function(g){
 let pending=null,tourStep=0;
 const $=id=>document.getElementById(id);
 function toast(msg){const e=$("toast-notification");if(!e)return;e.textContent=msg;e.classList.add("show");clearTimeout(e._timer);e._timer=setTimeout(()=>e.classList.remove("show"),2600);}

 const lang=()=>($("lang-toggle")||{}).value==="en"?"en":"kn";
 const T=(en,kn)=>lang()==="en"?en:kn;
 function say(en,kn){const m=T(en,kn);reply(m);g.ArthaVoice.speak(m);}
 function askKind(cmd,amt,cust,mode){pending={command:cmd,amount:amt,customer:cust};
  const q=mode==="dir"?T(`Did ${cust} take ₹${amt} on credit from you, or did you receive ₹${amt} from ${cust}?`,`${cust}: ₹${amt} ಸಾಲ ಕೊಟ್ಟಿದ್ದೀರಾ ಅಥವಾ ${cust} ಅವರಿಂದ ಹಣ ಬಂತೇ?`):T(`I heard ₹${amt}. Is this a sale, expense, credit or payment received?`,`₹${amt} ಕೇಳಿಸಿತು. ಇದು ಮಾರಾಟ, ಖರ್ಚು, ಸಾಲ ಅಥವಾ ವಾಪಸ್ ಬಂದ ಹಣವೇ?`);
  $("clarification-prompt-text").textContent=q;$("clarification-modal").classList.add("open");g.ArthaVoice.speak(q);}
 function setGoal(a){localStorage.setItem("arthasetu_goal",String(a));g.ArthaLedger.render();updateGoal();say(`Daily profit goal set to ₹${a}.`,`ದಿನದ ಲಾಭದ ಗುರಿ ₹${a} ಎಂದು ಹೊಂದಿಸಲಾಗಿದೆ.`);}
 function handleStock(cmd,p){if(!p.item||p.quantity===null)return false;const l=cmd.toLowerCase(),out=/sold|sale|ಮಾರಿ|ಮಾರಾಟ/.test(l),x=g.ArthaInventory.find(p.item),q=p.quantity,nm=x?x.name:p.item,kn=x?(x.kn||x.name):p.item;
  if(out){if(!x||x.qty<q){say(`Not enough ${nm} in stock.`,`${kn} ಸಾಕಷ್ಟು ದಾಸ್ತಾನಿನಲ್ಲಿ ಇಲ್ಲ.`);return true;}
   g.ArthaInventory.adjust(p.item,-q);if(p.amount>0)g.ArthaLedger.add("sale",p.amount,cmd);
   say(`${q} ${x.unit} ${nm} sold. ${x.qty} left.`,`${q} ${x.unit} ${kn} ಮಾರಾಟವಾಯಿತು. ${x.qty} ಉಳಿದಿದೆ.`);return true;}
  const y=g.ArthaInventory.add(p.item,q,x?x.unit:"kg");if(p.amount>0)g.ArthaLedger.add("expense",p.amount,cmd);
  say(`${q} ${y.unit} ${nm} added. Now ${y.qty}.`,`${q} ${y.unit} ${kn} ಸೇರಿಸಲಾಗಿದೆ. ಈಗ ${y.qty}.`);return true;}
 function handleAsk(cmd,p){if(p.amount!==null||p.quantity!==null)return false;const l=cmd.toLowerCase(),R=g.ArthaLedger,all=R.list();
  const who=(R.customers().find(c=>l.includes(c.name.toLowerCase()))||{}).name,rs=n=>"₹"+Math.round(n);
  if(p.item&&/left|how much|how many|ಎಷ್ಟು|ಉಳಿ/.test(l)){const x=g.ArthaInventory.find(p.item);x?say(`${x.name}: ${x.qty} ${x.unit} left.`,`${x.kn||x.name}: ${x.qty} ${x.unit} ಉಳಿದಿದೆ.`):say("No such item in stock.","ಈ ವಸ್ತು ದಾಸ್ತಾನಿನಲ್ಲಿ ಇಲ್ಲ.");return true;}
  if(who&&/owe|pay|due|balance|ಕೊಡಬೇಕು|ಬಾಕಿ|ಕೊಟ್ಟ/.test(l)){const b=R.outstanding(who);b>0?say(`${who} owes ${rs(b)}.`,`${who} ಅವರು ${rs(b)} ಕೊಡಬೇಕು.`):say(`${who} has no pending balance.`,`${who} ಅವರ ಬಾಕಿ ಇಲ್ಲ.`);return true;}
  const wk=/week|ವಾರ/.test(l),mo=/month|ತಿಂಗಳ/.test(l);
  if(wk||mo){const n=new Date(),st=wk?new Date(n.getFullYear(),n.getMonth(),n.getDate()-((n.getDay()+6)%7)):new Date(n.getFullYear(),n.getMonth(),1);
   const t=R.totals(all.filter(r=>new Date(r.date)>=st));say(`${wk?"This week":"This month"}: sales ${rs(t.sales)}, expenses ${rs(t.expenses)}, profit ${rs(t.sales-t.expenses)}.`,`${wk?"ಈ ವಾರ":"ಈ ತಿಂಗಳು"}: ಮಾರಾಟ ${rs(t.sales)}, ಖರ್ಚು ${rs(t.expenses)}, ಲಾಭ ${rs(t.sales-t.expenses)}.`);return true;}
  if(/ಲೆಕ್ಕ|summary|account|total|report|ಒಟ್ಟು|today|ಇವತ್ತು|ಇಂದು/.test(l)){const d=new Date().toDateString(),t=R.totals(all.filter(r=>new Date(r.date).toDateString()===d)),a=R.totals(),c=Math.max(0,a.credit-a.repaid);
   say(`Today's sales are ${rs(t.sales)}. Expenses are ${rs(t.expenses)}. Profit is ${rs(t.sales-t.expenses)}. Pending credit is ${rs(c)}.`,`ಇಂದಿನ ಮಾರಾಟ ${rs(t.sales)}. ಖರ್ಚು ${rs(t.expenses)}. ಲಾಭ ${rs(t.sales-t.expenses)}. ಬಾಕಿ ಸಾಲ ${rs(c)}.`);return true;}
  return false;}
 function process(command,forcedIntent=null,forcedCustomer=null){
  const p=g.ArthaParser.parse(command);let intent=forcedIntent||p.intent,amount=p.amount;
  if(!forcedIntent&&handleAsk(command,p))return;if(!forcedIntent&&handleStock(command,p))return;if(!forcedIntent&&intent==="goal"){if(amount>0)setGoal(amount);else say("Please say the goal amount.","ಗುರಿಯ ಮೊತ್ತವನ್ನು ಹೇಳಿ.");return;}
  if(!intent||!["sale","expense","credit","repayment"].includes(intent)){if(amount>0)askKind(command,amount,null,null);else say("Please say the amount too, for example 500 sales.","ದಯವಿಟ್ಟು ಮೊತ್ತವನ್ನೂ ಹೇಳಿ, ಉದಾ: 500 ಮಾರಾಟ.");return;}
  if(!amount || amount<=0){toast("Please include a valid amount.");return;}
  let customer=forcedCustomer||p.customer;if(intent==="credit"&&!forcedIntent&&customer&&/\bfrom\b|ಇಂದ|ರಿಂದ/i.test(command)){askKind(command,amount,customer,"dir");return;}
  if((intent==="credit"||intent==="repayment")&&!customer){pending={command,intent,amount};$("customer-name-prompt-text").textContent="Enter the customer name for this transaction:";$("customer-name-modal").classList.add("open");$("modal-customer-name-input").focus();return;}
  if(intent==="repayment"&&customer&&g.ArthaLedger.outstanding(customer)<=0){toast("No outstanding credit found for "+customer+".");return;}
  const labels={sale:"Sale recorded",expense:"Expense recorded",credit:"Credit recorded",repayment:"Repayment recorded"};
  g.ArthaLedger.add(intent,amount,command,customer);{const kl={sale:"ಮಾರಾಟ ದಾಖಲಾಯಿತು",expense:"ಖರ್ಚು ದಾಖಲಾಯಿತು",credit:"ಸಾಲ ದಾಖಲಾಯಿತು",repayment:"ವಾಪಸ್ ಹಣ ದಾಖಲಾಯಿತು"};say(`${labels[intent]}: ₹${amount}${customer?" for "+customer:""}.`,`${kl[intent]}: ₹${amount}${customer?" – "+customer:""}.`);toast(T(labels[intent]+".",kl[intent]+"."));}
 }
 function reply(msg){$("assistant-reply-display").textContent=msg;$("assistant-reply-container").classList.add("visible");}
 function init(){
  document.querySelectorAll("[data-tab-target]").forEach(b=>b.addEventListener("click",()=>tab(b.dataset.tabTarget)));
  $("command-form")?.addEventListener("submit",e=>{e.preventDefault();const v=$("command-input").value.trim();if(v){$("recognized-text-display").textContent=v;process(v);$("command-input").value="";}});
  document.querySelectorAll("[data-demo-speech]").forEach(b=>b.addEventListener("click",()=>{const v=b.dataset.demoSpeech;$("recognized-text-display").textContent=v;process(v)}));
  $("btn-undo-action")?.addEventListener("click",()=>g.ArthaLedger.undo());
  $("btn-add-sample")?.addEventListener("click",()=>{g.ArthaLedger.seed();toast("Sample transactions added.");});
  $("btn-clear-sample")?.addEventListener("click",()=>{g.ArthaLedger.clear();toast("Transactions cleared.");});
  $("btn-clear-all")?.addEventListener("click",()=>{if(confirm("Clear all transactions and inventory?")){g.ArthaLedger.clear();localStorage.removeItem("arthasetu_inventory_v1");g.ArthaInventory.init();toast("All data cleared.");}});
  $("inventory-form")?.addEventListener("submit",e=>{e.preventDefault();const name=$("inv-item-name").value.trim(),qty=Number($("inv-item-qty").value),unit=$("inv-item-unit").value;if(name&&qty>0){g.ArthaInventory.add(name,qty,unit);e.target.reset();toast("Stock added.");}});
  document.addEventListener("click",e=>{
   const a=e.target.closest("[data-inv-action]");if(a){const {invAction,invId}=a.dataset;if(invAction==="add")g.ArthaInventory.adjust(invId,1);if(invAction==="reduce")g.ArthaInventory.adjust(invId,-1);if(invAction==="delete"&&confirm("Delete this inventory item?"))g.ArthaInventory.remove(invId);}
   const d=e.target.closest("[data-delete-id]");if(d&&confirm("Delete this transaction?"))g.ArthaLedger.remove(d.dataset.deleteId);
   const r=e.target.closest("[data-customer-repay]");if(r){const amount=Number(prompt("Repayment amount (₹):",r.dataset.balance));if(amount>0)process("repayment "+amount+" rupees", "repayment",r.dataset.customerRepay);}
  });
  document.querySelectorAll("[data-ledger-filter]").forEach(b=>b.addEventListener("click",()=>{document.querySelectorAll("[data-ledger-filter]").forEach(x=>x.classList.toggle("active",x===b));const f=b.dataset.ledgerFilter;document.querySelectorAll("#ledger-full-list .record-item").forEach(x=>x.hidden=f!=="all"&&!x.classList.contains("record-"+f));}));
  document.querySelectorAll("[data-report-timeframe]").forEach(b=>b.addEventListener("click",()=>g.ArthaReports.setPeriod(b.dataset.reportTimeframe)));
  $("btn-download-report")?.addEventListener("click",()=>window.print());
  $("hear-summary-btn")?.addEventListener("click",()=>{const t=g.ArthaLedger.totals(),msg=`Today's total sales are ${t.sales} rupees. Expenses are ${t.expenses} rupees. Net profit is ${t.sales-t.expenses} rupees.`;g.ArthaVoice.speak(msg);});
  $("btn-save-customer-name")?.addEventListener("click",()=>{const name=$("modal-customer-name-input").value.trim();if(!name){toast("Enter a customer name.");return;} $("customer-name-modal").classList.remove("open");process(pending.command,pending.intent,name);pending=null;$("modal-customer-name-input").value="";});
  $("btn-cancel-customer-name")?.addEventListener("click",()=>$("customer-name-modal").classList.remove("open"));
  $("btn-clarify-cancel")?.addEventListener("click",()=>$("clarification-modal").classList.remove("open"));
  $("lang-toggle")?.addEventListener("change",e=>{if(window.ArthaVoice)toast("Language set to "+(e.target.value==="kn"?"Kannada":"English"));});
  $("btn-start-tour")?.addEventListener("click",startTour);$("btn-tour-next")?.addEventListener("click",nextTour);$("btn-tour-skip")?.addEventListener("click",()=>$("tour-modal").classList.remove("open"));
  document.querySelectorAll("[data-choose-intent]").forEach(b=>b.addEventListener("click",()=>{if(pending){$("clarification-modal").classList.remove("open");const pd=pending;pending=null;process(pd.command,b.dataset.chooseIntent,pd.customer);}}));
  document.querySelectorAll("[data-inv-action]").forEach(()=>{});
  updateGoal();renderChartSafe();
 }
 function tab(name){document.querySelectorAll(".tab-btn").forEach(b=>{const on=b.dataset.tabTarget===name;b.classList.toggle("active",on);b.setAttribute("aria-selected",String(on));});document.querySelectorAll(".tab-panel").forEach(p=>p.classList.toggle("active",p.id==="tab-"+name));}
 function updateGoal(){const t=g.ArthaLedger.totals(),goal=Number(localStorage.getItem("arthasetu_goal"))||1000,p=Math.min(100,Math.round((t.sales-t.expenses)/goal*100));$("goal-progress-fill").style.width=p+"%";$("goal-percent-display").textContent=p+"%";$("goal-target-display").textContent="₹"+goal.toLocaleString("en-IN");}
 function renderChartSafe(){g.ArthaReports.render();}
 const steps=[["🎙️","Voice-first entry","Tap the microphone or type a command in Kannada, English or Kanglish."],["📦","Inventory & Khaata","Track stock and customer credit in the Inventory and Customer Credit tabs."],["📊","Profit & reports","Review sales, expenses and profit. Print the selected report as PDF."]];
 function startTour(){tourStep=0;showTour();}
 function showTour(){const s=steps[tourStep];$("tour-icon").textContent=s[0];$("tour-title").textContent=`Step ${tourStep+1}: ${s[1]}`;$("tour-desc").textContent=s[2];document.querySelectorAll("[data-step-dot]").forEach(d=>d.classList.toggle("active",Number(d.dataset.stepDot)===tourStep+1));$("btn-tour-next").textContent=tourStep===2?"Finish ✓":"Next ➔";$("tour-modal").classList.add("open");}
 function nextTour(){if(tourStep<2){tourStep++;showTour();}else $("tour-modal").classList.remove("open");}
 g.ArthaUI={init,process,toast,tab};
})(window);
