// Demo products (12)
    const PRODUCTS = [
      {id:'naruto-01', title:'Naruto Uzumaki Figure', brand:'Shinobi Line', price:1299, image:'https://images.unsplash.com/photo-1604275688533-38fddf3f6d63?q=80&w=800&auto=format&fit=crop'},
      {id:'sasuke-01', title:'Sasuke Uchiha Figure', brand:'Shinobi Line', price:1399, image:'https://images.unsplash.com/photo-1590649880765-91b1956b9fdd?q=80&w=800&auto=format&fit=crop'},
      {id:'sakura-01', title:'Sakura Haruno Figure', brand:'Leaf Collection', price:1199, image:'https://images.unsplash.com/photo-1546776310-eef45dd6d63c?q=80&w=800&auto=format&fit=crop'},
      {id:'kakashi-01', title:'Kakashi Hatake Figure', brand:'ANBU Series', price:1599, image:'https://images.unsplash.com/photo-1566576912321-d58ddd7a6088?q=80&w=800&auto=format&fit=crop'},
      {id:'luffy-01', title:'Monkey D. Luffy Figure', brand:'Grand Line', price:1499, image:'https://images.unsplash.com/photo-1511512578047-dfb367046420?q=80&w=800&auto=format&fit=crop'},
      {id:'zoro-01', title:'Roronoa Zoro Figure', brand:'Grand Line', price:1699, image:'https://images.unsplash.com/photo-1549880181-56a44cf4a9a7?q=80&w=800&auto=format&fit=crop'},
      {id:'sanji-01', title:'Sanji Figure', brand:'Grand Line', price:1399, image:'https://images.unsplash.com/photo-1603384690135-c96ef8f2910a?q=80&w=800&auto=format&fit=crop'},
      {id:'tanjiro-01', title:'Tanjiro Kamado Figure', brand:'Demon Series', price:1499, image:'https://images.unsplash.com/photo-1596337325020-5c0f5f17ea5e?q=80&w=800&auto=format&fit=crop'},
      {id:'nezuko-01', title:'Nezuko Kamado Figure', brand:'Demon Series', price:1399, image:'https://images.unsplash.com/photo-1604908554163-0e2a9b422a2b?q=80&w=800&auto=format&fit=crop'},
      {id:'goku-01', title:'Son Goku Figure', brand:'Saiyan Saga', price:1599, image:'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?q=80&w=800&auto=format&fit=crop'},
      {id:'vegeta-01', title:'Vegeta Figure', brand:'Saiyan Saga', price:1599, image:'https://images.unsplash.com/photo-1520975922284-9d7f4e6ea5f8?q=80&w=800&auto=format&fit=crop'},
      {id:'saitama-01', title:'Saitama Figure', brand:'One Punch', price:1299, image:'https://images.unsplash.com/photo-1592813630417-9f08d252d0bf?q=80&w=800&auto=format&fit=crop'}
    ];
    // Utils
    const money = (n)=>'₹'+Number(n).toFixed(2);
    // Storage keys
    const CART_KEY='dojo.cart.v1', WISH_KEY='dojo.wish.v1', USER_KEY='dojo.user.v1';
    const load=(k,def)=>{ try{ return JSON.parse(localStorage.getItem(k)) ?? def }catch{return def} }
    const save=(k,v)=> localStorage.setItem(k, JSON.stringify(v));

    // Cart helpers
    const cartLoad = ()=> load(CART_KEY,{});
    const cartSave = (c)=> save(CART_KEY,c);
    const cartItemsArr = (c)=> Object.entries(c).map(([key, item])=>({key,...item}));
    const cartTotalQty = (c)=> cartItemsArr(c).reduce((s,i)=>s+i.qty,0);
    const cartSubtotal = (c)=> cartItemsArr(c).reduce((s,i)=>s+i.qty*i.price,0);
    function addToCart(prod, qty=1){
      const cart=cartLoad(); const key=prod.id;
      if(cart[key]) cart[key].qty += qty; else cart[key]={id:prod.id,title:prod.title,price:prod.price,image:prod.image,qty};
      cartSave(cart); renderCartBadge();
    }
    function decCart(key){ const c=cartLoad(); if(!c[key]) return; if(c[key].qty>1) c[key].qty--; cartSave(c); }
    function remCart(key){ const c=cartLoad(); delete c[key]; cartSave(c); }

    // Wishlist
    const wishLoad=()=> load(WISH_KEY,[]);
    const wishSave=(w)=> save(WISH_KEY,w);
    function toggleWishlist(id){ const list=wishLoad(); const i=list.indexOf(id); if(i>=0) list.splice(i,1); else list.push(id); wishSave(list); }
    const inWishlist=(id)=> wishLoad().includes(id);

    // Account (mock)
    const userLoad=()=> load(USER_KEY,null);
    const userSave=(u)=> save(USER_KEY,u);
    const userClear=()=> localStorage.removeItem(USER_KEY);

    // Elements
    const gridEl=document.getElementById('grid');
    const searchInput=document.getElementById('searchInput');
    const cartBtn=document.getElementById('cartBtn');
    const wishlistBtn=document.getElementById('wishlistBtn');
    const accountBtn=document.getElementById('accountBtn');

    // Render products
    function renderGrid(items){
      gridEl.innerHTML='';
      items.forEach(p=>{
        const card=document.createElement('div');
        card.className='card';
        card.dataset.id=p.id;
        card.innerHTML=`
          <div class="media"><img src="${p.image}" alt="${p.title}" style="width:100%;height:100%;object-fit:cover"></div>
          <div class="body">
            <div class="title">${p.title}</div>
            <div class="meta">${p.brand}</div>
            <div class="price-row"><div class="price">${money(p.price)}</div></div>
            <div class="actions-row">
              <button class="btn small" data-action="add" data-id="${p.id}">Add to cart</button>
              <button class="btn small wish" data-action="wish" data-id="${p.id}">${inWishlist(p.id)?'♥ Saved':'♡ Wishlist'}</button>
            </div>
          </div>`;
        gridEl.appendChild(card);
      });
    }

    // Search
    function applySearch(){
      const q=(searchInput.value||'').toLowerCase();
      const filtered=PRODUCTS.filter(p=>p.title.toLowerCase().includes(q)||p.brand.toLowerCase().includes(q));
      renderGrid(filtered);
    }

    // Cart drawer
    function renderCartDrawer(){
      const wrap=document.getElementById('cartItems');
      const sub=document.getElementById('cartSubtotal');
      const cart=cartLoad(); const items=cartItemsArr(cart);
      wrap.innerHTML='';
      if(items.length===0){ wrap.innerHTML=`<p class="muted" style="padding:12px">Cart is empty.</p>`; sub.textContent=money(0); renderCartBadge(); return; }
      items.forEach(it=>{
        const node=document.createElement('div');
        node.className='cart-item';
        node.innerHTML=`
          <img class="cart-item-thumb" src="${it.image}" alt="">
          <div>
            <div class="cart-item-title">${it.title}</div>
            <div class="cart-item-meta">${money(it.price)} • ${it.id}</div>
          </div>
          <div class="cart-item-actions">
            <div class="qty-control">
              <button class="qty-btn" data-type="dec" data-key="${it.key}">−</button>
              <input class="qty-input" data-type="qty" data-key="${it.key}" type="number" min="1" value="${it.qty}">
              <button class="qty-btn" data-type="inc" data-key="${it.key}">+</button>
            </div>
            <div style="font-size:13px;font-weight:700">${money(it.price*it.qty)}</div>
            <button class="remove-btn" data-type="rm" data-key="${it.key}">Remove</button>
          </div>`;
        wrap.appendChild(node);
      });
      sub.textContent=money(cartSubtotal(cart));
      renderCartBadge();
    }
    function openCart(){ document.getElementById('cartOverlay').classList.add('is-open'); document.getElementById('cartDrawer').classList.add('is-open'); renderCartDrawer(); }
    function closeCart(){ document.getElementById('cartOverlay').classList.remove('is-open'); document.getElementById('cartDrawer').classList.remove('is-open'); }

    // Wishlist panel
    function renderWishlistPanel(){
      const wrap=document.getElementById('wishlistList'); const list=wishLoad(); wrap.innerHTML='';
      if(list.length===0){ wrap.innerHTML='<p class="muted">No items in wishlist.</p>'; return; }
      list.forEach(id=>{
        const p=PRODUCTS.find(x=>x.id===id); if(!p) return;
        const row=document.createElement('div');
        row.className='item';
        row.innerHTML=`
          <img src="${p.image}" alt="">
          <div style="flex:1">
            <div style="font-weight:700">${p.title}</div>
            <div class="muted">${p.brand}</div>
            <div style="margin-top:6px;font-weight:700">${money(p.price)}</div>
          </div>
          <div style="display:grid;gap:6px">
            <button class="btn small" data-wish-add="${p.id}">Add to cart</button>
            <button class="btn small outline" data-wish-rem="${p.id}">Remove</button>
          </div>`;
        wrap.appendChild(row);
      });
    }

    // Account panel
    function renderAccountPanel(){
      const wrap=document.getElementById('accountCardWrap'); const user=userLoad(); wrap.innerHTML='';
      const card=document.createElement('div'); card.className='item';
      card.innerHTML = user ? `
        <img src="https://images.unsplash.com/photo-1547425260-76bcadfb4f2c?q=80&w=200&auto=format&fit=crop" alt="">
        <div style="flex:1">
          <div style="font-weight:700">Welcome back</div>
          <div class="muted">${user.email}</div>
          <div style="margin-top:8px;display:flex;gap:8px">
            <button class="btn small" id="openAccountModal">Manage</button>
            <button class="btn small outline" id="logoutInline">Log out</button>
          </div>
        </div>` : `
        <img src="https://images.unsplash.com/photo-1547425260-76bcadfb4f2c?q=80&w=200&auto=format&fit=crop" alt="">
        <div style="flex:1">
          <div style="font-weight:700">Guest</div>
          <div class="muted">Sign in to save wishlist and orders.</div>
          <div style="margin-top:8px">
            <button class="btn small" id="openAccountModal">Sign in</button>
          </div>
        </div>`;
      wrap.appendChild(card);
    }

    // Badge
    function renderCartBadge(){ const badge=document.getElementById('cartBtn'); const count=cartTotalQty(cartLoad()); badge.setAttribute('value', count>0? String(count): '0'); }

    // Tabs
    document.querySelectorAll('.tab').forEach(btn=>{
      btn.addEventListener('click', ()=>{
        document.querySelectorAll('.tab').forEach(b=>b.classList.remove('active'));
        btn.classList.add('active');
        document.querySelectorAll('.panel').forEach(p=>p.classList.remove('active'));
        document.getElementById(btn.dataset.tab).classList.add('active');
        if(btn.dataset.tab==='wishlistPanel') renderWishlistPanel();
        if(btn.dataset.tab==='accountPanel') renderAccountPanel();
      });
    });

    // Mobile burger toggles actions bar visibility
    document.getElementById('burgerBtn').addEventListener('click', ()=>{
      const bar=document.getElementById('actionsBar');
      bar.style.display = bar.style.display==='none' ? '' : 'none';
    });

    // Global click handlers
    document.addEventListener('click',(e)=>{
      // Product buttons
      if(e.target?.dataset?.action==='add'){ const p=PRODUCTS.find(x=>x.id===e.target.dataset.id); addToCart(p,1); openCart(); }
      if(e.target?.dataset?.action==='wish'){ const id=e.target.dataset.id; toggleWishlist(id); applySearch(); if(document.getElementById('wishlistPanel').classList.contains('active')) renderWishlistPanel(); }
      // Wishlist panel
      if(e.target?.dataset?.wishAdd){ const p=PRODUCTS.find(x=>x.id===e.target.dataset.wishAdd); addToCart(p,1); openCart(); }
      if(e.target?.dataset?.wishRem){ wishSave(wishLoad().filter(x=>x!==e.target.dataset.wishRem)); renderWishlistPanel(); applySearch(); }
      // Header buttons
      if(e.target===cartBtn || e.target.closest('#cartBtn')) openCart();
      if(e.target===wishlistBtn || e.target.closest('#wishlistBtn')) document.querySelector('.tab[data-tab="wishlistPanel"]').click();
      if(e.target===accountBtn || e.target.closest('#accountBtn')) openAccountModal();
      if(e.target.id==='openWishlist') document.querySelector('.tab[data-tab="wishlistPanel"]').click();
      if(e.target.id==='shopNow'){ document.querySelector('.tab[data-tab="shopPanel"]').click(); window.scrollTo({top: document.querySelector('#shopPanel').offsetTop - 80, behavior:'smooth'}); }
    });

    // Cart drawer events
    document.getElementById('cartOverlay').addEventListener('click', closeCart);
    document.querySelector('.cart-close').addEventListener('click', closeCart);
    document.getElementById('cartItems').addEventListener('click',(e)=>{
      const t=e.target; const type=t?.dataset?.type; const key=t?.dataset?.key;
      if(type==='inc'&&key){ const c=cartLoad(); if(!c[key]) return; c[key].qty++; cartSave(c); renderCartDrawer(); }
      if(type==='dec'&&key){ const c=cartLoad(); if(!c[key]) return; if(c[key].qty>1){ c[key].qty--; cartSave(c); renderCartDrawer(); } }
      if(type==='rm'&&key){ remCart(key); renderCartDrawer(); }
    });
    document.getElementById('cartItems').addEventListener('change',(e)=>{
      const t=e.target; if(t?.dataset?.type==='qty'){ const key=t.dataset.key; const val=Math.max(1,parseInt(t.value||'1',10)); const c=cartLoad(); if(!c[key]) return; c[key].qty=val; cartSave(c); renderCartDrawer(); }
    });

    // Search
    document.getElementById('searchInput').addEventListener('input', applySearch);

    // Account modal
    const accountOverlay=document.getElementById('accountOverlay');
    const accountModal=document.getElementById('accountModal');
    function openAccountModal(){ accountOverlay.classList.add('open'); accountModal.style.display='grid'; renderAccountUI(); }
    function closeAccountModal(){ accountOverlay.classList.remove('open'); accountModal.style.display='none'; }
    document.getElementById('closeAccount').addEventListener('click', closeAccountModal);
    accountOverlay.addEventListener('click', closeAccountModal);
    document.getElementById('loginBtn').addEventListener('click', ()=>{
      const email=document.getElementById('email').value.trim(); const pass=document.getElementById('password').value.trim();
      if(!email||!pass){ alert('Enter email and password'); return; }
      userSave({email}); renderAccountUI();
    });
    document.getElementById('logoutBtn').addEventListener('click', ()=>{ userClear(); renderAccountUI(); });
    document.addEventListener('click',(e)=>{ if(e.target.id==='openAccountModal') openAccountModal(); if(e.target.id==='logoutInline'){ userClear(); renderAccountUI(); renderAccountPanel(); } });
    document.getElementById('gotoAccount').addEventListener('click', ()=>{ closeAccountModal(); document.querySelector('.tab[data-tab="accountPanel"]').click(); });

    function renderAccountUI(){
      const user=userLoad();
      document.getElementById('accountStatus').textContent = user ? 'Signed in' : 'Sign in to sync wishlist and orders.';
      document.getElementById('authForm').style.display = user ? 'none' : 'block';
      document.getElementById('accountInfo').style.display = user ? 'block' : 'none';
      document.getElementById('infoEmail').textContent = user ? user.email : '';
      renderAccountPanel();
    }

    // Init
    document.getElementById('year').textContent = new Date().getFullYear();
    renderGrid(PRODUCTS);
    applySearch();
    renderCartBadge();
    renderWishlistPanel();
    renderAccountPanel();