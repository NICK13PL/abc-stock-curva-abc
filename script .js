/* ===== SENHA DO PROFESSOR (para zerar o ranking): troque o texto entre aspas ===== */
const SENHA_PROFESSOR="nico1029.";

/* ===== Dados dos níveis: n=nome, q=quantidade, p=preço, per=período do consumo ===== */
const PERIODS={ano:{mult:1,label:"Consumo anual"},mes:{mult:12,label:"Consumo mensal"},tri:{mult:4,label:"Consumo trimestral"},sem:{mult:2,label:"Consumo semestral"}};
const item=(n,q,p,per="ano")=>({n,q,p,per});
const LEVELS=[
 {title:"Organize o estoque",tag:"Nível 1 · Iniciante",desc:"10 produtos com o valor anual já calculado.",showValue:true,
  help:"O valor anual já está calculado. Compare os valores, pense no acumulado e escolha a classe.",
  items:[item("Notebook corporativo",120,3200),item("Impressora térmica",180,950),item("Leitor de código",250,420),item("Cadeira de escritório",90,380),item("Papel A4 (caixa)",600,28),item("Mouse USB",500,22),item("Caneta azul (caixa)",800,9),item("Fita adesiva",700,6),item("Clips (caixa)",900,3),item("Envelope pardo",1000,1.5)]},
 {title:"Centro de distribuição",tag:"Nível 2 · Intermediário",desc:"12 produtos. Agora você faz as contas!",showValue:false,
  help:"O valor anual está escondido. Multiplique a quantidade pelo preço antes de classificar. Cuidado: preço alto não significa classe A.",
  items:[item("Coletor de dados",60,2800),item("Caixa de papelão grande",24000,4.5),item("Pallet de madeira",1800,55),item("Filme stretch (rolo)",1500,48),item("Etiqueta térmica (rolo)",2500,18),item("Luva de proteção (par)",4000,7),item("Balança industrial",6,4200),item("Lacre plástico",30000,0.35),item("Monitor de apoio",10,900),item("Capacete de segurança",150,45),item("Colete refletivo",200,22),item("Estilete",300,8)]},
 {title:"Mega operação",tag:"Nível 3 · Avançado",desc:"15 produtos com períodos de consumo diferentes.",showValue:false,
  help:"Atenção ao período! Converta tudo para consumo anual (mês × 12, trimestre × 4, semestre × 2) e depois multiplique pelo preço.",
  items:[item("Bateria de empilhadeira",5,18000,"sem"),item("Pneu de empilhadeira",18,1100,"tri"),item("Caixa plástica organizadora",500,32,"tri"),item("Pallet plástico",40,120,"mes"),item("Filme bolha (rolo)",90,65,"mes"),item("Gás GLP (cilindro)",45,140,"mes"),item("Scanner de mão",25,650),item("Rádio comunicador",30,380),item("Fita de arquear (rolo)",35,95,"mes"),item("Óleo hidráulico (litro)",120,28,"tri"),item("Etiqueta adesiva (milheiro)",40,22,"mes"),item("Extintor de incêndio",20,210),item("Marcador industrial",150,6,"mes"),item("Pano de limpeza (pacote)",60,9,"tri"),item("Prancheta",40,12,"sem")]}
];

/* ===== Quiz: a primeira alternativa de cada pergunta é a correta ===== */
const QUIZ=[
 ["Qual é o principal objetivo da Curva ABC?",["Priorizar os itens conforme sua importância no valor de consumo","Organizar os produtos em ordem alfabética","Calcular o imposto das mercadorias","Definir o salário da equipe do armazém"],"A Curva ABC serve para priorizar: mostra onde a empresa deve concentrar tempo, controle e dinheiro."],
 ["Como se calcula o valor anual de consumo de um item?",["Quantidade consumida no ano × preço unitário","Preço unitário ÷ quantidade consumida","Quantidade em estoque + preço unitário","Apenas o preço unitário"],"O impacto financeiro depende das duas coisas juntas: quanto se consome e quanto custa cada unidade."],
 ["Em qual princípio a Curva ABC se baseia?",["Princípio de Pareto (80/20)","Teorema de Pitágoras","Lei da oferta e da procura","Método PEPS"],"Pareto observou que poucas causas costumam gerar a maior parte dos efeitos. No estoque, poucos itens concentram a maior parte do valor."],
 ["Os itens da classe A normalmente são:",["Poucos em variedade, mas com grande participação no valor","Muitos em variedade e com pouco valor","Sempre os de maior preço unitário","Os que estão há mais tempo parados"],"A classe A reúne poucos itens que somam cerca de 80% do valor. Preço unitário alto, sozinho, não basta."],
 ["Qual controle é mais indicado para itens classe A?",["Rigoroso, com contagens frequentes e acompanhamento de perto","Nenhum controle","Contagem apenas a cada cinco anos","Compra sem planejamento"],"Um erro em item A custa caro, seja pela falta dele ou pelo dinheiro parado em excesso."],
 ["Qual é o primeiro passo depois de calcular o valor anual de cada item?",["Ordenar do maior para o menor valor","Somar os preços unitários","Ordenar pelo nome","Classificar todos como B"],"Sem ordenar do maior para o menor, o percentual acumulado perde o sentido."],
 ["O que é o percentual acumulado?",["A soma da participação do item com a de todos os que estão acima dele","O preço do item dividido por 100","A quantidade do item em estoque","O desconto dado pelo fornecedor"],"Ele mostra quanto do valor total já foi coberto até aquele ponto do ranking."],
 ["Um parafuso custa R$ 0,50 e a empresa consome 900.000 por ano. O que é correto afirmar?",["Ele pode ser classe A, pois movimenta R$ 450.000 por ano","Ele é sempre classe C, porque é barato","Ele não entra na Curva ABC","Só o estoque atual importa"],"900.000 × 0,50 = 450.000. Item barato com consumo enorme pode pesar muito no total."],
 ["Um item leva o acumulado de 82% para 90%. Pela regra 80/95 deste jogo, ele é:",["Classe B","Classe A","Classe C","Sem classe"],"O acumulado dele (90%) passa de 80% e não passa de 95%, então é B."],
 ["Sobre os percentuais 80%, 95% e 100%, é correto dizer que:",["São referências e podem mudar conforme a política da empresa","São fixados por lei","Valem somente para supermercados","Nunca podem ser alterados"],"Cada empresa ajusta os cortes à sua realidade. O importante é a lógica de priorização."],
 ["Um item classe C:",["Tem pouco impacto financeiro e pode ter controle mais simples","Deve ser sempre retirado do estoque","Nunca faz falta na operação","É o mais importante do estoque"],"C não significa inútil. Uma peça barata pode parar a operação, por isso muitas empresas avaliam também a criticidade."],
 ["Com que frequência a Curva ABC deve ser revisada?",["Periodicamente, pois consumo e preços mudam","Uma única vez na vida da empresa","Nunca, depois de pronta","Somente quando o armazém muda de endereço"],"Sazonalidade, preços e demanda mudam, e um item pode passar de uma classe para outra."]
];

/* ===== Utilidades ===== */
const $=id=>document.getElementById(id);
const money=v=>v.toLocaleString("pt-BR",{style:"currency",currency:"BRL"});
const num=v=>v.toLocaleString("pt-BR");
const timeFmt=s=>String(Math.floor(s/60)).padStart(2,"0")+":"+String(s%60).padStart(2,"0");
const pctFmt=v=>v.toFixed(1).replace(".",",")+"%";
const esc=t=>String(t).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
function shuffle(a){for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;}

/* ===== Jogadores e ranking (salvos no navegador) ===== */
const STORE="abcstock_players",KEYS=["l0","l1","l2","quiz"];
let memory={};
function load(){try{return JSON.parse(localStorage.getItem(STORE))||{}}catch(e){return memory}}
function save(d){memory=d;try{localStorage.setItem(STORE,JSON.stringify(d))}catch(e){}}
let player=""; // chave do jogador atual
function updatePlayer(fn){const d=load();if(!d[player])d[player]={name:cleanName(),r:{},unlocked:0};fn(d[player]);save(d);showLeader();}
const me=()=>load()[player]||{r:{},unlocked:0};
const cleanName=()=>$("playerName").value.trim().replace(/\s+/g," ");
function ranking(){
 return Object.entries(load()).map(([key,p])=>{const r=Object.values(p.r);return {key,name:p.name,r:p.r,hits:r.reduce((s,x)=>s+x.hits,0),time:r.reduce((s,x)=>s+x.time,0),pts:r.reduce((s,x)=>s+x.pts,0)}})
  .filter(p=>Object.keys(p.r).length).sort((a,b)=>b.hits-a.hits||a.time-b.time);
}
function showLeader(){const r=ranking()[0];$("best").textContent=r?`${r.name} (${r.hits})`:"—";}

/* ===== Navegação ===== */
let timerId=null,seconds=0,current=null;
function stopTimer(){clearInterval(timerId);timerId=null;}
function startTimer(el){stopTimer();seconds=0;$(el).textContent="00:00";timerId=setInterval(()=>{seconds++;$(el).textContent=timeFmt(seconds)},1000);}
function show(section){
 ["home","lobby","game","result","quiz","ranking"].forEach(id=>$(id).classList.toggle("hidden",id!==section));
 window.scrollTo(0,0);
}
function go(section){stopTimer();if(section==="lobby")renderModes();if(section==="ranking"){$("clearBtn").classList.add("hidden");renderRanking();}show(section);}

/* ===== Seleção de desafio ===== */
function renderModes(){
 const p=me(),cls=["class-c","class-b","class-a","class-a"];
 const official=(k)=>`<div class="stars small">${starsHtml((p.stars||{})[k]||0)}</div>`+(p.r[k]?`<div class="official">Nota oficial: ${p.r[k].hits}/${p.r[k].total} acertos</div>`:"");
 $("modes").innerHTML=LEVELS.map((l,i)=>`<article class="info-card mode ${cls[i]}"><h3>${l.tag}</h3><p>${l.desc}</p>${official("l"+i)}<button class="primary" data-level="${i}" ${i>p.unlocked?"disabled":""}>${i>p.unlocked?"🔒 Bloqueado":"Jogar"}</button></article>`).join("")
  +`<article class="info-card mode class-a"><h3>🧠 Quiz ABC</h3><p>12 perguntas sobre o assunto, com explicação em cada uma.</p>${official("quiz")}<button class="primary" data-quiz>Jogar quiz</button></article>`;
}
function requireName(){
 const name=cleanName();
 if(name.length<2){$("nameMsg").textContent="Digite seu nome antes de começar.";$("playerName").focus();return false;}
 $("nameMsg").textContent="";player=name.toLocaleLowerCase("pt-BR");return true;
}

/* ===== Som ===== */
let muted=false,audio=null;
try{muted=localStorage.getItem("abcstock_mute")==="1"}catch(e){}
const NOTES={ok:[660,880],combo:[660,880,1175],no:[220,160],win:[523,659,784,1047]};
function sound(type){
 if(muted)return;
 try{audio=audio||new (window.AudioContext||window.webkitAudioContext)();audio.resume();
  NOTES[type].forEach((f,i)=>{const o=audio.createOscillator(),g=audio.createGain(),t=audio.currentTime+i*.09;
   o.type=type==="no"?"square":"triangle";o.frequency.value=f;g.gain.setValueAtTime(type==="no"?.06:.14,t);g.gain.exponentialRampToValueAtTime(.001,t+.16);
   o.connect(g);g.connect(audio.destination);o.start(t);o.stop(t+.17);});
 }catch(e){}
}
function showSound(){$("soundBtn").textContent=muted?"🔇":"🔊";}

/* ===== Animações ===== */
const calm=()=>matchMedia("(prefers-reduced-motion:reduce)").matches;
function updateShelves(){document.querySelectorAll("[data-shelf]").forEach(el=>el.querySelector("b").textContent=Object.values(answers).filter(c=>c===el.dataset.shelf).length);}
function flyToShelf(from,klass){
 if(calm()||!from||!from.animate)return;
 const a=from.getBoundingClientRect(),b=document.querySelector(`[data-shelf="${klass}"]`).getBoundingClientRect();
 const box=document.createElement("div");box.className="fly";box.textContent="📦";box.style.left=a.left+"px";box.style.top=a.top+"px";document.body.appendChild(box);
 const y=Math.max(b.top,0)-a.top;
 box.animate([{transform:"none"},{transform:`translate(${b.left-a.left}px,${y}px) scale(.6) rotate(360deg)`}],{duration:600,easing:"ease-in"}).onfinish=()=>box.remove();
}
function celebrate(){
 sound("win");if(calm()||!document.body.animate)return;
 const colors=["#fb7185","#facc15","#4ade80","#38bdf8","#fb923c"];
 for(let i=0;i<70;i++){const c=document.createElement("i");c.className="confetti";c.style.left=Math.random()*100+"vw";c.style.background=colors[i%5];document.body.appendChild(c);
  c.animate([{transform:"translateY(0) rotate(0)",opacity:1},{transform:`translate(${Math.random()*120-60}px,105vh) rotate(${Math.random()*900}deg)`,opacity:.7}],{duration:1500+Math.random()*1500,delay:Math.random()*400,easing:"ease-in",fill:"backwards"}).onfinish=()=>c.remove();}
}

/* ===== Estrelas: 60% = 1, 80% = 2, 100% = 3 ===== */
function giveStars(key,rate){
 const n=rate===1?3:rate>=.8?2:rate>=.6?1:0;
 updatePlayer(x=>{x.stars=x.stars||{};x.stars[key]=Math.max(x.stars[key]||0,n)});return n;
}
const starsHtml=n=>[0,1,2].map(i=>`<span class="${i<n?"on":""}">★</span>`).join("");

/* ===== Tutorial guiado ===== */
const TUT_TABLE=`<p class="muted">Cadeado: 400 un. × R$ 20<br>Trena: 50 un. × R$ 30<br>Cola: 100 un. × R$ 5</p>`;
const TUT=[
 {t:"1. Calcule o valor anual",q:TUT_TABLE+"<p>Quanto o <b>Cadeado</b> movimenta por ano?</p>",o:["R$ 420","R$ 8.000","R$ 20"],r:1,h:"Multiplique a quantidade pelo preço: 400 × 20."},
 {t:"2. Ordene",q:"<p>Cadeado: R$ 8.000 · Trena: R$ 1.500 · Cola: R$ 500</p><p>Quem fica em <b>primeiro</b> no ranking?</p>",o:["Cola","Trena","Cadeado"],r:2,h:"A ordem é do maior valor para o menor."},
 {t:"3. Classifique o Cadeado",q:"<p>Total: R$ 10.000. O Cadeado sozinho acumula <b>80%</b>.</p>",o:["A","B","C"],r:0,h:"Até 80% acumulado é classe A."},
 {t:"4. Classifique a Trena",q:"<p>80% + 15% = <b>95%</b> acumulado.</p>",o:["A","B","C"],r:1,h:"Acima de 80% e até 95% é classe B."},
 {t:"5. Classifique a Cola",q:"<p>95% + 5% = <b>100%</b> acumulado.</p>",o:["A","B","C"],r:2,h:"Acima de 95% é classe C."}
];
let tutStep=0,tutDone=null;
function openTutorial(done){tutStep=0;tutDone=done;renderTutorial();$("tutModal").classList.remove("hidden");}
function renderTutorial(){
 const s=TUT[tutStep];$("tutTitle").textContent=s.t;$("tutMsg").textContent="";
 $("tutBody").innerHTML=s.q+s.o.map((o,i)=>`<button type="button" class="q-opt" data-tut="${i}">${o}</button>`).join("");
}
function closeTutorial(){
 $("tutModal").classList.add("hidden");if(player)updatePlayer(x=>x.tut=true);
 const done=tutDone;tutDone=null;if(done)done();
}
function answerTutorial(i){
 const s=TUT[tutStep];
 if(i!==s.r){sound("no");$("tutMsg").textContent="Quase! "+s.h;return;}
 sound("ok");if(++tutStep<TUT.length)renderTutorial();else closeTutorial();
}

/* ===== Jogo de classificação ===== */
let level=0,products=[],answers={},score=0,streak=0,isOfficial=false;
function buildProducts(lv){
 const list=LEVELS[lv].items.map((p,i)=>({...p,id:i,annual:p.q*PERIODS[p.per].mult}));
 list.forEach(p=>p.value=Math.round(p.annual*p.p*100)/100);
 const sorted=[...list].sort((a,b)=>b.value-a.value),total=sorted.reduce((s,p)=>s+p.value,0);
 let acc=0;
 sorted.forEach((p,i)=>{p.rank=i+1;p.before=acc/total*100;acc+=p.value;p.total=total;p.pct=p.value/total*100;p.acc=acc/total*100;p.correctClass=p.acc<=80?"A":p.acc<=95?"B":"C";});
 return list;
}
function start(lv){
 clearTimeout(toastId);level=lv;products=shuffle(buildProducts(lv));answers={};score=0;streak=0;$("combo").textContent="";updateShelves();current="l"+lv;
 isOfficial=!me().r[current];
 const L=LEVELS[lv];
 $("levelEyebrow").textContent=L.tag+(isOfficial?" · Valendo para o ranking":" · Treino");
 $("levelTitle").textContent=L.title;$("levelHelp").textContent=L.help;
 $("score").textContent=0;$("feedback").innerHTML="";
 renderProducts();updateProgress();$("helpBox").open=matchMedia("(min-width:900px)").matches;show("game");startTimer("timer");
}
function renderProducts(){
 const L=LEVELS[level];
 $("products").innerHTML=products.map(p=>{const chosen=answers[p.id];return `<article class="product">
  <div class="product-top"><span class="product-name">${p.n}</span><span class="sku">SKU-${(level+1)*100+p.id+1}</span></div>
  <div class="product-meta">${PERIODS[p.per].label}: <strong>${num(p.q)} un.</strong><br>Preço unitário: <strong>${money(p.p)}</strong></div>
  ${L.showValue?`<div class="value">${money(p.value)}</div>`:`<div class="value hidden-value">Valor anual: calcule você 🧮</div>`}
  <div class="choice" aria-label="Escolha a classe do produto ${p.n}">
   ${["A","B","C"].map(c=>`<button type="button" class="${c.toLowerCase()} ${chosen===c?"selected":""}" data-id="${p.id}" data-class="${c}" ${chosen?"disabled":""} aria-pressed="${chosen===c}">${c}</button>`).join("")}
  </div></article>`}).join("");
}
const hitsNow=()=>products.filter(p=>answers[p.id]===p.correctClass).length;
/* A nota oficial é gravada a cada resposta: reiniciar no meio não dá uma segunda chance. */
function saveOfficial(hits,total,pts){if(isOfficial)updatePlayer(x=>x.r[current]={hits,total,time:seconds,pts});}
let toastId=null;
function hideToast(){clearTimeout(toastId);toastId=setTimeout(()=>$("feedback").innerHTML="",3500);}
function choose(id,klass){
 if(answers[id])return;
 const p=products.find(x=>x.id===id);answers[id]=klass;
 const card=document.querySelector(`[data-id="${id}"][data-class="${klass}"]`);
 flyToShelf(card,klass);
 if(klass===p.correctClass){streak++;const gain=streak>=3?200:100;score+=gain;sound(streak>=3?"combo":"ok");
  $("feedback").innerHTML=`<div class="feedback good">✓ Boa! +${gain} · ${p.n} é classe ${p.correctClass}.</div>`}
 else{streak=0;score=Math.max(0,score-25);sound("no");$("feedback").innerHTML=`<div class="feedback bad">✕ Não foi dessa vez. ${p.n} pertence à classe ${p.correctClass}. No final você verá o porquê.</div>`}
 $("combo").textContent=streak>=3?`🔥 Em chamas! ${streak} seguidos`:streak===2?"⚡ Mais 1 para o combo":"";
 $("score").textContent=score;if(matchMedia("(max-width:899px),(max-height:650px)").matches)hideToast();saveOfficial(hitsNow(),products.length,score);renderProducts();updateProgress();updateShelves();
 document.querySelector(`[data-id="${id}"]`).closest(".product").classList.add(klass===p.correctClass?"pop":"shake");
}
function updateProgress(){
 const n=Object.keys(answers).length;$("counter").textContent=`${n}/${products.length}`;$("progressBar").style.width=(n/products.length*100)+"%";$("finishBtn").disabled=n!==products.length;
}
function finish(){
 if(Object.keys(answers).length!==products.length)return;
 stopTimer();const correct=hitsNow(),rate=correct/products.length;
 saveOfficial(correct,products.length,score);
 if(rate>=.6)updatePlayer(x=>x.unlocked=Math.max(x.unlocked,Math.min(level+1,LEVELS.length-1)));
 $("resultWho").textContent=`${cleanName()} · ${LEVELS[level].tag}`;
 $("finalScore").textContent=score;$("correct").textContent=correct;$("wrong").textContent=products.length-correct;$("finalTime").textContent=timeFmt(seconds);
 $("grade").textContent=rate===1?"🏅 Gestor de Estoque Sênior":rate>=.7?"🥈 Analista Pleno":rate>=.4?"🥉 Analista Júnior":"📘 Estagiário de Logística";
 $("record").textContent=isOfficial?"✅ Resultado registrado no ranking":"Treino: não altera o ranking";
 $("resultMessage").textContent=rate===1?"Excelente! Você dominou este nível.":rate>=.6?"Muito bom! Leia as explicações abaixo para fixar o que faltou.":"Continue treinando! Leia as explicações e tente de novo. É preciso 60% para liberar o próximo nível.";
 const st=giveStars(current,rate);$("stars").innerHTML=starsHtml(st);if(st)celebrate();
 $("nextBtn").classList.toggle("hidden",!(rate>=.6&&level<LEVELS.length-1));
 renderExplanations();renderReport();filterExplain("all");show("result");
}

/* ===== Explicação de cada resposta ===== */
const MEANING={A:"está no grupo de maior impacto e pede controle rigoroso",B:"tem importância intermediária e pede controle regular",C:"tem baixo impacto financeiro e pode ter controle simples"};
function reason(p){
 if(p.correctClass==="A")return `O acumulado fica em <b>${pctFmt(p.acc)}</b>, dentro do limite de 80%. Por isso é <b>classe A</b>: ${MEANING.A}.`;
 if(p.correctClass==="B")return `O acumulado fica em <b>${pctFmt(p.acc)}</b>: passou de 80%, mas não passou de 95%. Por isso é <b>classe B</b>: ${MEANING.B}.`;
 return `O acumulado fica em <b>${pctFmt(p.acc)}</b>, acima de 95%. Por isso é <b>classe C</b>: ${MEANING.C}.`;
}
function mistake(p,chosen){
 const order="ABC";
 const dir=order.indexOf(chosen)<order.indexOf(p.correctClass)
  ?`Você marcou <b>${chosen}</b> e deu <b>mais</b> importância ao item do que ele tem. Na prática, a empresa gastaria tempo e controle demais com ele.`
  :`Você marcou <b>${chosen}</b> e deu <b>menos</b> importância ao item do que ele tem. Na prática, ele ficaria pouco vigiado, com risco de falta ou de dinheiro parado.`;
 return dir;
}
function tips(p){
 const t=[],prices=products.map(x=>x.p).sort((a,b)=>a-b),median=prices[Math.floor(prices.length/2)];
 if(p.per!=="ano")t.push(`O consumo foi informado por ${({mes:"mês",tri:"trimestre",sem:"semestre"})[p.per]}. Sem converter para o ano, a comparação com os outros itens fica errada.`);
 if(p.p>median&&p.correctClass==="C")t.push("Armadilha: o preço unitário é alto, mas o consumo é pequeno. O que manda é preço × quantidade.");
 if(p.p<median&&p.correctClass!=="C")t.push("Armadilha: o preço unitário é baixo, mas o consumo é tão grande que o item pesa no total.");
 if(p.before<80&&p.acc>80&&p.correctClass==="B")t.push(`Item de fronteira: antes dele o acumulado era ${pctFmt(p.before)}, e ao somá-lo passa de 80%. Neste jogo, vale o acumulado já com o item.`);
 if(p.before<95&&p.acc>95)t.push(`Item de fronteira: antes dele o acumulado era ${pctFmt(p.before)}, e ao somá-lo passa de 95%.`);
 return t;
}
function renderExplanations(){
 $("explain").innerHTML=[...products].sort((a,b)=>a.rank-b.rank).map(p=>{
  const chosen=answers[p.id],ok=chosen===p.correctClass,m=PERIODS[p.per].mult;
  return `<article class="why ${ok?"ok":"no"}">
   <h4>${ok?"✅":"❌"} ${p.n} — classe correta: <span class="badge ${p.correctClass.toLowerCase()}">${p.correctClass}</span></h4>
   <div>${ok?`<b>Você acertou!</b> Veja o raciocínio que confirma sua resposta:`:mistake(p,chosen)}</div>
   <ol>
    ${m>1?`<li>Consumo no ano: ${num(p.q)} × ${m} = <b>${num(p.annual)} un.</b></li>`:""}
    <li>Valor anual: ${num(p.annual)} × ${money(p.p)} = <b>${money(p.value)}</b></li>
    <li>Participação: ${money(p.value)} ÷ ${money(p.total)} = <b>${pctFmt(p.pct)}</b></li>
    <li>Posição no ranking de valor: <b>${p.rank}º de ${products.length}</b></li>
    <li>Acumulado: ${pctFmt(p.before)} (itens acima) + ${pctFmt(p.pct)} = <b>${pctFmt(p.acc)}</b></li>
   </ol>
   <p>${reason(p)}</p>
   ${tips(p).map(t=>`<p class="tip">💡 ${t}</p>`).join("")}
  </article>`}).join("");
}
function filterExplain(f){
 document.querySelectorAll("#filters button").forEach(b=>b.classList.toggle("on",b.dataset.f===f));
 document.querySelectorAll(".why").forEach(el=>el.classList.toggle("hidden",f!=="all"&&!el.classList.contains(f)));
}
function renderReport(){
 const s=[...products].sort((a,b)=>a.rank-b.rank),col={A:"#fb7185",B:"#facc15",C:"#4ade80"};
 const rows=s.map(p=>{const ok=answers[p.id]===p.correctClass;
  return `<tr><td>${p.rank}º</td><td>${p.n}</td><td>${money(p.value)}</td><td>${pctFmt(p.pct)}</td><td>${pctFmt(p.acc)}</td><td><span class="badge ${p.correctClass.toLowerCase()}">${p.correctClass}</span></td><td class="${ok?"ok":"no"}">${ok?"✓ Acertou":"✕ Marcou "+answers[p.id]}</td></tr>`}).join("");
 $("abcTable").innerHTML=`<thead><tr><th>Pos.</th><th>Produto</th><th>Valor anual</th><th>% do total</th><th>% acumulado</th><th>Classe</th><th>Sua resposta</th></tr></thead><tbody>${rows}</tbody>`;
 const W=640,H=280,L=44,R=44,T=16,B=80,pw=W-L-R,ph=H-T-B,bw=pw/s.length,max=s[0].value,y=v=>T+ph-v/100*ph;
 let g="",pts=[];
 [0,80,95,100].forEach(v=>{g+=`<line x1="${L}" x2="${W-R}" y1="${y(v)}" y2="${y(v)}" stroke="#294661" stroke-dasharray="${v===80||v===95?"5 4":"0"}"/><text x="${W-R+6}" y="${y(v)+4}" font-size="10" fill="#a9bbcc">${v}%</text>`});
 s.forEach((p,i)=>{const h=p.value/max*ph,x=L+i*bw,cx=x+bw/2;
  g+=`<rect x="${x+4}" y="${T+ph-h}" width="${bw-8}" height="${h}" rx="4" fill="${col[p.correctClass]}" opacity=".85"/>`;
  g+=`<text x="${cx}" y="${H-B+16}" font-size="10" fill="#a9bbcc" text-anchor="end" transform="rotate(-40 ${cx} ${H-B+16})">${p.n.split(" ").slice(0,2).join(" ")}</text>`;
  pts.push([cx.toFixed(1),y(p.acc).toFixed(1)])});
 g+=`<polyline points="${pts.join(" ")}" fill="none" stroke="#38bdf8" stroke-width="2.5"/>`+pts.map(q=>`<circle cx="${q[0]}" cy="${q[1]}" r="3.5" fill="#38bdf8"/>`).join("");
 $("chart").innerHTML=`<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="Gráfico de Pareto: barras com o valor anual de cada produto e linha com o percentual acumulado">${g}</svg><p class="muted">Barras = valor anual (cor da classe) · Linha azul = % acumulado · Linhas tracejadas = 80% e 95%</p>`;
}

/* ===== Quiz ===== */
let quiz=[],qIndex=0,qHits=0,qLog=[],qPts=0,qStreak=0;
function startQuiz(){
 current="quiz";isOfficial=!me().r.quiz;
 quiz=shuffle(QUIZ.map(([q,opts,why])=>({q,why,right:opts[0],opts:shuffle([...opts])})));
 qIndex=0;qHits=0;qPts=0;qStreak=0;qLog=[];$("qScore").textContent=0;show("quiz");startTimer("qTimer");renderQuestion();
}
function renderQuestion(){
 const q=quiz[qIndex];
 $("qCounter").textContent=`${qIndex+1}/${quiz.length}`;$("qBar").style.width=(qIndex/quiz.length*100)+"%";
 $("qBox").innerHTML=`<h3 class="q-text">${q.q}</h3>`+q.opts.map((o,i)=>`<button type="button" class="q-opt" data-opt="${i}">${o}</button>`).join("")+`<div id="qFeedback" aria-live="polite"></div>`;
}
function answerQuiz(i){
 const q=quiz[qIndex],picked=q.opts[i],ok=picked===q.right;
 if(ok){qHits++;qStreak++;qPts+=qStreak>=3?200:100;sound(qStreak>=3?"combo":"ok")}else{qStreak=0;sound("no")}
 qLog.push({q,picked,ok});$("qScore").textContent=qHits;
 saveOfficial(qHits,quiz.length,qPts);
 document.querySelectorAll(".q-opt").forEach((b,j)=>{b.disabled=true;if(q.opts[j]===q.right)b.classList.add("right");else if(j===i)b.classList.add("wrongpick")});
 $("qBar").style.width=((qIndex+1)/quiz.length*100)+"%";
 $("qFeedback").innerHTML=`<div class="feedback ${ok?"good":"bad"}">${ok?(qStreak>=3?`🔥 Correto! ${qStreak} seguidos, pontos em dobro.`:"✓ Correto!"):"✕ Errado. A resposta certa é: <b>"+q.right+"</b>."}<br>${q.why}</div><div class="actions"><button type="button" class="primary" id="qNext">${qIndex+1<quiz.length?"Próxima pergunta →":"Ver resultado"}</button></div>`;
}
function nextQuestion(){
 if(++qIndex<quiz.length){renderQuestion();return;}
 stopTimer();saveOfficial(qHits,quiz.length,qPts);
 const qStars=giveStars("quiz",qHits/quiz.length);if(qStars)celebrate();
 $("qBox").innerHTML=`<div class="result"><h2>Quiz concluído!</h2><div class="score">${qHits}/${quiz.length}</div><div class="stars">${starsHtml(qStars)}</div><p>${qPts} pontos</p><p class="muted">${isOfficial?"✅ Resultado registrado no ranking":"Treino: não altera o ranking"} · Tempo ${timeFmt(seconds)}</p></div>
  <h3>Revisão</h3>${qLog.map(x=>`<article class="why ${x.ok?"ok":"no"}"><h4>${x.ok?"✅":"❌"} ${x.q.q}</h4>${x.ok?"":`<div>Você respondeu: ${x.picked}</div>`}<div>Resposta certa: <b>${x.q.right}</b></div><p class="tip">💡 ${x.q.why}</p></article>`).join("")}
  <div class="actions"><button type="button" class="primary" data-quiz>Treinar de novo</button><button type="button" class="secondary" data-go="ranking">🏆 Ranking</button></div>`;
 window.scrollTo(0,0);
}

/* ===== Tela de ranking ===== */
const cell=r=>r?`${r.hits}/${r.total}`:"—";
function renderRanking(){
 const list=ranking();
 $("podium").innerHTML=list.slice(0,3).map((p,i)=>`<div>${["🥇","🥈","🥉"][i]}<strong>${esc(p.name)}</strong>${p.hits} acertos</div>`).join("");
 $("rankTable").innerHTML=`<thead><tr><th>Pos.</th><th>Nome</th><th>Nível 1</th><th>Nível 2</th><th>Nível 3</th><th>Quiz</th><th>Total de acertos</th><th>Tempo</th></tr></thead><tbody>`
  +(list.map((p,i)=>`<tr class="${p.key===player?"me":""}"><td>${i+1}º</td><td>${esc(p.name)}</td>${KEYS.map((k,j)=>`<td data-label="${["Nível 1","Nível 2","Nível 3","Quiz"][j]}">${cell(p.r[k])}</td>`).join("")}<td data-label="Total"><b>${p.hits}</b></td><td data-label="Tempo">${timeFmt(p.time)}</td></tr>`).join("")||`<tr><td colspan="8">Ninguém jogou ainda.</td></tr>`)+"</tbody>";
}
function downloadCsv(){
 const q=v=>`"${String(v).replace(/^([=+\-@])/,"'$1").replace(/"/g,'""')}"`;
 const rows=[["Posição","Nome","Nível 1","Nível 2","Nível 3","Quiz","Total de acertos","Pontos","Tempo"],...ranking().map((p,i)=>[i+1,p.name,...KEYS.map(k=>p.r[k]?p.r[k].hits:""),p.hits,p.pts,timeFmt(p.time)])];
 const a=document.createElement("a");
 a.href=URL.createObjectURL(new Blob(["﻿"+rows.map(r=>r.map(q).join(";")).join("\r\n")],{type:"text/csv;charset=utf-8"}));
 a.download="ranking-abc-stock.csv";document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),1000);
}
/* Zerar é só do professor: toque 5 vezes no título "Ranking" para o botão aparecer. */
let titleTaps=0,tapReset=null;
function tapTitle(){
 clearTimeout(tapReset);tapReset=setTimeout(()=>titleTaps=0,1500);
 if(++titleTaps>=5){titleTaps=0;$("clearBtn").classList.remove("hidden");}
}
function closePass(){$("passModal").classList.add("hidden");$("passInput").value="";$("passMsg").textContent="";}
function clearRanking(){$("passModal").classList.remove("hidden");$("passInput").focus();}
function confirmClear(e){
 e.preventDefault();
 if($("passInput").value!==SENHA_PROFESSOR){$("passMsg").textContent="Senha incorreta.";$("passInput").value="";return;}
 save({});showLeader();renderRanking();closePass();$("clearBtn").classList.add("hidden");
}

/* ===== Eventos ===== */
document.addEventListener("click",e=>{
 const b=e.target.closest("button");if(!b||b.disabled)return;
 if(b.dataset.go)go(b.dataset.go);
 else if(b.dataset.level!==undefined){if(requireName()){const lv=Number(b.dataset.level);if(me().tut)start(lv);else openTutorial(()=>start(lv));}}
 else if(b.dataset.quiz!==undefined){if(requireName())startQuiz();}
 else if(b.dataset.class)choose(Number(b.dataset.id),b.dataset.class);
 else if(b.dataset.opt!==undefined)answerQuiz(Number(b.dataset.opt));
 else if(b.dataset.tut!==undefined)answerTutorial(Number(b.dataset.tut));
 else if(b.dataset.f)filterExplain(b.dataset.f);
 else if(b.id==="qNext")nextQuestion();
});
$("startBtn").onclick=()=>{$("playerName").value="";player="";$("nameMsg").textContent="";go("lobby");};
$("playerName").addEventListener("input",()=>{player=cleanName().toLocaleLowerCase("pt-BR");renderModes();});
$("rankBtn").onclick=$("rankTopBtn").onclick=()=>go("ranking");
$("restartBtn").onclick=()=>start(level);$("againBtn").onclick=()=>start(level);$("nextBtn").onclick=()=>start(level+1);$("finishBtn").onclick=finish;
$("csvBtn").onclick=downloadCsv;$("clearBtn").onclick=clearRanking;$("rankTitle").onclick=tapTitle;$("passForm").onsubmit=confirmClear;$("passCancel").onclick=closePass;
$("howBtn").onclick=()=>$("howModal").classList.remove("hidden");$("closeModal").onclick=()=>$("howModal").classList.add("hidden");
$("howModal").addEventListener("click",e=>{if(e.target===$("howModal"))$("howModal").classList.add("hidden")});
document.addEventListener("keydown",e=>{if(e.key==="Escape")$("howModal").classList.add("hidden")});
$("tutSkip").onclick=closeTutorial;$("tutBtn").onclick=()=>openTutorial(null);
$("soundBtn").onclick=()=>{muted=!muted;try{localStorage.setItem("abcstock_mute",muted?"1":"0")}catch(e){}showSound();sound("ok");};
showSound();showLeader();

/* ===== Tela de carregamento ===== */
(function(){
 const L=$("loader"),fill=$("ldFill"),pct=$("ldPct"),txt=$("ldText"),bar=L.querySelector(".ld-bar");
 const steps=[[0,"Iniciando sistema..."],[25,"Carregando estoque..."],[55,"Organizando prateleiras..."],[80,"Calibrando empilhadeira..."],[100,"Tudo pronto!"]];
 let v=0,timer=null;
 function close(){clearInterval(timer);L.classList.add("done");setTimeout(()=>L.remove(),700)}
 function tick(){
  v=Math.min(100,v+Math.random()*6+2);
  fill.style.width=v+"%";pct.textContent=Math.floor(v)+"%";bar.setAttribute("aria-valuenow",Math.floor(v));
  txt.textContent=steps.filter(s=>v>=s[0]).pop()[1];
  if(v>=100){clearInterval(timer);setTimeout(close,450)}
 }
 timer=setInterval(tick,100);
 $("ldSkip").onclick=close;
})();
