const dishes=[
{id:1,name:"Filé ao molho de vinho",category:"Carnes",price:"R$ 68,00",size:"Serve 1 pessoa",description:"Filé mignon, risoto de parmesão e legumes salteados.",image:"https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=900&q=85",model:"file-ao-molho-de-vinho.glb",usdz:"file-ao-molho-de-vinho.usdz"},
{id:2,name:"Ravioli da casa",category:"Massas",price:"R$ 52,00",size:"Serve 1 pessoa",description:"Ravioli recheado, molho de tomate e manjericão fresco.",image:"https://images.unsplash.com/photo-1473093295043-cdd812d0e601?auto=format&fit=crop&w=900&q=85",model:"ravioli-da-casa.glb",usdz:"ravioli-da-casa.usdz"},
{id:3,name:"Salmão grelhado",category:"Peixes",price:"R$ 74,00",size:"Serve 1 pessoa",description:"Salmão, purê de batata doce e ervas frescas.",image:"https://images.unsplash.com/photo-1467003909585-2f8a72700288?auto=format&fit=crop&w=900&q=85",model:"salmao-grelhado.glb",usdz:"salmao-grelhado.usdz"},
{id:4,name:"Risoto de cogumelos",category:"Vegetariano",price:"R$ 49,00",size:"Serve 1 pessoa",description:"Arroz arbóreo, cogumelos e azeite trufado.",image:"https://images.unsplash.com/photo-1476124369491-e7addf5db371?auto=format&fit=crop&w=900&q=85",model:"risoto-de-cogumelos.glb",usdz:"risoto-de-cogumelos.usdz"},
{id:5,name:"Picanha brasileira",category:"Carnes",price:"R$ 82,00",size:"Serve 2 pessoas",description:"Picanha, arroz de alho e farofa crocante.",image:"https://images.unsplash.com/photo-1558030006-450675393462?auto=format&fit=crop&w=900&q=85",model:"picanha-brasileira.glb",usdz:"picanha-brasileira.usdz"},
{id:6,name:"Nhoque de abóbora",category:"Massas",price:"R$ 46,00",size:"Serve 1 pessoa",description:"Nhoque artesanal, manteiga de sálvia e parmesão.",image:"https://images.unsplash.com/photo-1551183053-bf91a1d81141?auto=format&fit=crop&w=900&q=85",model:"nhoque-de-abobora.glb",usdz:"nhoque-de-abobora.usdz"},
{id:7,name:"Suco verde",category:"Bebidas",price:"R$ 18,00",size:"300 ml",description:"Limão, maçã verde, hortelã, couve e gengibre.",image:"suco-verde.jpg",model:"suco-verde.glb",usdz:"suco-verde.usdz"},
{id:8,name:"Caipirinha da casa",category:"Bebidas",price:"R$ 24,00",size:"200 ml",description:"Cachaça artesanal, limão fresco e açúcar.",image:"caipirinha.jpg",model:"caipirinha.glb",usdz:"caipirinha.usdz"},
{id:9,name:"Refrigerante cola",category:"Bebidas",price:"R$ 8,00",size:"350 ml",description:"Refrigerante sabor cola gelado.",image:"refrigerante-cola.jpg",model:"refrigerante-cola.glb",usdz:"refrigerante-cola.usdz"},
{id:10,name:"Refrigerante de laranja",category:"Bebidas",price:"R$ 8,00",size:"350 ml",description:"Refrigerante de laranja gelado.",image:"refrigerante-laranja.jpg",model:"refrigerante-laranja.glb",usdz:"refrigerante-laranja.usdz"},
{id:11,name:"Refrigerante de limão",category:"Bebidas",price:"R$ 8,00",size:"350 ml",description:"Refrigerante de limão gelado.",image:"refrigerante-limao.jpg",model:"refrigerante-limao.glb",usdz:"refrigerante-limao.usdz"},
{id:12,name:"Brownie de chocolate",category:"Sobremesas",price:"R$ 22,00",size:"1 porção",description:"Brownie quente, chocolate e crosta crocante.",image:"brownie.jpg",model:"brownie.glb",usdz:"brownie.usdz"},
{id:13,name:"Tiramisù",category:"Sobremesas",price:"R$ 28,00",size:"1 porção",description:"Creme de mascarpone, café e cacau.",image:"tiramisu.jpg",model:"tiramisu.glb",usdz:"tiramisu.usdz"}];

let selected=dishes[0],activeCategory="Todos",rotation=-8;
let cart=[];
const plate=document.getElementById("plateModel");
const stage=document.getElementById("stage");

function parsePrice(price){
  return Number(price.replace("R$ ","").replace(".","").replace(",","."));
}

function formatPrice(value){
  return value.toLocaleString("pt-BR",{style:"currency",currency:"BRL"});
}

function renderCart(){
  const items=document.getElementById("cartItems");
  document.getElementById("cartCount").textContent=cart.length;
  if(!cart.length){
    items.innerHTML='<p class="cart-empty">Seu carrinho está vazio.</p>';
  }else{
    items.innerHTML=cart.map((dish,index)=>`
      <div class="cart-item">
        <img src="${dish.image}" alt="${dish.name}">
        <div><strong>${dish.name}</strong><span>${dish.price}</span></div>
        <button data-cart-remove="${index}" aria-label="Remover ${dish.name}">×</button>
      </div>`).join("");
  }
  document.getElementById("cartTotal").textContent=formatPrice(cart.reduce((sum,dish)=>sum+parsePrice(dish.price),0));
}

function addToCart(dish){
  cart.push(dish);
  renderCart();
  showToast(`${dish.name} foi adicionado ao carrinho`);
}

function openCart(){
  document.getElementById("cartPanel").classList.add("open");
  document.getElementById("cartOverlay").classList.add("open");
}

function closeCart(){
  document.getElementById("cartPanel").classList.remove("open");
  document.getElementById("cartOverlay").classList.remove("open");
}

document.getElementById("cartToggle").addEventListener("click",openCart);
document.getElementById("cartClose").addEventListener("click",closeCart);
document.getElementById("cartOverlay").addEventListener("click",closeCart);
document.getElementById("cartItems").addEventListener("click",e=>{
  const remove=e.target.closest("[data-cart-remove]");
  if(!remove)return;
  cart.splice(Number(remove.dataset.cartRemove),1);
  renderCart();
});
document.getElementById("checkoutButton").addEventListener("click",()=>{
  if(!cart.length){showToast("Seu carrinho está vazio");return;}
  const purchasedItems=cart.length;
  registerPurchaseOrVisit("purchase",purchasedItems);
  showToast(`Pedido finalizado — ${purchasedItems} ${purchasedItems===1?"item":"itens"} registrados`);
  cart=[];
  renderCart();
  closeCart();
});
document.getElementById("buyMain").addEventListener("click",()=>{
  addToCart(selected);
  openCart();
});
renderCart();

const VALID_LOGIN={email:"maria@sabor.com",password:"123456"};
const loginScreen=document.getElementById("loginScreen");
const loginForm=document.getElementById("loginForm");
const loginError=document.getElementById("loginError");

if(sessionStorage.getItem("sabor-auth")==="true") loginScreen.classList.add("logged-out-hidden");

loginForm.addEventListener("submit",e=>{
  e.preventDefault();
  const email=document.getElementById("loginEmail").value.trim().toLowerCase();
  const password=document.getElementById("loginPassword").value;
  if(email!==VALID_LOGIN.email){loginError.textContent="E-mail não encontrado. Use a conta cadastrada.";loginForm.classList.remove("shake");void loginForm.offsetWidth;loginForm.classList.add("shake");return;}
  if(password!==VALID_LOGIN.password){loginError.textContent="Senha incorreta. Tente novamente.";loginForm.classList.remove("shake");void loginForm.offsetWidth;loginForm.classList.add("shake");return;}
  loginError.textContent="";
  sessionStorage.setItem("sabor-auth","true");
  loginScreen.classList.add("logged-out-hidden");
  showToast("Login realizado com sucesso");
});

const loyaltyDefaults={total:7,cycle:7,rewards:[{visit:5,label:"Bônus surpresa"},{visit:10,label:"Sobremesa grátis"},{visit:20,label:"Bônus especial"}]};
const savedLoyalty=JSON.parse(localStorage.getItem("sabor-loyalty")||"null");
let loyalty=savedLoyalty&&Number.isFinite(savedLoyalty.total)?savedLoyalty:loyaltyDefaults;

function renderLoyalty(){
  const cycle=loyalty.total%10;
  const shownCycle=cycle===0&&loyalty.total>0?10:cycle;
  document.getElementById("totalVisits").textContent=loyalty.total;
  document.getElementById("cycleText").textContent=`${shownCycle} de 10 compras`;
  document.getElementById("stampGrid").innerHTML=Array.from({length:10},(_,i)=>{
    const number=i+1;
    return `<div class="stamp ${number<=shownCycle?"done":""} ${number===10?"reward":""}" title="${number===10?"Sobremesa grátis":"Compra"}">${number===10?"★":number}</div>`;
  }).join("");
  const remaining=10-shownCycle;
  document.getElementById("loyaltyMessage").textContent=remaining===0?
    "Você ganhou uma sobremesa grátis neste ciclo!" :
    `Faltam ${remaining} ${remaining===1?"compra":"compras"} para ganhar uma sobremesa grátis.`;
}

function registerPurchaseOrVisit(source="manual",amount=1){
  const previousTotal=loyalty.total;
  loyalty.total+=amount;
  const reached=[];
  for(const milestone of [5,15,25]){
    if(previousTotal<milestone && loyalty.total>=milestone){
      reached.push(milestones[milestone]);
    }
  }
  if(reached.length) celebrateMilestone(reached.join(" "));
  const completedCycles=Math.floor(loyalty.total/10)-Math.floor(previousTotal/10);
  if(completedCycles>0){
    loyalty.rewardsEarned=(loyalty.rewardsEarned||0)+completedCycles;
  }
  localStorage.setItem("sabor-loyalty",JSON.stringify(loyalty));
  renderLoyalty();
  showLoyaltyPopup(source,amount);
}

let loyaltyPopupTimer=null;
function showLoyaltyPopup(source,amount=1){
  const popup=document.getElementById("loyaltyPopup");
  const cycle=loyalty.total%10;
  const shownCycle=cycle===0&&loyalty.total>0?10:cycle;
  document.getElementById("popupProgress").textContent=`${shownCycle} de 10 compras`;
  document.getElementById("popupProgressBar").style.width=`${shownCycle*10}%`;
  document.getElementById("popupBalloons").innerHTML=Array.from({length:10},(_,i)=>`<span class="popup-balloon ${i<shownCycle?"done":""}"></span>`).join("");
  document.getElementById("popupMessage").textContent=shownCycle===10?
    "Ciclo completo: você ganhou uma sobremesa grátis!" :
    source==="purchase"?`${amount} ${amount===1?"compra registrada":"compras registradas"} no programa de fidelidade.`:"Compra registrada no programa de fidelidade.";
  popup.classList.add("show");
  clearTimeout(loyaltyPopupTimer);
  loyaltyPopupTimer=setTimeout(()=>popup.classList.remove("show"),5000);
}

document.getElementById("closeLoyaltyPopup").addEventListener("click",()=>{
  document.getElementById("loyaltyPopup").classList.remove("show");
  clearTimeout(loyaltyPopupTimer);
});

const milestones={
  5:"Meta 5 alcançada — Bebida grátis!",
  15:"Meta 15 alcançada — Almoço grátis!",
  25:"Meta 25 alcançada — Rodízio grátis!"
};

function celebrateMilestone(text){
  const celebration=document.getElementById("celebration");
  celebration.innerHTML="";
  celebration.classList.add("active");
  const message=document.createElement("div");
  message.className="celebration-message";
  message.textContent=text;
  celebration.appendChild(message);
  const colors=["#792a32","#c99d62","#66d7b5","#f5eadb","#d96b73"];
  for(let i=0;i<10;i++){
    const balloon=document.createElement("span");
    balloon.className="floating-balloon";
    balloon.style.left=`${8+i*9}%`;
    balloon.style.setProperty("--balloon-color",colors[i%colors.length]);
    balloon.style.setProperty("--float-time",`${3.2+(i%4)*0.35}s`);
    balloon.style.animationDelay=`${(i%5)*0.12}s`;
    celebration.appendChild(balloon);
    if(typeof balloon.animate==="function"){
      balloon.animate([
        {transform:"translateY(0) rotate(-6deg)",opacity:0},
        {transform:"translateY(-10vh) rotate(2deg)",opacity:1,offset:.12},
        {transform:`translateY(-${window.innerHeight+140}px) rotate(${i%2?18:-18}deg)`,opacity:.9}
      ],{duration:3400+(i%4)*180,delay:(i%5)*120,fill:"forwards",easing:"ease-in"});
    }
  }
  for(let i=0;i<45;i++){
    const confetti=document.createElement("span");
    confetti.className="confetti";
    confetti.style.left=`${Math.random()*100}%`;
    confetti.style.setProperty("--confetti-color",colors[i%colors.length]);
    confetti.style.setProperty("--confetti-time",`${2.2+Math.random()*1.8}s`);
    confetti.style.animationDelay=`${Math.random()*0.7}s`;
    celebration.appendChild(confetti);
    if(typeof confetti.animate==="function"){
      confetti.animate([
        {transform:"translateY(-20px) rotate(0deg)",opacity:1},
        {transform:`translateY(${window.innerHeight+80}px) translateX(${(i%2?1:-1)*(20+Math.random()*80)}px) rotate(${360+Math.random()*720}deg)`,opacity:.85}
      ],{duration:2200+Math.random()*1400,delay:Math.random()*700,fill:"forwards",easing:"linear"});
    }
  }
  setTimeout(()=>{celebration.innerHTML="";celebration.classList.remove("active");},5200);
}

renderLoyalty();

function selectDish(dish, scrollToTop=true){
  selected=dish;
  document.getElementById("dishName").textContent=dish.name;
  document.getElementById("dishDescription").textContent=dish.description;
  document.getElementById("dishPrice").textContent=dish.price;
  document.getElementById("dishSize").textContent=dish.size;
  const model=document.getElementById("dishModel");
  const fallback=document.getElementById("dishFallback");
  if(dish.model){
    model.style.display="block";fallback.style.display="none";model.src=dish.model;model.setAttribute("ios-src",dish.usdz);model.alt=dish.name;
  }else{
    model.style.display="none";fallback.style.display="block";fallback.src=dish.image;fallback.alt=dish.name;
  }
  const cameraModel=document.getElementById("cameraDishModel");
  const cameraFallback=document.getElementById("cameraFallback");
  if(dish.model){cameraModel.style.display="block";cameraFallback.style.display="none";cameraModel.src=dish.model;cameraModel.setAttribute("ios-src",dish.usdz);cameraModel.alt=dish.name;}
  else{cameraModel.style.display="none";cameraFallback.style.display="block";cameraFallback.src=dish.image;cameraFallback.alt=dish.name;}
  document.querySelectorAll(".dish-card").forEach(card=>card.classList.toggle("active",Number(card.dataset.id)===dish.id));
  if(scrollToTop) window.scrollTo({top:0,behavior:"smooth"});
}

function renderDishes(category="Todos"){
  const filtered=category==="Todos"?dishes:
    category==="Pratos"?dishes.filter(d=>!["Bebidas","Sobremesas"].includes(d.category)):
    dishes.filter(d=>d.category===category);
  if(!filtered.length){
    document.getElementById("dishGrid").innerHTML='<p class="empty-category">Nenhum item encontrado nesta categoria.</p>';
    return;
  }
  document.getElementById("dishGrid").innerHTML=filtered.map(d=>`
    <article class="dish-card ${d.id===selected.id?"active":""}" data-id="${d.id}">
      <div class="card-model-wrap">
        <span class="card-ar">VER EM AR</span>
        ${d.model?`<model-viewer class="card-model" src="${d.model}" ios-src="${d.usdz}" alt="${d.name}" ar ar-modes="webxr scene-viewer quick-look" ar-scale="fixed" camera-controls touch-action="pan-y" interaction-prompt="none" shadow-intensity="0.8" environment-image="neutral"><button slot="ar-button" class="card-ar-button">Ver em AR</button></model-viewer>`:`<div class="card-photo-3d" style="--photo:url('${d.image}')"><div class="card-photo-shadow"></div></div>`}
      </div>
      <div class="dish-card-body"><h3>${d.name}</h3><p>${d.description}</p><div class="card-details"><span><b>♙</b> ${d.size}</span><strong>${d.price}</strong></div><div class="card-actions"><button class="card-table-button" data-ar-id="${d.id}">Ver em AR <span>→</span></button><button class="buy-button" data-buy-id="${d.id}">Comprar</button></div></div>
    </article>`).join("");
}

renderDishes();selectDish(selected,false);
document.getElementById("categoryTabs").addEventListener("click",e=>{
  const button=e.target.closest("button[data-category]");
  if(!button)return;
  activeCategory=button.dataset.category;
  document.querySelectorAll(".category-tabs button").forEach(b=>b.classList.remove("active"));
  document.querySelectorAll(".category-tabs button").forEach(b=>b.setAttribute("aria-pressed",String(b===button)));
  button.classList.add("active");
  renderDishes(activeCategory);
  const filtered=activeCategory==="Todos"?dishes:
    activeCategory==="Pratos"?dishes.filter(d=>!["Bebidas","Sobremesas"].includes(d.category)):
    dishes.filter(d=>d.category===activeCategory);
  selectDish(filtered[0],false);
});
document.getElementById("dishGrid").addEventListener("click",e=>{
  const buy=e.target.closest("[data-buy-id]");
  if(buy){
    e.stopPropagation();
    const dish=dishes.find(item=>item.id===Number(buy.dataset.buyId));
    addToCart(dish);
    openCart();
    return;
  }
  const arButton=e.target.closest("[data-ar-id]");
  if(arButton){
    e.stopPropagation();
    const dish=dishes.find(item=>item.id===Number(arButton.dataset.arId));
    selectDish(dish,false);
    openAR(dish);
    return;
  }
  const card=e.target.closest(".dish-card");if(!card)return;
  selectDish(dishes.find(d=>d.id===Number(card.dataset.id)));
});

document.getElementById("menuButton").onclick=()=>document.getElementById("drawer").classList.add("open");
document.getElementById("drawerClose").onclick=()=>document.getElementById("drawer").classList.remove("open");
document.getElementById("drawer").addEventListener("click",e=>{
  if(e.target.closest('a[href="#fidelidade"]')){
    e.preventDefault();
    document.getElementById("fidelidade").classList.add("page-open");
    document.body.style.overflow="hidden";
    document.getElementById("drawer").classList.remove("open");
    return;
  }
  const link=e.target.closest("[data-drawer-category]");
  if(!link)return;
  e.preventDefault();
  const category=link.dataset.drawerCategory;
  const tab=[...document.querySelectorAll(".category-tabs button")].find(button=>button.dataset.category===category);
  if(tab) tab.click();
  document.getElementById("drawer").classList.remove("open");
  document.getElementById("menu").scrollIntoView({behavior:"smooth",block:"start"});
});
document.querySelector(".header-nav").addEventListener("click",e=>{
  const link=e.target.closest("[data-header-category]");
  if(!link){
    if(e.target.closest('a[href="#fidelidade"]')){
      e.preventDefault();
      document.getElementById("fidelidade").classList.add("page-open");
      document.body.style.overflow="hidden";
    }
    return;
  }
  e.preventDefault();
  const tab=[...document.querySelectorAll(".category-tabs button")].find(button=>button.dataset.category===link.dataset.headerCategory);
  if(tab) tab.click();
  document.getElementById("menu").scrollIntoView({behavior:"smooth",block:"start"});
});

document.getElementById("loyaltyClose").addEventListener("click",()=>{
  document.getElementById("fidelidade").classList.remove("page-open");
  document.body.style.overflow="";
});

let stream=null;
async function openAR(dish=selected){
  if(dish.model && /iPhone|iPad|iPod/i.test(navigator.userAgent)){
    const usdzUrl=new URL(dish.usdz,window.location.href).href;
    window.location.href=usdzUrl;
    return;
  }
  const cameraView=document.getElementById("cameraView");
  cameraView.classList.add("active");
  const cameraModel=document.getElementById("cameraDishModel");
  const cameraFallback=document.getElementById("cameraFallback");
  if(dish.model){cameraModel.style.display="block";cameraFallback.style.display="none";cameraModel.src=dish.model;cameraModel.setAttribute("ios-src",dish.usdz);cameraModel.alt=dish.name;}
  else{cameraModel.style.display="none";cameraFallback.style.display="block";cameraFallback.src=dish.image;cameraFallback.alt=dish.name;}
  if(dish.model){
    try{
      if(!cameraModel.loaded){
        await new Promise((resolve,reject)=>{
          const timeout=setTimeout(()=>reject(new Error("timeout")),12000);
          cameraModel.addEventListener("load",()=>{clearTimeout(timeout);resolve();},{once:true});
          cameraModel.addEventListener("error",()=>{clearTimeout(timeout);reject(new Error("model-error"));},{once:true});
        });
      }
      if(cameraModel.canActivateAR){
        await cameraModel.activateAR();
        return;
      }
    }catch(error){
      showToast("Modelo não abriu em AR. Tentando visualização 3D.");
    }
  }
  showToast("AR não disponível neste aparelho — visualização 3D ativa");
  if(navigator.mediaDevices?.getUserMedia){
    try{
      stream=await navigator.mediaDevices.getUserMedia({video:{facingMode:"environment"},audio:false});
      document.getElementById("camera").srcObject=stream;
    }catch(error){showToast("Câmera indisponível — visualização 3D ativa");}
  }
}
document.getElementById("tableButton").onclick=()=>openAR(selected);
/*
document.getElementById("tableButton").onclick=async()=>{
  const cameraView=document.getElementById("cameraView");
  cameraView.classList.add("active");
  const cameraModel=document.getElementById("cameraDishModel");
  const cameraFallback=document.getElementById("cameraFallback");
  if(selected.model){cameraModel.style.display="block";cameraFallback.style.display="none";cameraModel.src=selected.model;cameraModel.setAttribute("ios-src",selected.usdz);cameraModel.alt=selected.name;}
  else{cameraModel.style.display="none";cameraFallback.style.display="block";cameraFallback.src=selected.image;cameraFallback.alt=selected.name;}
  if(navigator.mediaDevices?.getUserMedia){
    try{
      stream=await navigator.mediaDevices.getUserMedia({video:{facingMode:"environment"},audio:false});
      document.getElementById("camera").srcObject=stream;
    }catch(error){showToast("Câmera indisponível — visualização 3D ativa");}
  }else showToast("Este navegador não permite câmera; use o modo 3D");
};*/
document.getElementById("closeCamera").onclick=()=>{
  document.getElementById("cameraView").classList.remove("active");
  if(stream){stream.getTracks().forEach(track=>track.stop());stream=null;}
};
function showToast(text){const toast=document.getElementById("toast");toast.textContent=text;toast.classList.add("show");setTimeout(()=>toast.classList.remove("show"),2400)}

const cameraScaleButton=document.getElementById("cameraScale");
const cameraPlate=document.querySelector(".camera-plate");
let realScaleActive=false;
cameraScaleButton.addEventListener("click",async()=>{
  realScaleActive=!realScaleActive;
  cameraPlate.classList.toggle("real-size",realScaleActive);
  cameraScaleButton.textContent=realScaleActive?"Tamanho ajustado":"Tamanho real";

  const cameraModel=document.getElementById("cameraDishModel");
  if(realScaleActive){
    cameraModel.setAttribute("scale","1 1 1");
    cameraModel.setAttribute("ar-scale","fixed");
    if(cameraModel.canActivateAR){
      showToast("Tamanho real ativado. Use o modo AR para colocar na mesa.");
    }else{
      showToast("Visualização em tamanho real aproximado ativada.");
    }
  }else{
    cameraModel.removeAttribute("ar-scale");
    showToast("Visualização padrão restaurada.");
  }
});

