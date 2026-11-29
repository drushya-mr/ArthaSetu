(function(g){
  const KEY="arthasetu_inventory_v1";
  const defaults=[
    ["tomato","Tomato","ಟೊಮೇಟೊ","kg"],["onion","Onion","ಈರುಳ್ಳಿ","kg"],["potato","Potato","ಆಲೂಗಡ್ಡೆ","kg"],
    ["rice","Rice","ಅಕ್ಕಿ","kg"],["milk","Milk","ಹಾಲು","packet"],["sugar","Sugar","ಸಕ್ಕರೆ","kg"],
    ["oil","Cooking Oil","ಎಣ್ಣೆ","liter"],["dal","Dal","ಬೇಳೆ","kg"],["tea","Tea Powder","ಟೀ ಪುಡಿ","packet"],
    ["egg","Eggs","ಮೊಟ್ಟೆ","dozen"],["bread","Bread","ಬ್ರೆಡ್","packet"]
  ];
  let items=[];
  function save(){localStorage.setItem(KEY,JSON.stringify(items));}
  function init(){try{items=JSON.parse(localStorage.getItem(KEY))||[]}catch{items=[]}
    if(!items.length) items=defaults.map(([id,name,kn,unit])=>({id,name,kn,unit,qty:0}));
    render(); document.getElementById("inventory-threshold-input")?.addEventListener("change",render);
  }
  function render(){
    const host=document.getElementById("inventory-items-grid"); if(!host)return;
    const threshold=Number(document.getElementById("inventory-threshold-input")?.value||5);
    host.innerHTML=items.map(x=>`<article class="inventory-card ${x.qty<=threshold?'is-low-stock':''}">
      <div class="inventory-card-header"><div><div class="inventory-item-title">${esc(x.kn||x.name)}</div><div class="inventory-subname">${esc(x.name)}</div></div>
      ${x.qty<=threshold?'<span class="badge badge-low-stock">Low stock</span>':'<span class="badge badge-ok">In stock</span>'}</div>
      <div class="inventory-qty-row"><span>Quantity</span><strong class="inventory-qty-badge">${x.qty} ${esc(x.unit)}</strong></div>
      <div class="inventory-actions-mini"><button class="btn-inv-mini" data-inv-action="add" data-inv-id="${x.id}">+ 1 ${x.unit}</button><button class="btn-inv-mini" data-inv-action="reduce" data-inv-id="${x.id}">− 1 ${x.unit}</button><button class="btn-inv-mini danger" data-inv-action="delete" data-inv-id="${x.id}">🗑️</button></div>
    </article>`).join("") || '<p class="empty-state">No inventory items yet.</p>';
  }
  function add(name,qty,unit){
    const id=(g.ArthaLexicon.findItem(name)||name.toLowerCase().trim().replace(/[^a-z0-9]+/g,"-"));
    let x=items.find(i=>i.id===id);
    if(!x){x={id,name,kn:name,unit,qty:0};items.push(x)}
    x.qty=Math.max(0,Number(x.qty)+Number(qty));save();render();return x;
  }
  function adjust(id,delta){const x=items.find(i=>i.id===id);if(!x)return false;if(x.qty+delta<0){g.ArthaUI?.toast("Stock cannot be negative.");return false;}x.qty+=delta;save();render();return true;}
  function remove(id){items=items.filter(x=>x.id!==id);save();render();}
  function find(id){return items.find(x=>x.id===id)}
  function all(){return items}
  function setQty(id,qty){const x=find(id);if(x){x.qty=Math.max(0,qty);save();render();}}
  g.ArthaInventory={init,render,add,adjust,remove,find,all,setQty};
  function esc(s){return String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));}
})(window);
