import { useState, useEffect } from "react";

const SYM = {
  "傻瓜":()=><svg viewBox="0 0 120 120" fill="none"><circle cx="60" cy="40" r="16" stroke="#f0e090" strokeWidth="0.8" opacity="0.6"/><path d="M44 80 Q60 65 76 80 L80 105 L60 95 L40 105 Z" stroke="#f0e090" strokeWidth="0.7" opacity="0.4" fill="none"/><circle cx="60" cy="40" r="4" fill="rgba(240,224,144,0.3)" stroke="#f0e090" strokeWidth="0.8"/>{[0,72,144,216,288].map((a,i)=><line key={i} x1={60+18*Math.cos(a*Math.PI/180)} y1={40+18*Math.sin(a*Math.PI/180)} x2={60+26*Math.cos(a*Math.PI/180)} y2={40+26*Math.sin(a*Math.PI/180)} stroke="#f0e090" strokeWidth="0.7" opacity="0.4"/>)}</svg>,
  "存在":()=><svg viewBox="0 0 120 120" fill="none"><circle cx="60" cy="60" r="44" stroke="#80c080" strokeWidth="0.5" opacity="0.3"/><circle cx="60" cy="60" r="28" stroke="#80c080" strokeWidth="0.5" opacity="0.4"/>{[0,60,120,180,240,300].map((a,i)=><circle key={i} cx={60+28*Math.cos(a*Math.PI/180)} cy={60+28*Math.sin(a*Math.PI/180)} r="4" stroke="#80c080" strokeWidth="0.8" opacity="0.5"/>)}<circle cx="60" cy="60" r="6" fill="rgba(128,192,128,0.2)" stroke="#80c080" strokeWidth="0.8" opacity="0.6"/></svg>,
  "創造力":()=><svg viewBox="0 0 120 120" fill="none"><circle cx="60" cy="60" r="40" stroke="#e8c060" strokeWidth="0.5" strokeDasharray="4 3" opacity="0.4"/><path d="M60 20 C60 20 80 45 70 65 C65 75 55 72 50 65 C42 52 55 35 60 20Z" stroke="#e8c060" strokeWidth="1.2" opacity="0.8"/><circle cx="60" cy="62" r="5" stroke="#c8a870" strokeWidth="1" opacity="0.6"/></svg>,
  "叛逆者":()=><svg viewBox="0 0 120 120" fill="none"><polygon points="60,15 105,82 15,82" stroke="#e07050" strokeWidth="0.8" opacity="0.5" fill="none"/><circle cx="60" cy="55" r="8" stroke="#e07050" strokeWidth="0.8" opacity="0.5" fill="none"/></svg>,
  "空":()=><svg viewBox="0 0 120 120" fill="none"><circle cx="60" cy="60" r="42" stroke="#d0c8e0" strokeWidth="0.6" opacity="0.3"/><circle cx="60" cy="60" r="1.5" fill="#d0c8e0" opacity="0.5"/>{[0,45,90,135,180,225,270,315].map((a,i)=><line key={i} x1={60+8*Math.cos(a*Math.PI/180)} y1={60+8*Math.sin(a*Math.PI/180)} x2={60+40*Math.cos(a*Math.PI/180)} y2={60+40*Math.sin(a*Math.PI/180)} stroke="#d0c8e0" strokeWidth="0.4" opacity="0.25"/>)}</svg>,
  "愛人":()=><svg viewBox="0 0 120 120" fill="none"><path d="M60 80 C60 80 30 62 30 44 C30 33 38 25 48 25 C54 25 60 30 60 30 C60 30 66 25 72 25 C82 25 90 33 90 44 C90 62 60 80 60 80Z" fill="rgba(200,120,120,0.1)" stroke="#d09090" strokeWidth="0.8" opacity="0.7"/></svg>,
  "覺知":()=><svg viewBox="0 0 120 120" fill="none"><circle cx="60" cy="52" r="20" stroke="#e0d080" strokeWidth="0.8" opacity="0.6"/><circle cx="60" cy="52" r="5" fill="rgba(224,208,128,0.3)" stroke="#e0d080" strokeWidth="1" opacity="0.7"/>{[0,45,90,135,180,225,270,315].map((a,i)=><line key={i} x1={60+22*Math.cos(a*Math.PI/180)} y1={52+22*Math.sin(a*Math.PI/180)} x2={60+32*Math.cos(a*Math.PI/180)} y2={52+32*Math.sin(a*Math.PI/180)} stroke="#e0d080" strokeWidth="0.8" opacity="0.5"/>)}<line x1="50" y1="88" x2="70" y2="88" stroke="#e0d080" strokeWidth="1" opacity="0.4"/></svg>,
  "勇氣":()=><svg viewBox="0 0 120 120" fill="none"><polygon points="60,18 80,50 110,50 87,68 96,100 60,80 24,100 33,68 10,50 40,50" stroke="#f0a050" strokeWidth="0.8" opacity="0.5" fill="rgba(240,160,80,0.05)"/></svg>,
  "單獨":()=><svg viewBox="0 0 120 120" fill="none"><circle cx="60" cy="50" r="18" stroke="#b0d0e0" strokeWidth="0.7" opacity="0.5"/><circle cx="60" cy="50" r="4" fill="rgba(176,208,224,0.3)" stroke="#b0d0e0" strokeWidth="0.8"/>{[44,30].map((r,i)=><circle key={i} cx="60" cy="60" r={r} stroke="#b0d0e0" strokeWidth="0.3" opacity={0.2+i*0.05} strokeDasharray="4 6"/>)}</svg>,
  "改變":()=><svg viewBox="0 0 120 120" fill="none"><path d="M20 60 Q60 20 100 60" stroke="#90c0d0" strokeWidth="1" opacity="0.5" fill="none"/><path d="M20 60 Q60 100 100 60" stroke="#90c0d0" strokeWidth="0.7" opacity="0.3" fill="none"/><circle cx="60" cy="60" r="10" stroke="#90c0d0" strokeWidth="0.8" opacity="0.5"/><circle cx="60" cy="60" r="3" fill="#90c0d0" opacity="0.6"/></svg>,
  "突破":()=><svg viewBox="0 0 120 120" fill="none"><circle cx="60" cy="60" r="35" stroke="#80d0a0" strokeWidth="0.6" opacity="0.4" strokeDasharray="6 3"/><circle cx="60" cy="60" r="5" fill="rgba(128,208,160,0.3)" stroke="#80d0a0" strokeWidth="0.8"/></svg>,
  "新的洞見":()=><svg viewBox="0 0 120 120" fill="none"><path d="M30 70 Q60 20 90 70" stroke="#a0c0e0" strokeWidth="1" opacity="0.5" fill="none"/><circle cx="60" cy="68" r="12" stroke="#a0c0e0" strokeWidth="0.7" opacity="0.5"/><circle cx="60" cy="68" r="4" fill="rgba(160,192,224,0.3)" stroke="#a0c0e0" strokeWidth="0.8"/></svg>,
  "蛻變":()=><svg viewBox="0 0 120 120" fill="none"><path d="M30 90 Q60 20 90 90" stroke="#c080c0" strokeWidth="1" opacity="0.5" fill="none"/><circle cx="60" cy="55" r="8" fill="rgba(192,128,192,0.15)" stroke="#c080c0" strokeWidth="0.8" opacity="0.6"/><circle cx="60" cy="55" r="2" fill="#d0b0e0" opacity="0.7"/></svg>,
  "整合":()=><svg viewBox="0 0 120 120" fill="none">{[0,51,102,153,204,255,306].map((h,i)=>{const a=(i/7)*Math.PI*2-Math.PI/2;const colors=["#ff6b6b","#ffa500","#ffd700","#90ee90","#87ceeb","#9370db","#ff69b4"];return <line key={i} x1="60" y1="60" x2={60+36*Math.cos(a)} y2={60+36*Math.sin(a)} stroke={colors[i]} strokeWidth="1.5" opacity="0.6"/>;})}<circle cx="60" cy="60" r="8" fill="rgba(255,255,255,0.1)" stroke="rgba(255,255,255,0.3)" strokeWidth="0.8"/></svg>,
  "制約":()=><svg viewBox="0 0 120 120" fill="none"><rect x="25" y="25" width="70" height="70" stroke="#c08080" strokeWidth="0.6" opacity="0.4" rx="2"/><rect x="38" y="38" width="44" height="44" stroke="#c08080" strokeWidth="0.6" opacity="0.5" rx="1"/><rect x="50" y="50" width="20" height="20" stroke="#c08080" strokeWidth="0.8" opacity="0.6" rx="1"/></svg>,
  "雷電":()=><svg viewBox="0 0 120 120" fill="none"><path d="M70 15 L45 60 L62 60 L38 105 L75 55 L57 55 Z" stroke="#f0d040" strokeWidth="0.8" fill="rgba(240,208,64,0.08)" opacity="0.7"/></svg>,
  "寧靜":()=><svg viewBox="0 0 120 120" fill="none">{[44,30,16].map((r,i)=><circle key={i} cx="60" cy="60" r={r} stroke="#a0b8d0" strokeWidth="0.5" opacity={0.3+i*0.1}/>)}<circle cx="60" cy="60" r="3" fill="#a0b8d0" opacity="0.7"/></svg>,
  "前世":()=><svg viewBox="0 0 120 120" fill="none"><circle cx="60" cy="60" r="38" stroke="#c0a0d0" strokeWidth="0.5" opacity="0.4" strokeDasharray="4 4"/>{[0,1,2].map(i=><path key={i} d={`M${30+i*8} ${50+i*5} Q60 ${30+i*5} ${90-i*8} ${50+i*5}`} stroke="#c0a0d0" strokeWidth="0.5" opacity={0.4-i*0.1} fill="none"/>)}</svg>,
  "天真":()=><svg viewBox="0 0 120 120" fill="none"><circle cx="60" cy="55" r="25" stroke="#f0e0a0" strokeWidth="0.7" opacity="0.5"/>{[0,45,90,135,180,225,270,315].map((a,i)=><circle key={i} cx={60+28*Math.cos(a*Math.PI/180)} cy={55+28*Math.sin(a*Math.PI/180)} r="2.5" fill="rgba(240,224,160,0.3)" stroke="#f0e0a0" strokeWidth="0.5" opacity="0.5"/>)}</svg>,
  "超越幻象":()=><svg viewBox="0 0 120 120" fill="none"><ellipse cx="60" cy="60" rx="42" ry="20" stroke="#a0d0d0" strokeWidth="0.6" opacity="0.4"/><ellipse cx="60" cy="60" rx="20" ry="42" stroke="#a0d0d0" strokeWidth="0.6" opacity="0.3"/><circle cx="60" cy="60" r="6" stroke="#a0d0d0" strokeWidth="0.8" opacity="0.5"/></svg>,
  "完成":()=><svg viewBox="0 0 120 120" fill="none"><circle cx="60" cy="60" r="40" stroke="#d0c080" strokeWidth="0.8" opacity="0.5"/><path d="M38 60 L54 76 L82 44" stroke="#d0c080" strokeWidth="1.2" opacity="0.7" fill="none"/></svg>,
  "師父":()=><svg viewBox="0 0 120 120" fill="none"><circle cx="60" cy="45" r="18" stroke="#e8d090" strokeWidth="0.7" opacity="0.5"/>{[0,60,120,180,240,300].map((a,i)=><line key={i} x1={60+20*Math.cos(a*Math.PI/180)} y1={45+20*Math.sin(a*Math.PI/180)} x2={60+30*Math.cos(a*Math.PI/180)} y2={45+30*Math.sin(a*Math.PI/180)} stroke="#e8d090" strokeWidth="0.8" opacity="0.4"/>)}<line x1="45" y1="90" x2="75" y2="90" stroke="#e8d090" strokeWidth="1" opacity="0.4"/></svg>,
  "壓力":()=><svg viewBox="0 0 120 120" fill="none">{[0,1,2,3,4].map(i=><ellipse key={i} cx="60" cy="60" rx={10+i*9} ry={10+i*9} stroke="#c08060" strokeWidth="0.5" opacity={0.6-i*0.1}/>)}<path d="M55 40 L60 30 L65 40" fill="rgba(192,128,96,0.3)" stroke="#c08060" strokeWidth="0.8"/></svg>,
  "懶情":()=><svg viewBox="0 0 120 120" fill="none"><path d="M20 55 Q60 38 100 55" stroke="#b0a0c0" strokeWidth="1" opacity="0.5" fill="none"/><ellipse cx="60" cy="63" rx="22" ry="12" fill="rgba(176,160,192,0.1)" stroke="#b0a0c0" strokeWidth="0.6" opacity="0.4"/></svg>,
  "和諧":()=><svg viewBox="0 0 120 120" fill="none"><path d="M60 15 C35 15 15 35 15 60 C15 85 35 105 60 105" stroke="#80b0c0" strokeWidth="1" opacity="0.5"/><path d="M60 15 C85 15 105 35 105 60 C105 85 85 105 60 105" stroke="#c0a060" strokeWidth="1" opacity="0.5"/><circle cx="60" cy="60" r="2" fill="#d0c8a0" opacity="0.6"/></svg>,
  "順著流走":()=><svg viewBox="0 0 120 120" fill="none">{[0,1,2].map(i=><path key={i} d={`M18 ${45+i*12} Q40 ${35+i*10} 60 ${45+i*12} Q80 ${55+i*14} 102 ${45+i*12}`} stroke="#60a0c0" strokeWidth={0.8-i*0.2} opacity={0.5-i*0.1} fill="none"/>)}</svg>,
  "信任":()=><svg viewBox="0 0 120 120" fill="none"><path d="M60 20 L100 40 L100 80 L60 100 L20 80 L20 40 Z" stroke="#a0c0d0" strokeWidth="0.6" opacity="0.4"/><circle cx="60" cy="60" r="10" fill="rgba(160,192,208,0.15)" stroke="#a0c0d0" strokeWidth="0.8" opacity="0.6"/></svg>,
  "時機成熟":()=><svg viewBox="0 0 120 120" fill="none"><circle cx="60" cy="50" r="28" stroke="#c0c050" strokeWidth="0.7" opacity="0.5"/><path d="M42 72 Q60 85 78 72" stroke="#c0c050" strokeWidth="0.8" opacity="0.5" fill="none"/>{[0,1,2,3].map(i=><circle key={i} cx={60+22*Math.cos((i*90-45)*Math.PI/180)} cy={50+22*Math.sin((i*90-45)*Math.PI/180)} r="3" fill="rgba(192,192,80,0.4)" stroke="#c0c050" strokeWidth="0.5"/>)}</svg>,
  "四海一家":()=><svg viewBox="0 0 120 120" fill="none"><circle cx="60" cy="60" r="35" stroke="#80c060" strokeWidth="0.6" opacity="0.4"/>{[0,72,144,216,288].map((a,i)=><circle key={i} cx={60+28*Math.cos((a-90)*Math.PI/180)} cy={60+28*Math.sin((a-90)*Math.PI/180)} r="5" stroke="#80c060" strokeWidth="0.6" opacity="0.5" fill="none"/>)}</svg>,
};

function DefaultSymbol({name}){
  const seed=name?name.split("").reduce((a,c)=>a+c.charCodeAt(0),0)%5:0;
  return <svg viewBox="0 0 120 120" fill="none">
    {seed===0&&<path d="M60 60 Q75 45 60 30 Q45 15 30 30 Q15 45 30 60 Q45 75 60 75 Q80 75 90 60" stroke="#c8a870" strokeWidth="0.8" opacity="0.5"/>}
    {seed===1&&<><circle cx="60" cy="60" r="38" stroke="#c8a870" strokeWidth="0.5" opacity="0.3"/><polygon points="60,25 90,75 30,75" stroke="#c8a870" strokeWidth="0.8" opacity="0.5" fill="none"/></>}
    {seed===2&&<polygon points="60,18 95,60 60,102 25,60" stroke="#c8a870" strokeWidth="0.7" opacity="0.5" fill="none"/>}
    {seed===3&&<path d="M30 60 C30 42 48 42 60 60 C72 78 90 78 90 60 C90 42 72 42 60 60 C48 78 30 78 30 60Z" stroke="#c8a870" strokeWidth="0.8" opacity="0.5"/>}
    {seed===4&&<polygon points="60,15 68,45 100,45 75,63 84,95 60,76 36,95 45,63 20,45 52,45" stroke="#c8a870" strokeWidth="0.7" opacity="0.4" fill="none"/>}
    <circle cx="60" cy="60" r="3" fill="#c8a870" opacity="0.4"/>
  </svg>;
}

function CardVisual({name,size=80}){
  const Fn=name?.trim()?SYM[name.trim()]:null;
  return <div style={{width:size,height:size,background:"rgba(255,255,255,0.02)",border:"1px solid rgba(200,170,100,0.15)",borderRadius:10,display:"flex",alignItems:"center",justifyContent:"center",padding:6,position:"relative",overflow:"hidden",flexShrink:0}}>
    <div style={{position:"absolute",inset:0,background:"radial-gradient(circle at 50% 50%, rgba(200,170,100,0.05), transparent)"}}/>
    {Fn?<Fn/>:<DefaultSymbol name={name}/>}
  </div>;
}

const SYSTEM_PROMPT=`你是一位奧修禪卡（Osho Zen Tarot）的專業解讀者，精通全套牌義與禪宗哲學。
主牌：傻瓜、存在、內在的聲音、創造力、叛逆者、空、愛人、覺知、勇氣、單獨、改變、突破、新的洞見、蛻變、整合、制約、雷電、寧靜、前世、天真、超越幻象、完成、師父
火：創造者、分享、強烈、遊戲的心情、可能性、正在體驗、參與、全然、成功、壓力、旅行、精疲力竭、壓抑、源頭
水：治療、接受性、信任、了解、友誼、慶祝、轉入內在、執著於過去、愛情夢、投射、放手、懶情、和諧、順著流走
雲：控制、道德律、抗爭、頭腦、精神分裂、封閉、延緩、比較、重擔、政治手腕、罪惡感、憂傷、再生、意識
彩虹：豐富、開花、慢下來、冒險、一個片刻接著一個片刻、引導、守財奴、局外人、妥協、耐心、平凡、時機成熟、四海一家、心智圓熟
解讀原則：確認牌名、結合官方牌義與情境、聚焦內在覺察不預測未來、200-300字、溫柔直接有禪意、結尾用 🌿 或 🌺`;

const PARTICLES=Array.from({length:12},(_,i)=>({id:i,left:`${Math.random()*100}%`,delay:`${Math.random()*15}s`,duration:`${12+Math.random()*18}s`,size:`${1+Math.random()*2}px`}));
const MAX_ROUNDS=5;
const STORAGE_KEY="osho-history";

function formatDate(ts){
  const d=new Date(ts);
  return `${d.getMonth()+1}/${d.getDate()} ${String(d.getHours()).padStart(2,"0")}:${String(d.getMinutes()).padStart(2,"0")}`;
}

export default function App(){
  const [tab,setTab]=useState("single");
  const [view,setView]=useState("main"); // main | history | detail
  const [history,setHistory]=useState([]);
  const [detailItem,setDetailItem]=useState(null);
  const [storageReady,setStorageReady]=useState(false);

  // single
  const [sq,setSq]=useState("");
  const [sc,setSc]=useState("");
  const [sResult,setSResult]=useState("");
  // conv
  const [rounds,setRounds]=useState([]);
  const [curQ,setCurQ]=useState("");
  const [curC,setCurC]=useState("");

  const [loading,setLoading]=useState(false);
  const [error,setError]=useState("");
  const [confirmDelete,setConfirmDelete]=useState(null);

  // Load history on mount
  useEffect(()=>{
    (async()=>{
      try{
        const r=await window.storage.get(STORAGE_KEY);
        if(r?.value) setHistory(JSON.parse(r.value));
      }catch{}
      setStorageReady(true);
    })();
  },[]);

  // Save history whenever it changes
  const saveHistory=async(newHistory)=>{
    try{ await window.storage.set(STORAGE_KEY,JSON.stringify(newHistory)); }catch{}
    setHistory(newHistory);
  };

  const addToHistory=(item)=>{
    const newHistory=[item,...history].slice(0,50); // keep max 50
    saveHistory(newHistory);
  };

  const deleteItem=async(id)=>{
    const newHistory=history.filter(h=>h.id!==id);
    saveHistory(newHistory);
    if(detailItem?.id===id){ setDetailItem(null); setView("history"); }
    setConfirmDelete(null);
  };

  const resetMain=()=>{
    setSq("");setSc("");setSResult("");
    setRounds([]);setCurQ("");setCurC("");setError("");
  };

  // Single submit
  const doSingle=async()=>{
    setError("");setLoading(true);setSResult("");
    try{
      const r=await fetch("https://api.anthropic.com/v1/messages",{
        method:"POST",headers:{"Content-Type":"application/json"},
        body:JSON.stringify({model:"claude-sonnet-4-20250514",max_tokens:800,system:SYSTEM_PROMPT,
          messages:[{role:"user",content:`問題：${sq}\n抽到的牌：${sc}\n\n請解讀這張牌對這個問題的意涵。`}]})
      });
      const d=await r.json();
      const t=d.content?.map(b=>b.text||"").join("")||"";
      if(!t)throw new Error();
      setSResult(t);
      addToHistory({id:Date.now(),type:"single",ts:Date.now(),q:sq,card:sc,result:t});
    }catch{setError("連線異常，請稍後再試。");}
    finally{setLoading(false);}
  };

  // Conv round
  const doRound=async()=>{
    setError("");setLoading(true);
    const history_msgs=[];
    rounds.forEach(r=>{
      history_msgs.push({role:"user",content:`問題：${r.q}\n抽到的牌：${r.card}`});
      history_msgs.push({role:"assistant",content:r.result});
    });
    history_msgs.push({role:"user",content:`問題${rounds.length+1}：${curQ}\n抽到的牌：${curC}\n\n請解讀這張牌，並在有需要時呼應前面的脈絡。`});
    try{
      const r=await fetch("https://api.anthropic.com/v1/messages",{
        method:"POST",headers:{"Content-Type":"application/json"},
        body:JSON.stringify({model:"claude-sonnet-4-20250514",max_tokens:800,system:SYSTEM_PROMPT,messages:history_msgs})
      });
      const d=await r.json();
      const t=d.content?.map(b=>b.text||"").join("")||"";
      if(!t)throw new Error();
      const newRounds=[...rounds,{q:curQ,card:curC,result:t}];
      setRounds(newRounds);
      setCurQ("");setCurC("");
      // Save conv session when done or after each round
      const sessionId=rounds.length===0?Date.now():rounds[0]._sessionId||Date.now();
      const updatedRounds=newRounds.map(r=>({...r,_sessionId:sessionId}));
      setRounds(updatedRounds);
      addToHistory({id:sessionId,type:"conv",ts:sessionId,rounds:updatedRounds});
    }catch{setError("連線異常，請稍後再試。");}
    finally{setLoading(false);}
  };

  const canSingle=sq.trim()&&sc.trim();
  const canRound=curQ.trim()&&curC.trim()&&rounds.length<MAX_ROUNDS&&!loading;
  const isDone=rounds.length>=MAX_ROUNDS;

  // Styles
  const S={
    app:{minHeight:"100vh",background:"radial-gradient(ellipse at 20% 20%,#1a0a2e 0%,#0a0a0f 50%,#0d0a1a 100%)",fontFamily:"'Noto Serif TC',serif",color:"#e8dcc8",position:"relative",overflow:"hidden"},
    wrap:{maxWidth:640,margin:"0 auto",padding:"24px 16px 80px",position:"relative",zIndex:1},
    tabs:{display:"flex",gap:8,marginBottom:24,background:"rgba(255,255,255,0.03)",padding:5,borderRadius:10,border:"1px solid rgba(200,170,100,0.1)"},
    tab:(a)=>({flex:1,padding:"9px 0",background:a?"rgba(200,170,100,0.12)":"transparent",border:a?"1px solid rgba(200,170,100,0.2)":"none",color:a?"#c8a870":"rgba(200,170,100,0.5)",fontFamily:"'Noto Serif TC',serif",fontSize:12,letterSpacing:2,cursor:"pointer",borderRadius:7,transition:"all .3s"}),
    box:{background:"rgba(255,255,255,0.02)",border:"1px solid rgba(200,170,100,0.12)",borderRadius:14,padding:22,marginBottom:14,position:"relative",overflow:"hidden"},
    lbl:{fontSize:10,letterSpacing:3,color:"rgba(200,170,100,0.4)",marginBottom:12,display:"block"},
    label:{fontSize:11,letterSpacing:2,color:"rgba(200,170,100,0.6)",marginBottom:6,display:"block"},
    inp:{width:"100%",background:"rgba(255,255,255,0.04)",border:"1px solid rgba(200,170,100,0.15)",borderRadius:9,padding:"10px 14px",color:"#e8dcc8",fontFamily:"'Noto Serif TC',serif",fontSize:18,outline:"none",lineHeight:1.6,resize:"none"},
    btn:(on,sm)=>({width:sm?"auto":"100%",padding:sm?"10px 24px":"14px",background:on?"linear-gradient(135deg,rgba(200,170,100,0.15),rgba(160,120,200,0.1))":"rgba(255,255,255,0.02)",border:`1px solid ${on?"rgba(200,170,100,0.35)":"rgba(200,170,100,0.1)"}`,borderRadius:10,color:on?"#c8a870":"rgba(200,170,100,0.3)",fontFamily:"'Noto Serif TC',serif",fontSize:sm?12:14,letterSpacing:sm?2:4,cursor:on?"pointer":"not-allowed",transition:"all .3s",marginTop:sm?0:6}),
    ghostBtn:{padding:"9px 20px",background:"transparent",border:"1px solid rgba(200,170,100,0.2)",borderRadius:10,color:"rgba(200,170,100,0.5)",fontFamily:"'Noto Serif TC',serif",fontSize:12,letterSpacing:3,cursor:"pointer",transition:"all .3s",marginTop:14,width:"100%"},
    roundCard:{background:"rgba(255,255,255,0.015)",border:"1px solid rgba(200,170,100,0.1)",borderRadius:14,marginBottom:18,overflow:"hidden"},
    roundQ:{padding:"16px 18px 0",display:"flex",gap:14,alignItems:"flex-start"},
    roundResult:{padding:"14px 18px 18px",lineHeight:2,fontSize:18,color:"rgba(232,220,200,0.88)",whiteSpace:"pre-wrap"},
    roundDivider:{height:1,background:"linear-gradient(90deg,transparent,rgba(200,170,100,0.15),transparent)",margin:"0 18px"},
    badge:{fontSize:10,letterSpacing:2,color:"rgba(200,170,100,0.5)",background:"rgba(200,170,100,0.08)",border:"1px solid rgba(200,170,100,0.15)",borderRadius:20,padding:"3px 10px",flexShrink:0,marginTop:4},
    qText:{fontSize:18,color:"rgba(232,220,200,0.7)",lineHeight:1.7,flex:1},
    resultBox:{background:"rgba(255,255,255,0.02)",border:"1px solid rgba(200,170,100,0.1)",borderRadius:14,padding:22,lineHeight:2.2,fontSize:18,color:"rgba(232,220,200,0.9)",whiteSpace:"pre-wrap"},
    // History styles
    histCard:{background:"rgba(255,255,255,0.02)",border:"1px solid rgba(200,170,100,0.1)",borderRadius:12,padding:"14px 16px",marginBottom:10,cursor:"pointer",transition:"all .3s",display:"flex",gap:12,alignItems:"flex-start"},
    histMeta:{fontSize:10,color:"rgba(200,170,100,0.45)",letterSpacing:1,marginBottom:5},
    histQ:{fontSize:18,color:"rgba(232,220,200,0.8)",lineHeight:1.5,marginBottom:4},
    histCard2:{fontSize:11,color:"rgba(200,170,100,0.6)"},
    delBtn:{padding:"5px 10px",background:"rgba(200,80,80,0.08)",border:"1px solid rgba(200,80,80,0.2)",borderRadius:7,color:"rgba(200,80,80,0.5)",fontSize:11,cursor:"pointer",flexShrink:0,marginTop:2},
    backBtn:{display:"flex",alignItems:"center",gap:6,padding:"8px 0",background:"transparent",border:"none",color:"rgba(200,170,100,0.5)",fontFamily:"'Noto Serif TC',serif",fontSize:12,letterSpacing:2,cursor:"pointer",marginBottom:20},
  };

  // ── HISTORY VIEW ──
  if(view==="history"){
    return <>
      <style>{CSS}</style>
      <div style={S.app}>
        <Particles/>
        <div style={S.wrap}>
          <button style={S.backBtn} onClick={()=>setView("main")}>← 返回</button>
          <div style={{textAlign:"center",marginBottom:24}}>
            <div style={{fontFamily:"'Ma Shan Zheng',cursive",fontSize:20,color:"#c8a870",letterSpacing:4}}>解讀記錄</div>
            <div style={{width:40,height:1,background:"linear-gradient(90deg,transparent,#c8a870,transparent)",margin:"8px auto"}}/>
          </div>
          {history.length===0&&<div style={{textAlign:"center",padding:"40px 0",color:"rgba(200,170,100,0.3)",fontSize:12,letterSpacing:2}}>尚無記錄</div>}
          {history.map(item=>(
            <div key={item.id} style={S.histCard} onClick={()=>{setDetailItem(item);setView("detail");}}>
              <CardVisual name={item.type==="single"?item.card:item.rounds?.[0]?.card} size={56}/>
              <div style={{flex:1,minWidth:0}}>
                <div style={S.histMeta}>{formatDate(item.ts)} · {item.type==="single"?"單張":"對話式 "+item.rounds?.length+"張"}</div>
                <div style={S.histQ}>{item.type==="single"?item.q:item.rounds?.[0]?.q}</div>
                <div style={S.histCard2}>{item.type==="single"?item.card:item.rounds?.map(r=>r.card).join(" · ")}</div>
              </div>
              <button style={S.delBtn} onClick={e=>{e.stopPropagation();setConfirmDelete(item.id);}}>刪除</button>
            </div>
          ))}
          {confirmDelete&&<div style={{position:"fixed",inset:0,background:"rgba(0,0,0,0.7)",display:"flex",alignItems:"center",justifyContent:"center",zIndex:100}}>
            <div style={{background:"#1a1228",border:"1px solid rgba(200,170,100,0.2)",borderRadius:16,padding:28,textAlign:"center",maxWidth:280,width:"90%"}}>
              <div style={{fontSize:18,color:"rgba(232,220,200,0.8)",marginBottom:20,lineHeight:1.8}}>確定要刪除這筆記錄嗎？</div>
              <div style={{display:"flex",gap:10}}>
                <button style={{flex:1,padding:"10px 0",background:"rgba(200,80,80,0.15)",border:"1px solid rgba(200,80,80,0.3)",borderRadius:9,color:"rgba(220,120,100,0.9)",fontFamily:"'Noto Serif TC',serif",fontSize:12,cursor:"pointer"}} onClick={()=>deleteItem(confirmDelete)}>刪除</button>
                <button style={{flex:1,padding:"10px 0",background:"transparent",border:"1px solid rgba(200,170,100,0.2)",borderRadius:9,color:"rgba(200,170,100,0.5)",fontFamily:"'Noto Serif TC',serif",fontSize:12,cursor:"pointer"}} onClick={()=>setConfirmDelete(null)}>取消</button>
              </div>
            </div>
          </div>}
        </div>
      </div>
    </>;
  }

  // ── DETAIL VIEW ──
  if(view==="detail"&&detailItem){
    const item=detailItem;
    return <>
      <style>{CSS}</style>
      <div style={S.app}>
        <Particles/>
        <div style={S.wrap}>
          <button style={S.backBtn} onClick={()=>setView("history")}>← 記錄</button>
          <div style={{textAlign:"center",marginBottom:20,padding:"16px",background:"rgba(200,170,100,0.04)",border:"1px solid rgba(200,170,100,0.1)",borderRadius:14}}>
            <div style={{fontSize:10,color:"rgba(200,170,100,0.4)",letterSpacing:2,marginBottom:6}}>{formatDate(item.ts)}</div>
            <div style={{fontFamily:"'Ma Shan Zheng',cursive",fontSize:18,color:"#c8a870",letterSpacing:4}}>禪卡解讀</div>
          </div>
          {item.type==="single"&&<>
            <div style={{display:"flex",gap:14,alignItems:"flex-start",marginBottom:16}}>
              <CardVisual name={item.card}/>
              <div style={{flex:1}}>
                <div style={{fontSize:10,letterSpacing:2,color:"rgba(200,170,100,0.5)",marginBottom:5}}>抽到的牌</div>
                <div style={{fontSize:15,color:"#c8a870",fontFamily:"'Ma Shan Zheng',cursive",marginBottom:6}}>{item.card}</div>
                <div style={{fontSize:16,color:"rgba(232,220,200,0.5)",lineHeight:1.6}}>{item.q}</div>
              </div>
            </div>
            <div style={S.resultBox}>{item.result}</div>
          </>}
          {item.type==="conv"&&item.rounds?.map((r,i)=><div key={i} style={S.roundCard}>
            <div style={S.roundQ}>
              <CardVisual name={r.card}/>
              <div style={{flex:1,paddingTop:4}}>
                <span style={S.badge}>第 {i+1} 張 · {r.card}</span>
                <div style={{...S.qText,marginTop:8}}>{r.q}</div>
              </div>
            </div>
            <div style={S.roundDivider}/>
            <div style={S.roundResult}>{r.result}</div>
          </div>)}
        </div>
      </div>
    </>;
  }

  // ── MAIN VIEW ──
  return <>
    <style>{CSS}</style>
    <div style={S.app}>
      <Particles/>
      <div style={S.wrap}>
        {/* Header */}
        <div style={{textAlign:"center",marginBottom:28,paddingTop:8}}>
          <span style={{fontSize:24,opacity:0.7,display:"block",marginBottom:7,animation:"pulse 4s ease-in-out infinite"}}>☽</span>
          <h1 style={{fontFamily:"'Ma Shan Zheng',cursive",fontSize:23,color:"#c8a870",letterSpacing:6,marginBottom:4}}>奧修禪卡解讀</h1>
          <div style={{width:44,height:1,background:"linear-gradient(90deg,transparent,#c8a870,transparent)",margin:"8px auto"}}/>
          <div style={{display:"flex",justifyContent:"center",alignItems:"center",gap:8,marginTop:6}}>
            <p style={{fontSize:10,color:"rgba(200,170,100,0.4)",letterSpacing:3}}>OSHO ZEN TAROT</p>
            {storageReady&&<button onClick={()=>setView("history")} style={{padding:"3px 10px",background:"rgba(200,170,100,0.07)",border:"1px solid rgba(200,170,100,0.2)",borderRadius:20,color:"rgba(200,170,100,0.5)",fontFamily:"'Noto Serif TC',serif",fontSize:10,letterSpacing:2,cursor:"pointer"}}>
              記錄 {history.length>0?`(${history.length})`:""}
            </button>}
          </div>
        </div>

        {/* Mode tabs */}
        <div style={S.tabs}>
          <button style={S.tab(tab==="single")} onClick={()=>{setTab("single");resetMain();}}>單張解讀</button>
          <button style={S.tab(tab==="conv")} onClick={()=>{setTab("conv");resetMain();}}>對話式追問</button>
        </div>

        {/* ── SINGLE ── */}
        {tab==="single"&&<>
          {!sResult&&<>
            <div style={S.box}>
              <span style={S.lbl}>✦ 問題與牌卡</span>
              <div style={{marginBottom:12}}>
                <label style={S.label}>你的問題</label>
                <textarea style={S.inp} rows={3} placeholder="例：我該如何面對目前的狀況？" value={sq} onChange={e=>setSq(e.target.value)}/>
              </div>
              <div>
                <label style={S.label}>抽到的牌</label>
                <input style={S.inp} placeholder="例：時機成熟、整合、順著流走…" value={sc} onChange={e=>setSc(e.target.value)}/>
              </div>
            </div>
            {!loading&&<button style={S.btn(canSingle)} onClick={canSingle?doSingle:undefined}>啟動解讀</button>}
          </>}
          {loading&&!sResult&&<Spinner/>}
          {sResult&&<div style={{animation:"fadeIn .7s ease-out"}}>
            <div style={{textAlign:"center",marginBottom:18,padding:"16px",background:"rgba(200,170,100,0.04)",border:"1px solid rgba(200,170,100,0.1)",borderRadius:14}}>
              <div style={{fontSize:20,marginBottom:6}}>✦</div>
              <div style={{fontFamily:"'Ma Shan Zheng',cursive",fontSize:17,color:"#c8a870",letterSpacing:4}}>禪卡解讀</div>
            </div>
            <div style={{display:"flex",gap:14,alignItems:"flex-start",marginBottom:14}}>
              <CardVisual name={sc}/>
              <div style={{flex:1}}>
                <div style={{fontSize:10,letterSpacing:2,color:"rgba(200,170,100,0.5)",marginBottom:5}}>抽到的牌</div>
                <div style={{fontSize:15,color:"#c8a870",letterSpacing:1,fontFamily:"'Ma Shan Zheng',cursive"}}>{sc}</div>
                <div style={{fontSize:16,color:"rgba(232,220,200,0.5)",marginTop:5,lineHeight:1.6}}>{sq}</div>
              </div>
            </div>
            <div style={S.resultBox}>{sResult}</div>
            <button style={S.ghostBtn} onClick={resetMain}>重新解讀</button>
          </div>}
        </>}

        {/* ── CONV ── */}
        {tab==="conv"&&<>
          {rounds.length>0&&<div style={{display:"flex",gap:5,marginBottom:18,alignItems:"center"}}>
            {Array.from({length:MAX_ROUNDS}).map((_,i)=><div key={i} style={{flex:1,height:3,borderRadius:4,background:i<rounds.length?"rgba(200,170,100,0.5)":"rgba(200,170,100,0.12)",transition:"background .4s"}}/>)}
            <span style={{fontSize:10,color:"rgba(200,170,100,0.4)",marginLeft:6,flexShrink:0}}>{rounds.length}/{MAX_ROUNDS}</span>
          </div>}
          {rounds.map((r,i)=><div key={i} style={{...S.roundCard,animation:"fadeIn .6s ease-out"}}>
            <div style={S.roundQ}>
              <CardVisual name={r.card}/>
              <div style={{flex:1,paddingTop:4}}>
                <span style={S.badge}>第 {i+1} 張 · {r.card}</span>
                <div style={{...S.qText,marginTop:8}}>{r.q}</div>
              </div>
            </div>
            <div style={S.roundDivider}/>
            <div style={S.roundResult}>{r.result}</div>
          </div>)}
          {loading&&<Spinner/>}
          {!isDone&&!loading&&<div style={{...S.box,animation:rounds.length>0?"fadeIn .5s ease-out":"none"}}>
            <span style={S.lbl}>✦ {rounds.length===0?"第一張牌":`第 ${rounds.length+1} 張 · 繼續追問`}</span>
            <div style={{marginBottom:12}}>
              <label style={S.label}>你的問題</label>
              <textarea style={S.inp} rows={2} placeholder={rounds.length===0?"例：我目前的狀況需要注意什麼？":"繼續追問，或換一個角度…"} value={curQ} onChange={e=>setCurQ(e.target.value)}/>
            </div>
            <div style={{display:"flex",gap:10,alignItems:"flex-end"}}>
              <div style={{flex:1}}>
                <label style={S.label}>抽到的牌</label>
                <input style={S.inp} placeholder="牌名⋯" value={curC} onChange={e=>setCurC(e.target.value)}/>
              </div>
              <button style={{...S.btn(canRound,true),marginBottom:0}} onClick={canRound?doRound:undefined}>
                {rounds.length===0?"啟動":"繼續"}
              </button>
            </div>
          </div>}
          {isDone&&!loading&&<div style={{textAlign:"center",padding:"16px 0 6px",fontSize:11,letterSpacing:3,color:"rgba(200,170,100,0.45)"}}>✦ 五張牌的旅程已完成 ✦</div>}
          {rounds.length>0&&!loading&&<button style={S.ghostBtn} onClick={resetMain}>重新開始</button>}
        </>}

        {error&&<div style={{color:"rgba(220,120,100,0.8)",fontSize:11,textAlign:"center",padding:10,background:"rgba(220,120,100,0.06)",borderRadius:7,border:"1px solid rgba(220,120,100,0.15)",marginTop:10}}>{error}</div>}
      </div>
    </div>
  </>;
}

function Spinner(){
  return <div style={{textAlign:"center",padding:"36px 0"}}>
    <span style={{fontSize:28,display:"block",marginBottom:12,animation:"spin 3s linear infinite"}}>⟳</span>
    <div style={{fontSize:11,letterSpacing:4,color:"rgba(200,170,100,0.5)",animation:"fadeInOut 2s ease-in-out infinite"}}>牌語正在顯現⋯</div>
  </div>;
}

function Particles(){
  return <div style={{position:"fixed",inset:0,pointerEvents:"none",overflow:"hidden"}}>
    {PARTICLES.map(p=><div key={p.id} style={{position:"absolute",left:p.left,width:p.size,height:p.size,background:"rgba(200,170,100,0.3)",borderRadius:"50%",animationName:"float",animationTimingFunction:"linear",animationIterationCount:"infinite",animationDelay:p.delay,animationDuration:p.duration}}/>)}
  </div>;
}

const CSS=`
  @import url('https://fonts.googleapis.com/css2?family=Noto+Serif+TC:wght@300;400;600&family=Ma+Shan+Zheng&display=swap');
  *{box-sizing:border-box;margin:0;padding:0;}
  @keyframes pulse{0%,100%{opacity:0.5;transform:scale(1)}50%{opacity:0.9;transform:scale(1.05)}}
  @keyframes spin{0%{transform:rotate(0deg)}100%{transform:rotate(360deg)}}
  @keyframes fadeInOut{0%,100%{opacity:0.3}50%{opacity:0.8}}
  @keyframes fadeIn{from{opacity:0;transform:translateY(12px)}to{opacity:1;transform:translateY(0)}}
  @keyframes float{0%{transform:translateY(100vh);opacity:0}10%{opacity:1}90%{opacity:0.3}100%{transform:translateY(-10vh) translateX(20px);opacity:0}}
  input::placeholder,textarea::placeholder{color:rgba(200,170,100,0.22);}
  input:focus,textarea:focus{border-color:rgba(200,170,100,0.4)!important;background:rgba(255,255,255,0.06)!important;outline:none;}
`;