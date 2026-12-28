
const PRODUCTS = [{"id": 1, "slug": "lal-sobuj-nakshi-katha", "name": "লাল-সবুজ নকশি কাঁথা", "cat": "katha", "catBn": "হাতে তৈরি কাঁথা", "price": 4850, "old": 5500, "page": "lal-sobuj-nakshi-katha.html", "colors": ["#b33a2b", "#14524e", "#e0a458"], "motif": "❀", "img": "img-lal-sobuj-nakshi-katha.jpg"}, {"id": 2, "slug": "fulel-baby-katha", "name": "ফুলেল বেবি কাঁথা", "cat": "katha", "catBn": "হাতে তৈরি কাঁথা", "price": 1250, "old": 1450, "page": "fulel-baby-katha.html", "colors": ["#e8a2b4", "#f6e3ce", "#7d9b76"], "motif": "✿", "img": "img-fulel-baby-katha.jpg"}, {"id": 3, "slug": "suti-patla-katha", "name": "সুতি পাতলা কাঁথা (সিঙ্গেল)", "cat": "katha", "catBn": "হাতে তৈরি কাঁথা", "price": 1850, "old": 0, "page": "suti-patla-katha.html", "colors": ["#e0a458", "#b33a2b", "#f6e3ce"], "motif": "❁", "img": "img-suti-patla-katha.jpg"}, {"id": 4, "slug": "double-bed-nakshi-katha", "name": "ডাবল বেড নকশি কাঁথা", "cat": "katha", "catBn": "হাতে তৈরি কাঁথা", "price": 6950, "old": 7800, "page": "double-bed-nakshi-katha.html", "colors": ["#14524e", "#e0a458", "#b33a2b"], "motif": "✾", "img": "img-double-bed-nakshi-katha.jpg"}, {"id": 5, "slug": "holud-terracotta-katha", "name": "হলুদ-টেরাকোটা কাঁথা", "cat": "katha", "catBn": "হাতে তৈরি কাঁথা", "price": 3650, "old": 4200, "page": "holud-terracotta-katha.html", "colors": ["#d98e32", "#a44a2a", "#f2d8a7"], "motif": "❀", "img": "img-holud-terracotta-katha.jpg"}, {"id": 6, "slug": "nobojatok-katha-set", "name": "নবজাতকের কাঁথা সেট (৩টি)", "cat": "katha", "catBn": "হাতে তৈরি কাঁথা", "price": 1650, "old": 1900, "page": "nobojatok-katha-set.html", "colors": ["#a8c3a0", "#f6e3ce", "#e8a2b4"], "motif": "✿", "img": "img-nobojatok-katha-set.jpg"}, {"id": 7, "slug": "hate-bona-suti-chadar", "name": "হাতে বোনা সুতি চাদর", "cat": "chadar", "catBn": "চাদর", "price": 1450, "old": 1650, "page": "hate-bona-suti-chadar.html", "colors": ["#7d9b76", "#f6e3ce", "#14524e"], "motif": "❁", "img": "img-hate-bona-suti-chadar.jpg"}, {"id": 8, "slug": "hate-chapa-bichanar-chadar", "name": "হাতে ছাপা বিছানার চাদর", "cat": "chadar", "catBn": "চাদর", "price": 1850, "old": 0, "page": "hate-chapa-bichanar-chadar.html", "colors": ["#b33a2b", "#f2d8a7", "#14524e"], "motif": "✾", "img": "img-hate-chapa-bichanar-chadar.jpg"}, {"id": 9, "slug": "katha-stitch-bedsheet-set", "name": "কাঁথা স্টিচ বেডশিট সেট", "cat": "chadar", "catBn": "চাদর", "price": 2950, "old": 3400, "page": "katha-stitch-bedsheet-set.html", "colors": ["#14524e", "#e8a2b4", "#f6e3ce"], "motif": "❀", "img": "img-katha-stitch-bedsheet-set.jpg"}, {"id": 10, "slug": "single-bed-chadar", "name": "সিঙ্গেল বেড চাদর", "cat": "chadar", "catBn": "চাদর", "price": 950, "old": 1100, "page": "single-bed-chadar.html", "colors": ["#e0a458", "#7d9b76", "#f6e3ce"], "motif": "✿", "img": "img-single-bed-chadar.jpg"}, {"id": 11, "slug": "patchwork-chadar", "name": "প্যাচওয়ার্ক চাদর", "cat": "chadar", "catBn": "চাদর", "price": 2450, "old": 0, "page": "patchwork-chadar.html", "colors": ["#a44a2a", "#14524e", "#d98e32"], "motif": "✾", "img": "img-patchwork-chadar.jpg"}, {"id": 12, "slug": "ful-tola-rumal", "name": "ফুল তোলা রুমাল", "cat": "rumal", "catBn": "রুমাল", "price": 250, "old": 300, "page": "ful-tola-rumal.html", "colors": ["#e8a2b4", "#ffffff", "#7d9b76"], "motif": "✿", "img": "img-ful-tola-rumal.jpg"}, {"id": 13, "slug": "nam-lekha-rumal", "name": "নাম লেখা রুমাল", "cat": "rumal", "catBn": "রুমাল", "price": 350, "old": 0, "page": "nam-lekha-rumal.html", "colors": ["#14524e", "#ffffff", "#e0a458"], "motif": "❀", "img": "img-nam-lekha-rumal.jpg"}, {"id": 14, "slug": "rumal-set-3ti", "name": "রুমাল সেট (৩টি)", "cat": "rumal", "catBn": "রুমাল", "price": 650, "old": 750, "page": "rumal-set-3ti.html", "colors": ["#d98e32", "#f6e3ce", "#b33a2b"], "motif": "❁", "img": "img-rumal-set-3ti.jpg"}, {"id": 15, "slug": "lace-border-rumal", "name": "লেস বর্ডার রুমাল", "cat": "rumal", "catBn": "রুমাল", "price": 300, "old": 0, "page": "lace-border-rumal.html", "colors": ["#f2d8a7", "#ffffff", "#e8a2b4"], "motif": "✾", "img": "img-lace-border-rumal.jpg"}, {"id": 16, "slug": "meyeder-frock", "name": "মেয়েদের ফ্রক", "cat": "kids", "catBn": "বাচ্চাদের পোশাক", "price": 850, "old": 990, "page": "meyeder-frock.html", "colors": ["#e8a2b4", "#b33a2b", "#f6e3ce"], "motif": "✿", "img": "img-meyeder-frock.jpg"}, {"id": 17, "slug": "bacchader-shirt-pant-set", "name": "বাচ্চাদের শার্ট-প্যান্ট সেট", "cat": "kids", "catBn": "বাচ্চাদের পোশাক", "price": 950, "old": 1150, "page": "bacchader-shirt-pant-set.html", "colors": ["#14524e", "#e0a458", "#f6e3ce"], "motif": "❁", "img": "img-bacchader-shirt-pant-set.jpg"}, {"id": 18, "slug": "nobojatok-jama-set", "name": "নবজাতকের জামা সেট", "cat": "kids", "catBn": "বাচ্চাদের পোশাক", "price": 750, "old": 0, "page": "nobojatok-jama-set.html", "colors": ["#a8c3a0", "#f6e3ce", "#e8a2b4"], "motif": "✿", "img": "img-nobojatok-jama-set.jpg"}, {"id": 19, "slug": "meyeder-skirt-top-set", "name": "মেয়েদের স্কার্ট-টপ সেট", "cat": "kids", "catBn": "বাচ্চাদের পোশাক", "price": 1050, "old": 1250, "page": "meyeder-skirt-top-set.html", "colors": ["#d98e32", "#e8a2b4", "#f2d8a7"], "motif": "❀", "img": "img-meyeder-skirt-top-set.jpg"}, {"id": 20, "slug": "bacchader-suti-pant", "name": "বাচ্চাদের সুতি প্যান্ট", "cat": "kids", "catBn": "বাচ্চাদের পোশাক", "price": 450, "old": 550, "page": "bacchader-suti-pant.html", "colors": ["#7d9b76", "#14524e", "#f6e3ce"], "motif": "✾", "img": "img-bacchader-suti-pant.jpg"}];
const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
const taka=n=>"৳"+n.toLocaleString("en-IN");
const byId=id=>PRODUCTS.find(p=>p.id===+id);
function getCart(){try{return JSON.parse(localStorage.getItem("mim_cart")||"[]")}catch(e){return[]}}
function setCart(c){localStorage.setItem("mim_cart",JSON.stringify(c));updateCounts()}
function getWish(){try{return JSON.parse(localStorage.getItem("mim_wish")||"[]")}catch(e){return[]}}
function updateCounts(){
  const n=getCart().reduce((a,i)=>a+i.qty,0), w=getWish().length;
  $$("[data-cart-count]").forEach(e=>{e.textContent=n;e.style.display=n?"grid":"none"});
  $$("[data-wish-count]").forEach(e=>{e.textContent=w;e.style.display=w?"grid":"none"});
}
function addToCart(id,size,qty){
  const c=getCart(), key=id+"|"+size, ex=c.find(i=>i.key===key);
  if(ex) ex.qty+=qty; else c.push({key,id:+id,size,qty});
  setCart(c);
}
function artStyle(p,variant){
  const [a,b,c]=p.colors;
  const grads=[
   `linear-gradient(140deg,${a},${b} 70%)`,
   `repeating-linear-gradient(45deg,${a} 0 26px,${b} 26px 52px,${c} 52px 78px)`,
   `radial-gradient(circle at 30% 30%,${c},${a} 55%,${b})`,
   `repeating-linear-gradient(0deg,${b} 0 34px,${a} 34px 68px)`];
  return `background:${grads[(variant||0)%4]}`;
}
function cardHTML(p){
  const wish=getWish().includes(p.id)?" on":"";
  return `<article class="card">
    <div class="art">
      ${p.old?`<span class="badge">ছাড়</span>`:""}
      <button class="wish${wish}" data-wish="${p.id}" aria-label="পছন্দের তালিকা">♥</button>
      <a href="${p.page}" aria-label="${p.name}"><img class="photo" src="${p.img}" alt="${p.name}" loading="lazy"></a>
    </div>
    <div class="card-body">
      <span class="card-cat">${p.catBn}</span>
      <h3><a href="${p.page}">${p.name}</a></h3>
      <div class="price">${taka(p.price)}${p.old?`<s>${taka(p.old)}</s>`:""}</div>
      <button class="btn" data-add="${p.id}">কার্টে যোগ করুন</button>
    </div></article>`;
}
document.addEventListener("click",e=>{
  const add=e.target.closest("[data-add]");
  if(add){const p=byId(add.dataset.add);addToCart(p.id,"স্ট্যান্ডার্ড",1);
    add.textContent="✓ যোগ হয়েছে";setTimeout(()=>add.textContent="কার্টে যোগ করুন",1400);return}
  const w=e.target.closest("[data-wish]");
  if(w){let list=getWish();const id=+w.dataset.wish;
    list=list.includes(id)?list.filter(x=>x!==id):[...list,id];
    localStorage.setItem("mim_wish",JSON.stringify(list));updateCounts();
    w.classList.toggle("on",list.includes(id));
    if(document.body.dataset.page==="wishlist") renderWishlist();
    return}
});
function totals(){
  const c=getCart();
  const sub=c.reduce((a,i)=>a+byId(i.id).price*i.qty,0);
  const area=sessionStorage.getItem("mim_area")||"outside";
  const delivery=sub===0?0:(sub>=2000?0:(area==="dhaka"?70:130));
  return {sub,delivery,total:sub+delivery,count:c.reduce((a,i)=>a+i.qty,0)};
}
function summaryHTML(){
  const t=totals();
  return `<div class="sum-row"><span>সাবটোটাল (${t.count}টি পণ্য)</span><span>${taka(t.sub)}</span></div>
  <div class="sum-row"><span>ডেলিভারি চার্জ</span><span>${t.delivery===0?"ফ্রি":taka(t.delivery)}</span></div>
  ${t.sub>0&&t.sub<2000?`<p style="color:var(--terra);font-size:14px">আরও ${taka(2000-t.sub)} কিনলেই ডেলিভারি ফ্রি!</p>`:""}
  <div class="sum-row total"><span>সর্বমোট</span><span>${taka(t.total)}</span></div>`;
}
function renderCart(){
  const box=$("#cart-items"); if(!box) return;
  const c=getCart();
  if(!c.length){box.innerHTML=`<div class="empty"><div class="big">✿</div><h2>কার্ট খালি</h2>
    <p>পছন্দের হাতে তৈরি পণ্য যোগ করুন।</p><br><a class="btn" href="shop.html">কেনাকাটা শুরু করুন</a></div>`;
    $("#cart-summary").innerHTML="";return}
  box.innerHTML=c.map(i=>{const p=byId(i.id);return `<div class="cart-item">
    <a class="thumb" href="${p.page}"><img src="${p.img}" alt="${p.name}"></a>
    <div><h3><a href="${p.page}">${p.name}</a></h3>
    <div class="meta">সাইজ: ${i.size}</div>
    <div class="qty small" style="margin-top:8px">
      <button data-dec="${i.key}">−</button><input value="${i.qty}" readonly><button data-inc="${i.key}">+</button>
    </div></div>
    <div class="right"><div class="price">${taka(p.price*i.qty)}</div>
    <button class="remove" data-remove="${i.key}">সরিয়ে ফেলুন</button></div></div>`}).join("");
  $("#cart-summary").innerHTML=`<h2>অর্ডার সামারি</h2>${summaryHTML()}
    <a class="btn terra" style="width:100%;justify-content:center;margin-top:16px" href="checkout.html">চেকআউট করুন</a>
    <a class="btn alt" style="width:100%;justify-content:center;margin-top:10px" href="shop.html">আরও কেনাকাটা</a>`;
}
document.addEventListener("click",e=>{
  const inc=e.target.closest("[data-inc]"),dec=e.target.closest("[data-dec]"),rem=e.target.closest("[data-remove]");
  if(!inc&&!dec&&!rem) return;
  let c=getCart();
  if(inc) c.find(i=>i.key===inc.dataset.inc).qty++;
  if(dec){const it=c.find(i=>i.key===dec.dataset.dec);it.qty--;if(it.qty<1)c=c.filter(i=>i!==it)}
  if(rem) c=c.filter(i=>i.key!==rem.dataset.remove);
  setCart(c);renderCart();
  if($("#checkout-summary")) renderCheckoutSummary();
});
function renderCheckoutSummary(){
  const box=$("#checkout-summary"); if(!box) return;
  const c=getCart();
  if(!c.length){box.innerHTML=`<h2>অর্ডার সামারি</h2><p>কার্ট খালি। <a href="shop.html" style="color:var(--terra);font-weight:700">দোকানে যান</a></p>`;return}
  box.innerHTML=`<h2>অর্ডার সামারি</h2>`+c.map(i=>{const p=byId(i.id);
    return `<div class="sum-row"><span>${p.name} <small>(${i.size}) × ${i.qty}</small></span><span>${taka(p.price*i.qty)}</span></div>`}).join("")
    +summaryHTML();
}
function renderWishlist(){
  const box=$("#wish-grid"); if(!box) return;
  const list=getWish().map(byId).filter(Boolean);
  box.innerHTML=list.length?list.map(cardHTML).join("")
    :`<div class="empty" style="grid-column:1/-1"><div class="big">♥</div><h2>পছন্দের তালিকা খালি</h2>
      <p>পণ্যের পাশের ♥ চাপলেই এখানে যোগ হবে।</p><br><a class="btn" href="shop.html">পণ্য দেখুন</a></div>`;
}
document.addEventListener("DOMContentLoaded",()=>{
  updateCounts();renderCart();renderCheckoutSummary();renderWishlist();
  const catSel=$("#cat-select");
  if(catSel) catSel.addEventListener("change",()=>{location.href=catSel.value;});
  const sort=$("#sort");
  if(sort) sort.addEventListener("change",()=>{
    const grid=$("#shop-grid");let items=$$("#shop-grid .card");
    const val=sort.value;
    items.sort((a,b)=>{
      const pa=+a.dataset.price,pb=+b.dataset.price;
      return val==="low"?pa-pb:val==="high"?pb-pa:+a.dataset.id-+b.dataset.id});
    items.forEach(i=>grid.appendChild(i));
  });
  const area=$("#area");
  if(area){area.value=sessionStorage.getItem("mim_area")||"outside";
    area.addEventListener("change",()=>{sessionStorage.setItem("mim_area",area.value);renderCheckoutSummary()})}
  const checkout=$("#checkout-form");
  if(checkout) checkout.addEventListener("submit",e=>{
    e.preventDefault();
    if(!getCart().length){alert("কার্ট খালি — আগে পণ্য যোগ করুন।");return}
    const data=Object.fromEntries(new FormData(checkout).entries());
    sessionStorage.setItem("mim_customer",JSON.stringify(data));
    location.href="payment.html";
  });
  const paySummary=$("#payment-summary");
  if(paySummary){
    const cust=JSON.parse(sessionStorage.getItem("mim_customer")||"{}");
    paySummary.innerHTML=`<h2>অর্ডার সামারি</h2>`+getCart().map(i=>{const p=byId(i.id);
      return `<div class="sum-row"><span>${p.name} × ${i.qty}</span><span>${taka(p.price*i.qty)}</span></div>`}).join("")
      +summaryHTML()
      +(cust.name?`<p style="margin-top:14px;color:var(--muted)">ডেলিভারি: <b style="color:var(--teal-d)">${cust.name}</b>, ${cust.address||""}, ${cust.district||""}<br>মোবাইল: ${cust.phone||""}</p>`:"");
  }
  const pay=$("#payment-form");
  if(pay) pay.addEventListener("submit",e=>{
    e.preventDefault();
    if(!getCart().length){alert("কার্ট খালি — আগে পণ্য যোগ করুন।");return}
    const method=new FormData(pay).get("method");
    const t=totals();
    const order={id:"MB"+Date.now().toString().slice(-8),method,total:t.total,
      items:getCart(),customer:JSON.parse(sessionStorage.getItem("mim_customer")||"{}")};
    localStorage.setItem("mim_last_order",JSON.stringify(order));
    setCart([]);location.href="order-success.html";
  });
  const success=$("#success-box");
  if(success){
    const o=JSON.parse(localStorage.getItem("mim_last_order")||"null");
    if(o){const names={cod:"ক্যাশ অন ডেলিভারি",bkash:"বিকাশ",nagad:"নগদ",card:"কার্ড"};
      success.innerHTML=`<div class="sum-row"><span>অর্ডার নম্বর</span><b>${o.id}</b></div>
      <div class="sum-row"><span>পেমেন্ট মাধ্যম</span><span>${names[o.method]||o.method}</span></div>
      <div class="sum-row"><span>সর্বমোট</span><b>${taka(o.total)}</b></div>
      ${o.customer&&o.customer.name?`<div class="sum-row"><span>ডেলিভারি</span><span>${o.customer.name}, ${o.customer.district||""}</span></div>`:""}`;
    }
  }
  const search=$("#search-input");
  if(search){
    const run=()=>{
      const q=search.value.trim().toLowerCase();
      const found=q?PRODUCTS.filter(p=>(p.name+" "+p.catBn+" "+p.slug).toLowerCase().includes(q)):PRODUCTS;
      $("#search-grid").innerHTML=found.length?found.map(cardHTML).join("")
        :`<div class="empty" style="grid-column:1/-1"><div class="big">✿</div><h2>কিছু পাওয়া যায়নি</h2><p>অন্য শব্দ দিয়ে খুঁজুন — যেমন: কাঁথা, রুমাল, ফ্রক।</p></div>`;
      $("#search-count").textContent=q?`"${search.value.trim()}" — ${found.length}টি পণ্য পাওয়া গেছে`:"সব পণ্য";
    };
    search.addEventListener("input",run);
    const q=new URLSearchParams(location.search).get("q");
    if(q) search.value=q;
    run();
  }
  $$("[data-demo-form]").forEach(f=>f.addEventListener("submit",e=>{
    e.preventDefault();
    const msg=f.parentElement.querySelector(".form-msg")||f.querySelector(".form-msg");
    if(msg) msg.textContent="ধন্যবাদ! আপনার বার্তা পেয়েছি — শীঘ্রই যোগাযোগ করব।";
    f.reset();
  }));
});
