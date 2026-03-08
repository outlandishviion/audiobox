import { useState, useRef, useEffect } from "react";

const FONTS = `@import url('https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@300;400;500;600;700;800&family=JetBrains+Mono:wght@400;500&display=swap');`;

const C = {
  bg:"#0b0b0f", sidebar:"#0d0d12", card:"#161618", cardHov:"#1e1e20",
  border:"#1f1f22", border2:"#2a2a2e",
  txt:"#e8e8f2", txt2:"#888892", txt3:"#46464e",
  accent:"#e8560a", accent2:"#ff7c3a",
  amber:"#f59e0b", teal:"#14b8a6",
  grad:"linear-gradient(135deg,#e8560a,#f59e0b)",
  gradSoft:"linear-gradient(135deg,#e8560a88,#f59e0b66)",
};

const TRACKS = [
  {id:1, title:"Trouble Weighs A Ton",     artist:"Dan Auerbach", album:"Keep It Hid",             dur:214,plays:42,liked:true, color:"#e8560a"},
  {id:2, title:"I Want Some More",          artist:"Dan Auerbach", album:"Keep It Hid",             dur:187,plays:38,liked:false,color:"#e8560a"},
  {id:3, title:"Heartbroken In Disrepair",  artist:"Dan Auerbach", album:"Keep It Hid",             dur:198,plays:31,liked:true, color:"#e8560a"},
  {id:4, title:"Because I Should",          artist:"Dan Auerbach", album:"Keep It Hid",             dur:203,plays:27,liked:false,color:"#e8560a"},
  {id:5, title:"Whispered Words",           artist:"Dan Auerbach", album:"Keep It Hid",             dur:221,plays:19,liked:false,color:"#e8560a"},
  {id:6, title:"Real Desire",               artist:"Dan Auerbach", album:"Keep It Hid",             dur:176,plays:55,liked:true, color:"#e8560a"},
  {id:7, title:"When The Night Comes",      artist:"Dan Auerbach", album:"Keep It Hid",             dur:234,plays:48,liked:false,color:"#e8560a"},
  {id:8, title:"Oblivion",                  artist:"Grimes",       album:"Visions",                 dur:305,plays:61,liked:true, color:"#c2410c"},
  {id:9, title:"Midnight City",             artist:"M83",          album:"Hurry Up We're Dreaming", dur:243,plays:74,liked:true, color:"#0ea5e9"},
  {id:10,title:"Motion Picture Soundtrack", artist:"Radiohead",    album:"Kid A",                   dur:287,plays:33,liked:false,color:"#10b981"},
  {id:11,title:"Breathe (In The Air)",      artist:"Pink Floyd",   album:"Dark Side of the Moon",   dur:162,plays:29,liked:false,color:"#6366f1"},
  {id:12,title:"Bloom",                     artist:"Beach House",  album:"Teen Dream",              dur:258,plays:44,liked:true, color:"#f59e0b"},
];

const ALBUMS = [
  {id:1,title:"Keep It Hid",             artist:"Dan Auerbach",color:"#e8560a",tracks:12},
  {id:2,title:"Visions",                 artist:"Grimes",      color:"#c2410c",tracks:14},
  {id:3,title:"Hurry Up We're Dreaming", artist:"M83",         color:"#0369a1",tracks:22},
  {id:4,title:"Kid A",                   artist:"Radiohead",   color:"#10b981",tracks:10},
  {id:5,title:"Dark Side of the Moon",   artist:"Pink Floyd",  color:"#6366f1",tracks:10},
  {id:6,title:"Teen Dream",              artist:"Beach House", color:"#f59e0b",tracks:10},
];

const PLAYLISTS_INIT = [
  {id:1,name:"Focus Time",        tracks:[1,8,10,12],color:"#0ea5e9"},
  {id:2,name:"Workout",           tracks:[6,7,9],    color:"#dc2626"},
  {id:3,name:"Daily Drive",       tracks:[3,4,9,11], color:"#14b8a6"},
  {id:4,name:"My First Playlist", tracks:[1,2,3],    color:"#f59e0b"},
];

const RECENT = [
  {...TRACKS[8], type:"track"},
  {...ALBUMS[0], type:"album"},
  {...PLAYLISTS_INIT[0], type:"playlist"},
];

const fmt = s=>`${Math.floor(s/60)}:${(s%60).toString().padStart(2,"0")}`;

function Tile({color,size=48,radius=10,emoji="♪",style={}}){
  const s=typeof size==="number"?size:"100%";
  return(
    <div style={{width:s,height:s,borderRadius:radius,flexShrink:0,
      background:`linear-gradient(145deg,${color}cc,${color}44)`,
      display:"flex",alignItems:"center",justifyContent:"center",
      fontSize:typeof size==="number"?size*0.38:40,
      boxShadow:`0 6px 24px ${color}38`,position:"relative",overflow:"hidden",...style}}>
      <div style={{position:"absolute",inset:0,background:"rgba(0,0,0,0.1)"}}/>
      <span style={{position:"relative",zIndex:1}}>{emoji}</span>
    </div>
  );
}

function Heart({liked,onToggle,size=15}){
  return(
    <button onClick={e=>{e.stopPropagation();onToggle();}} style={{
      background:"none",border:"none",cursor:"pointer",padding:"3px 5px",
      color:liked?"#ec4899":C.txt3,fontSize:size,transition:"transform 0.15s,color 0.2s",lineHeight:1}}
      onMouseEnter={e=>e.currentTarget.style.transform="scale(1.3)"}
      onMouseLeave={e=>e.currentTarget.style.transform="scale(1)"}
    >{liked?"♥":"♡"}</button>
  );
}

function Pill({children,onClick,active,variant,style={}}){
  const isPrimary=variant==="primary";
  return(
    <button onClick={onClick} style={{
      padding:"8px 18px",borderRadius:20,cursor:"pointer",fontSize:13,fontWeight:600,
      fontFamily:"'Plus Jakarta Sans',sans-serif",transition:"all 0.2s",
      border:isPrimary?"none":active?`1px solid ${C.accent}44`:`1px solid ${C.border2}`,
      background:isPrimary?C.grad:active?`${C.accent}18`:"transparent",
      color:isPrimary?"#fff":active?C.accent2:C.txt2,...style}}
      onMouseEnter={e=>{if(!isPrimary&&!active){e.currentTarget.style.background=C.cardHov;e.currentTarget.style.color=C.txt;}}}
      onMouseLeave={e=>{if(!isPrimary&&!active){e.currentTarget.style.background="transparent";e.currentTarget.style.color=C.txt2;}}}
    >{children}</button>
  );
}

function SRow({title,children}){
  return(
    <div style={{marginBottom:40}}>
      <div style={{display:"flex",alignItems:"center",justifyContent:"space-between",marginBottom:16}}>
        <div style={{fontSize:16,fontWeight:700,color:C.txt,letterSpacing:"-0.2px"}}>{title}</div>
        <button style={{background:"none",border:"none",color:C.txt3,cursor:"pointer",fontSize:12,fontFamily:"'Plus Jakarta Sans',sans-serif",transition:"color 0.2s"}}
          onMouseEnter={e=>e.currentTarget.style.color=C.accent2} onMouseLeave={e=>e.currentTarget.style.color=C.txt3}>See all →</button>
      </div>
      <div style={{display:"flex",gap:16,overflowX:"auto",paddingBottom:4,scrollbarWidth:"none"}}>{children}</div>
    </div>
  );
}

export default function App(){
  const [page,setPage]=useState("library");
  const [tracks,setTracks]=useState(TRACKS);
  const [playlists,setPlaylists]=useState(PLAYLISTS_INIT);
  const [cur,setCur]=useState(null);
  const [playing,setPlaying]=useState(false);
  const [prog,setProg]=useState(0);
  const [vol,setVol]=useState(75);
  const [shuffle,setShuffle]=useState(false);
  const [repeat,setRepeat]=useState("off");
  const [queue,setQueue]=useState([]);
  const [showQ,setShowQ]=useState(false);
  const [selPL,setSelPL]=useState(null);
  const [search,setSearch]=useState("");
  const [uploads,setUploads]=useState([]);
  const [dragging,setDragging]=useState(false);
  const [plView,setPlView]=useState("tile");
  const [renameId,setRenameId]=useState(null);
  const [renameVal,setRenameVal]=useState("");
  const [newPLModal,setNewPLModal]=useState(false);
  const [newPLName,setNewPLName]=useState("");
  const [ctx,setCtx]=useState(null);
  const [toast,setToast]=useState(null);
  const timer=useRef();

  useEffect(()=>{
    if(playing&&cur){
      timer.current=setInterval(()=>{
        setProg(p=>{if(p>=100){setPlaying(false);return 0;}return p+(100/cur.dur)*0.5;});
      },500);
    }
    return()=>clearInterval(timer.current);
  },[playing,cur]);

  const notify=msg=>{setToast(msg);setTimeout(()=>setToast(null),2400);};
  const playT=t=>{setCur(t);setPlaying(true);setProg(0);};
  const toggleLike=id=>setTracks(ts=>ts.map(t=>t.id===id?{...t,liked:!t.liked}:t));
  const addQ=t=>{setQueue(q=>[...q,t]);notify(`Added "${t.title}" to queue`);setCtx(null);};
  const next=t=>{setQueue(q=>[t,...q]);notify(`"${t.title}" plays next`);setCtx(null);};
  const filtered=tracks.filter(t=>t.title.toLowerCase().includes(search.toLowerCase())||t.artist.toLowerCase().includes(search.toLowerCase()));

  useEffect(()=>{const h=()=>setCtx(null);window.addEventListener("click",h);return()=>window.removeEventListener("click",h);},[]);

  const nav=[{id:"library",icon:"◎",label:"Library"},{id:"playlists",icon:"♫",label:"Playlists"},{id:"upload",icon:"⬆",label:"Upload"}];

  return(
    <div style={{fontFamily:"'Plus Jakarta Sans',sans-serif",background:C.bg,height:"100vh",color:C.txt,display:"flex",flexDirection:"column",overflow:"hidden"}}>
      <style>{FONTS}{`*{box-sizing:border-box}::-webkit-scrollbar{width:3px;height:3px}::-webkit-scrollbar-track{background:transparent}::-webkit-scrollbar-thumb{background:${C.border2};border-radius:2px}input{outline:none}@keyframes fadeUp{from{opacity:0;transform:translateY(10px)}to{opacity:1;transform:translateY(0)}}@keyframes pulse{0%,100%{opacity:.7}50%{opacity:1}}`}</style>
      <div style={{display:"flex",flex:1,overflow:"hidden"}}>

        {/* SIDEBAR */}
        <aside style={{width:216,flexShrink:0,background:C.sidebar,borderRight:`1px solid ${C.border}`,display:"flex",flexDirection:"column",padding:"22px 0",zIndex:10}}>
          <div style={{padding:"0 18px",marginBottom:32,display:"flex",alignItems:"center",gap:10}}>
            <div style={{width:36,height:36,borderRadius:10,background:C.grad,display:"flex",alignItems:"center",justifyContent:"center",fontSize:18,boxShadow:`0 4px 16px ${C.accent}55`}}>🎵</div>
            <div>
              <div style={{fontWeight:800,fontSize:15,letterSpacing:"-0.4px",color:"#fff"}}>AudioBox</div>
              <div style={{fontSize:10,color:C.txt3,fontFamily:"'JetBrains Mono'",marginTop:1}}>beta</div>
            </div>
          </div>
          <nav style={{flex:1,padding:"0 10px",display:"flex",flexDirection:"column",gap:2}}>
            {nav.map(({id,icon,label})=>{
              const a=page===id||(page==="playlist-detail"&&id==="playlists");
              return(
                <button key={id} onClick={()=>{setPage(id);setSelPL(null);}} style={{
                  display:"flex",alignItems:"center",gap:12,padding:"11px 12px",borderRadius:10,
                  border:"none",cursor:"pointer",fontFamily:"'Plus Jakarta Sans',sans-serif",
                  background:a?`${C.accent}1a`:"transparent",color:a?C.accent2:C.txt2,
                  fontSize:13,fontWeight:a?700:500,textAlign:"left",transition:"all 0.2s",
                  borderLeft:"3px solid transparent"}}
                  onMouseEnter={e=>{if(!a){e.currentTarget.style.background=C.cardHov;e.currentTarget.style.color=C.txt;}}}
                  onMouseLeave={e=>{if(!a){e.currentTarget.style.background="transparent";e.currentTarget.style.color=C.txt2;}}}
                ><span style={{fontSize:15,width:20,textAlign:"center"}}>{icon}</span>{label}</button>
              );
            })}
          </nav>
          <div style={{margin:"0 12px 12px",padding:14,background:C.card,borderRadius:12,border:`1px solid ${C.border}`}}>
            <div style={{display:"flex",justifyContent:"space-between",fontSize:11,marginBottom:7}}>
              <span style={{color:C.txt2,fontWeight:700}}>Storage</span>
              <span style={{color:C.txt3,fontFamily:"'JetBrains Mono'"}}>1.2/3 GB</span>
            </div>
            <div style={{height:5,background:C.border2,borderRadius:3,overflow:"hidden"}}>
              <div style={{height:"100%",width:"40%",background:C.grad,borderRadius:3}}/>
            </div>
            <div style={{fontSize:10,color:C.txt3,marginTop:5}}>1.8 GB free · €2/month</div>
          </div>
          <button style={{margin:"0 12px",padding:9,borderRadius:10,border:`1px solid ${C.border}`,background:"transparent",color:C.txt3,cursor:"pointer",fontSize:12,fontFamily:"'Plus Jakarta Sans',sans-serif",transition:"all 0.2s"}}
            onMouseEnter={e=>{e.currentTarget.style.background=C.card;e.currentTarget.style.color=C.txt2;}}
            onMouseLeave={e=>{e.currentTarget.style.background="transparent";e.currentTarget.style.color=C.txt3;}}
          >Sign Out</button>
        </aside>

        <div style={{flex:1,display:"flex",flexDirection:"column",overflow:"hidden"}}>
          {/* TOPBAR */}
          <header style={{height:62,flexShrink:0,display:"flex",alignItems:"center",gap:16,padding:"0 30px",borderBottom:`1px solid ${C.border}`,background:"rgba(11,11,15,0.85)",backdropFilter:"blur(24px)",zIndex:5}}>
            <div style={{position:"relative",flex:1,maxWidth:500}}>
              <span style={{position:"absolute",left:13,top:"50%",transform:"translateY(-50%)",color:C.txt3,fontSize:14,pointerEvents:"none"}}>🔍</span>
              <input value={search} onChange={e=>setSearch(e.target.value)} placeholder="Search tracks, artists, albums…"
                style={{width:"100%",background:C.card,border:`1px solid ${search?C.accent+"55":C.border}`,borderRadius:12,padding:"9px 14px 9px 40px",color:C.txt,fontSize:13,fontFamily:"'Plus Jakarta Sans',sans-serif",transition:"border-color 0.2s,box-shadow 0.2s",boxShadow:search?`0 0 0 3px ${C.accent}18`:"none"}}/>
            </div>
            <div style={{width:34,height:34,borderRadius:"50%",background:C.grad,display:"flex",alignItems:"center",justifyContent:"center",fontSize:15,cursor:"pointer",boxShadow:`0 4px 12px ${C.accent}40`,flexShrink:0}}>👤</div>
          </header>

          {/* CONTENT */}
          <main style={{flex:1,overflowY:"auto",paddingBottom:90}}>
            {page==="library"&&<LibPage tracks={filtered} albums={ALBUMS} playlists={playlists} cur={cur} playing={playing} playT={playT} toggleLike={toggleLike} openCtx={(e,t)=>{e.preventDefault();setCtx({x:e.clientX,y:e.clientY,t});}} onUpload={()=>setPage("upload")} onPL={p=>{setSelPL(p);setPage("playlist-detail");}}/>}
            {page==="playlists"&&<PLPage playlists={playlists} setPlaylists={setPlaylists} tracks={tracks} view={plView} setView={setPlView} renameId={renameId} setRenameId={setRenameId} renameVal={renameVal} setRenameVal={setRenameVal} modal={newPLModal} setModal={setNewPLModal} newName={newPLName} setNewName={setNewPLName} onOpen={p=>{setSelPL(p);setPage("playlist-detail");}} notify={notify}/>}
            {page==="playlist-detail"&&selPL&&<PLDetail playlist={selPL} tracks={tracks} playT={playT} cur={cur} playing={playing} toggleLike={toggleLike} openCtx={(e,t)=>{e.preventDefault();setCtx({x:e.clientX,y:e.clientY,t});}} onBack={()=>setPage("playlists")}/>}
            {page==="upload"&&<UpPage uploads={uploads} setUploads={setUploads} dragging={dragging} setDragging={setDragging} notify={notify}/>}
          </main>
        </div>
      </div>

      {/* PLAYER */}
      <PlayerBar cur={cur} playing={playing} setPlaying={setPlaying} prog={prog} setProg={setProg} vol={vol} setVol={setVol} shuffle={shuffle} setShuffle={setShuffle} repeat={repeat} setRepeat={setRepeat} queue={queue} showQ={showQ} setShowQ={setShowQ} toggleLike={toggleLike}/>

      {showQ&&<QPanel queue={queue} setQueue={setQueue} cur={cur} playT={playT} onClose={()=>setShowQ(false)}/>}

      {ctx&&(
        <div style={{position:"fixed",left:ctx.x,top:ctx.y,zIndex:9999,background:"#1a1a1e",border:`1px solid ${C.border2}`,borderRadius:12,padding:6,minWidth:200,boxShadow:"0 12px 40px rgba(0,0,0,0.7)"}}>
          {[["▶  Play Now",()=>playT(ctx.t)],["⏭  Play Next",()=>next(ctx.t)],["＋  Add to Queue",()=>addQ(ctx.t)]].map(([lbl,fn])=>(
            <button key={lbl} onClick={fn} style={{display:"block",width:"100%",textAlign:"left",padding:"9px 14px",background:"transparent",border:"none",color:C.txt2,cursor:"pointer",fontSize:12,borderRadius:7,fontFamily:"'Plus Jakarta Sans',sans-serif",transition:"all 0.15s"}}
              onMouseEnter={e=>{e.currentTarget.style.background=C.cardHov;e.currentTarget.style.color=C.txt;}}
              onMouseLeave={e=>{e.currentTarget.style.background="transparent";e.currentTarget.style.color=C.txt2;}}
            >{lbl}</button>
          ))}
          {/* Add to Playlist submenu */}
          <div style={{position:"relative"}}
            onMouseEnter={e=>e.currentTarget.querySelector(".pl-sub").style.display="block"}
            onMouseLeave={e=>e.currentTarget.querySelector(".pl-sub").style.display="none"}
          >
            <button style={{display:"flex",alignItems:"center",justifyContent:"space-between",width:"100%",textAlign:"left",padding:"9px 14px",background:"transparent",border:"none",color:C.txt2,cursor:"pointer",fontSize:12,borderRadius:7,fontFamily:"'Plus Jakarta Sans',sans-serif",transition:"all 0.15s"}}
              onMouseEnter={e=>{e.currentTarget.style.background=C.cardHov;e.currentTarget.style.color=C.txt;}}
              onMouseLeave={e=>{e.currentTarget.style.background="transparent";e.currentTarget.style.color=C.txt2;}}
            >
              <span>🎵  Add to Playlist</span>
              <span style={{fontSize:10,opacity:0.5}}>▶</span>
            </button>
            <div className="pl-sub" style={{display:"none",position:"absolute",left:"100%",top:0,background:"#1a1a1e",border:`1px solid ${C.border2}`,borderRadius:10,padding:6,minWidth:180,boxShadow:"0 8px 28px rgba(0,0,0,0.6)",zIndex:10000}}>
              {playlists.map(p=>(
                <button key={p.id} onClick={()=>{notify(`Added to "${p.name}"`);setCtx(null);}} style={{display:"flex",alignItems:"center",gap:9,width:"100%",textAlign:"left",padding:"8px 12px",background:"transparent",border:"none",color:C.txt2,cursor:"pointer",fontSize:12,borderRadius:7,fontFamily:"'Plus Jakarta Sans',sans-serif",transition:"all 0.15s"}}
                  onMouseEnter={e=>{e.currentTarget.style.background=C.cardHov;e.currentTarget.style.color=C.txt;}}
                  onMouseLeave={e=>{e.currentTarget.style.background="transparent";e.currentTarget.style.color=C.txt2;}}
                >
                  <div style={{width:22,height:22,borderRadius:5,background:`linear-gradient(135deg,${p.color}cc,${p.color}55)`,flexShrink:0}}/>
                  <span style={{whiteSpace:"nowrap",overflow:"hidden",textOverflow:"ellipsis"}}>{p.name}</span>
                </button>
              ))}
            </div>
          </div>
          <div style={{height:1,background:C.border,margin:"4px 8px"}}/>
          {[["✎  Rename",()=>{notify("Double-click title to rename");setCtx(null);}],["🗑  Delete",()=>{notify("Track deleted");setCtx(null);}]].map(([lbl,fn])=>(
            <button key={lbl} onClick={fn} style={{display:"block",width:"100%",textAlign:"left",padding:"9px 14px",background:"transparent",border:"none",color:lbl.includes("Delete")?"#ef4444aa":C.txt2,cursor:"pointer",fontSize:12,borderRadius:7,fontFamily:"'Plus Jakarta Sans',sans-serif",transition:"all 0.15s"}}
              onMouseEnter={e=>{e.currentTarget.style.background=C.cardHov;e.currentTarget.style.color=lbl.includes("Delete")?"#ef4444":C.txt;}}
              onMouseLeave={e=>{e.currentTarget.style.background="transparent";e.currentTarget.style.color=lbl.includes("Delete")?"#ef4444aa":C.txt2;}}
            >{lbl}</button>
          ))}
        </div>
      )}

      {toast&&<div style={{position:"fixed",bottom:96,left:"50%",transform:"translateX(-50%)",background:"#1e1e2e",border:`1px solid ${C.accent}44`,color:C.accent2,padding:"10px 22px",borderRadius:24,fontSize:13,zIndex:9999,boxShadow:`0 4px 24px ${C.accent}30`,animation:"fadeUp 0.25s ease",fontWeight:600,whiteSpace:"nowrap"}}>{toast}</div>}
    </div>
  );
}

function LibPage({tracks,albums,playlists,cur,playing,playT,toggleLike,openCtx,onUpload,onPL}){
  if(!tracks.length&&!albums.length) return(
    <div style={{display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center",height:"70vh",gap:20,animation:"fadeUp 0.4s ease"}}>
      <div style={{fontSize:70,filter:`drop-shadow(0 0 28px ${C.accent}88)`}}>📦</div>
      <div style={{fontSize:26,fontWeight:800,color:"#fff",letterSpacing:"-0.5px"}}>Your library is empty</div>
      <div style={{color:C.txt2,fontSize:15}}>Upload your music to get started</div>
      <button onClick={onUpload} style={{marginTop:8,padding:"13px 36px",borderRadius:24,border:"none",background:C.grad,color:"#fff",fontWeight:700,cursor:"pointer",fontSize:15,fontFamily:"'Plus Jakarta Sans',sans-serif",boxShadow:`0 8px 24px ${C.accent}55`,transition:"transform 0.2s"}}
        onMouseEnter={e=>e.currentTarget.style.transform="translateY(-2px)"} onMouseLeave={e=>e.currentTarget.style.transform="translateY(0)"}
      >Upload Music</button>
    </div>
  );

  return(
    <div style={{padding:"28px 32px",animation:"fadeUp 0.3s ease"}}>
      <div style={{marginBottom:40}}>
        <div style={{fontSize:20,fontWeight:800,marginBottom:18,color:"#fff",letterSpacing:"-0.4px"}}>Recently Played</div>
        <div style={{display:"grid",gridTemplateColumns:"repeat(3,1fr)",gap:12}}>
          {RECENT.map((item,i)=>{
            const isT=item.type==="track";
            return(
              <button key={i} onClick={()=>isT&&playT(item)} style={{display:"flex",alignItems:"center",gap:14,background:C.card,border:`1px solid ${C.border}`,borderRadius:14,padding:"14px 16px",cursor:"pointer",textAlign:"left",transition:"all 0.2s",fontFamily:"'Plus Jakarta Sans',sans-serif",color:C.txt}}
                onMouseEnter={e=>{e.currentTarget.style.background=C.cardHov;e.currentTarget.style.transform="translateY(-2px)";e.currentTarget.style.boxShadow="0 8px 24px rgba(0,0,0,0.4)";}}
                onMouseLeave={e=>{e.currentTarget.style.background=C.card;e.currentTarget.style.transform="translateY(0)";e.currentTarget.style.boxShadow="none";}}
              >
                <Tile color={item.color} size={50} emoji={isT?"♪":"🎶"}/>
                <div style={{minWidth:0,flex:1}}>
                  <div style={{fontWeight:700,fontSize:13,color:"#eee",whiteSpace:"nowrap",overflow:"hidden",textOverflow:"ellipsis"}}>{item.title||item.name}</div>
                  <div style={{fontSize:12,color:C.txt2,marginTop:3}}>{item.artist||(item.tracks?.length!==undefined?`${item.tracks.length} tracks`:"")}</div>
                </div>
                <div style={{fontSize:18,opacity:0.25,flexShrink:0}}>▶</div>
              </button>
            );
          })}
        </div>
      </div>
      <SRow title="Albums">{albums.map(a=>(
        <div key={a.id} style={{flexShrink:0,width:144,cursor:"pointer",transition:"transform 0.2s"}}
          onMouseEnter={e=>e.currentTarget.style.transform="translateY(-4px)"} onMouseLeave={e=>e.currentTarget.style.transform="translateY(0)"}
        ><Tile color={a.color} size={144} radius={14} emoji="🎵" style={{marginBottom:10}}/><div style={{fontWeight:700,fontSize:13,color:"#eee",whiteSpace:"nowrap",overflow:"hidden",textOverflow:"ellipsis"}}>{a.title}</div><div style={{fontSize:11,color:C.txt2,marginTop:2}}>{a.artist}</div></div>
      ))}</SRow>
      <SRow title="Playlists">{playlists.map(p=>(
        <div key={p.id} style={{flexShrink:0,width:144,cursor:"pointer",transition:"transform 0.2s"}} onClick={()=>onPL(p)}
          onMouseEnter={e=>e.currentTarget.style.transform="translateY(-4px)"} onMouseLeave={e=>e.currentTarget.style.transform="translateY(0)"}
        ><Tile color={p.color} size={144} radius={14} emoji="🎶" style={{marginBottom:10}}/><div style={{fontWeight:700,fontSize:13,color:"#eee"}}>{p.name}</div><div style={{fontSize:11,color:C.txt2,marginTop:2}}>{p.tracks.length} tracks</div></div>
      ))}</SRow>
      <div style={{fontSize:16,fontWeight:700,color:C.txt,marginBottom:14}}>All Tracks</div>
      <TTable tracks={tracks} cur={cur} playing={playing} playT={playT} toggleLike={toggleLike} openCtx={openCtx}/>
    </div>
  );
}

function TTable({tracks,cur,playing,playT,toggleLike,openCtx}){
  return(
    <div style={{background:C.card,borderRadius:14,border:`1px solid ${C.border}`,overflow:"hidden"}}>
      <div style={{display:"grid",gridTemplateColumns:"36px 42px 1fr 160px 160px 52px 60px 38px",gap:8,padding:"9px 16px",borderBottom:`1px solid ${C.border}`,fontSize:10,color:C.txt3,fontWeight:700,letterSpacing:"0.6px",textTransform:"uppercase"}}>
        <span>#</span><span/><span>Title</span><span>Artist</span><span>Album</span><span style={{textAlign:"right"}}>Plays</span><span style={{textAlign:"right"}}>Time</span><span/>
      </div>
      {tracks.map((t,i)=>{
        const a=cur?.id===t.id;
        return(
          <div key={t.id} onDoubleClick={()=>playT(t)} onContextMenu={e=>openCtx(e,t)}
            style={{display:"grid",gridTemplateColumns:"36px 42px 1fr 160px 160px 52px 60px 38px",gap:8,padding:"9px 16px",alignItems:"center",cursor:"pointer",background:a?`${C.accent}0d`:"transparent",borderBottom:`1px solid ${C.border}18`,transition:"background 0.15s"}}
            onMouseEnter={e=>{if(!a)e.currentTarget.style.background=C.cardHov;}} onMouseLeave={e=>{if(!a)e.currentTarget.style.background="transparent";}}
          >
            <span style={{fontSize:11,color:a?C.accent2:C.txt3,fontFamily:"'JetBrains Mono'",textAlign:"center"}}>{a&&playing?<span style={{animation:"pulse 1.2s infinite"}}>▶</span>:i+1}</span>
            <Tile color={t.color} size={36} radius={7} emoji="♪"/>
            <span style={{fontSize:13,fontWeight:600,color:a?C.accent2:"#ddd",whiteSpace:"nowrap",overflow:"hidden",textOverflow:"ellipsis"}}>{t.title}</span>
            <span style={{fontSize:12,color:C.txt2,whiteSpace:"nowrap",overflow:"hidden",textOverflow:"ellipsis"}}>{t.artist}</span>
            <span style={{fontSize:12,color:C.txt3,whiteSpace:"nowrap",overflow:"hidden",textOverflow:"ellipsis"}}>{t.album}</span>
            <span style={{fontSize:11,color:C.txt3,textAlign:"right",fontFamily:"'JetBrains Mono'"}}>{t.plays}</span>
            <span style={{fontSize:11,color:C.txt3,textAlign:"right",fontFamily:"'JetBrains Mono'"}}>{fmt(t.dur)}</span>
            <Heart liked={t.liked} onToggle={()=>toggleLike(t.id)} size={13}/>
          </div>
        );
      })}
    </div>
  );
}

function PLPage({playlists,setPlaylists,tracks,view,setView,renameId,setRenameId,renameVal,setRenameVal,modal,setModal,newName,setNewName,onOpen,notify}){
  const del=id=>{setPlaylists(ps=>ps.filter(p=>p.id!==id));notify("Playlist deleted");};
  const commit=id=>{if(renameVal.trim())setPlaylists(ps=>ps.map(p=>p.id===id?{...p,name:renameVal}:p));setRenameId(null);setRenameVal("");};
  const create=()=>{if(!newName.trim())return;const cols=["#7c3aed","#0ea5e9","#14b8a6","#ef4444","#f59e0b","#ec4899"];setPlaylists(ps=>[...ps,{id:Date.now(),name:newName,tracks:[],color:cols[ps.length%cols.length]}]);notify(`"${newName}" created`);setNewName("");setModal(false);};

  return(
    <div style={{padding:"28px 32px",animation:"fadeUp 0.3s ease"}}>
      <div style={{display:"flex",alignItems:"center",justifyContent:"space-between",marginBottom:24}}>
        <div style={{fontSize:24,fontWeight:800,color:"#fff",letterSpacing:"-0.5px"}}>Playlists</div>
        <div style={{display:"flex",gap:8,alignItems:"center"}}>
          <div style={{display:"flex",background:C.card,borderRadius:9,padding:3,border:`1px solid ${C.border}`,gap:2}}>
            {[["tile","⊞"],["list","☰"]].map(([v,icon])=>(
              <button key={v} onClick={()=>setView(v)} style={{padding:"5px 10px",borderRadius:7,border:"none",cursor:"pointer",fontSize:14,background:view===v?`${C.accent}22`:"transparent",color:view===v?C.accent2:C.txt3,fontFamily:"'Plus Jakarta Sans',sans-serif",transition:"all 0.2s"}}>{icon}</button>
            ))}
          </div>
          <Pill onClick={()=>setModal(true)} variant="primary" style={{boxShadow:`0 4px 16px ${C.accent}44`}}>＋ New Playlist</Pill>
        </div>
      </div>
      {view==="tile"?(
        <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fill,minmax(156px,1fr))",gap:20}}>
          {playlists.map(p=>(
            <div key={p.id} style={{position:"relative",cursor:"pointer"}}>
              <div onClick={()=>onOpen(p)} style={{transition:"transform 0.2s"}}
                onMouseEnter={e=>e.currentTarget.style.transform="translateY(-4px)"} onMouseLeave={e=>e.currentTarget.style.transform="translateY(0)"}
              ><Tile color={p.color} size="100%" radius={14} emoji="🎶" style={{width:"100%",aspectRatio:"1",height:"auto",marginBottom:10}}/></div>
              {renameId===p.id?(
                <input value={renameVal} onChange={e=>setRenameVal(e.target.value)} onBlur={()=>commit(p.id)} onKeyDown={e=>{if(e.key==="Enter")commit(p.id);if(e.key==="Escape")setRenameId(null);}} autoFocus style={{background:C.card,border:`1px solid ${C.accent}`,borderRadius:7,color:"#fff",padding:"5px 9px",fontSize:12,width:"100%",fontFamily:"'Plus Jakarta Sans',sans-serif"}}/>
              ):(
                <div style={{fontWeight:700,fontSize:13,color:"#eee"}} onDoubleClick={()=>{setRenameId(p.id);setRenameVal(p.name);}}>{p.name}</div>
              )}
              <div style={{fontSize:11,color:C.txt2,marginTop:2}}>{p.tracks.length} tracks</div>
              <button onClick={()=>del(p.id)} style={{position:"absolute",top:8,right:8,background:"rgba(0,0,0,0.65)",border:"none",color:"#888",borderRadius:6,cursor:"pointer",padding:"3px 7px",fontSize:11,transition:"all 0.2s"}}
                onMouseEnter={e=>{e.currentTarget.style.background="rgba(239,68,68,0.75)";e.currentTarget.style.color="#fff";}} onMouseLeave={e=>{e.currentTarget.style.background="rgba(0,0,0,0.65)";e.currentTarget.style.color="#888";}}
              >✕</button>
            </div>
          ))}
        </div>
      ):(
        <div style={{background:C.card,borderRadius:14,border:`1px solid ${C.border}`,overflow:"hidden"}}>
          {playlists.map((p,i)=>(
            <div key={p.id} style={{display:"flex",alignItems:"center",gap:14,padding:"13px 18px",borderBottom:i<playlists.length-1?`1px solid ${C.border}22`:"none",cursor:"pointer",transition:"background 0.15s"}}
              onMouseEnter={e=>e.currentTarget.style.background=C.cardHov} onMouseLeave={e=>e.currentTarget.style.background="transparent"}
            >
              <Tile color={p.color} size={48} radius={10} emoji="🎶"/>
              <div style={{flex:1}} onClick={()=>onOpen(p)}>
                {renameId===p.id?(<input value={renameVal} onChange={e=>setRenameVal(e.target.value)} onBlur={()=>commit(p.id)} onKeyDown={e=>{if(e.key==="Enter")commit(p.id);}} autoFocus onClick={e=>e.stopPropagation()} style={{background:"#111",border:`1px solid ${C.accent}`,borderRadius:7,color:"#fff",padding:"5px 9px",fontSize:13,fontFamily:"'Plus Jakarta Sans',sans-serif"}}/>):(<div style={{fontWeight:700,color:"#eee",fontSize:13}} onDoubleClick={()=>{setRenameId(p.id);setRenameVal(p.name);}}>{p.name}</div>)}
                <div style={{fontSize:11,color:C.txt2,marginTop:2}}>{p.tracks.length} tracks</div>
              </div>
              <button onClick={()=>del(p.id)} style={{background:"transparent",border:"none",color:C.txt3,cursor:"pointer",fontSize:15,padding:6,transition:"color 0.2s"}}
                onMouseEnter={e=>e.currentTarget.style.color="#ef4444"} onMouseLeave={e=>e.currentTarget.style.color=C.txt3}
              >🗑</button>
            </div>
          ))}
        </div>
      )}
      {modal&&(
        <div style={{position:"fixed",inset:0,background:"rgba(0,0,0,0.82)",zIndex:500,display:"flex",alignItems:"center",justifyContent:"center",backdropFilter:"blur(10px)"}} onClick={()=>setModal(false)}>
          <div onClick={e=>e.stopPropagation()} style={{background:"#1a1a28",border:`1px solid ${C.border2}`,borderRadius:20,padding:36,width:350,boxShadow:"0 24px 64px rgba(0,0,0,0.8)",animation:"fadeUp 0.25s ease"}}>
            <div style={{fontSize:19,fontWeight:800,color:"#fff",marginBottom:5}}>New Playlist</div>
            <div style={{fontSize:13,color:C.txt2,marginBottom:22}}>Give your playlist a name.</div>
            <input value={newName} onChange={e=>setNewName(e.target.value)} onKeyDown={e=>{if(e.key==="Enter")create();}} placeholder="Playlist name…" autoFocus style={{width:"100%",background:C.bg,border:`1px solid ${C.border2}`,borderRadius:10,padding:"11px 14px",color:"#eee",fontSize:14,marginBottom:18,fontFamily:"'Plus Jakarta Sans',sans-serif"}}/>
            <div style={{display:"flex",gap:10,justifyContent:"flex-end"}}>
              <Pill onClick={()=>setModal(false)}>Cancel</Pill>
              <Pill onClick={create} variant="primary" style={{boxShadow:`0 4px 14px ${C.accent}44`}}>Create</Pill>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function PLDetail({playlist,tracks,playT,cur,playing,toggleLike,openCtx,onBack}){
  const pts=tracks.filter(t=>playlist.tracks.includes(t.id));
  return(
    <div style={{padding:"28px 32px",animation:"fadeUp 0.3s ease"}}>
      <button onClick={onBack} style={{background:"transparent",border:"none",color:C.txt2,cursor:"pointer",fontSize:12,marginBottom:22,padding:0,fontFamily:"'Plus Jakarta Sans',sans-serif",display:"flex",alignItems:"center",gap:5,transition:"color 0.2s"}}
        onMouseEnter={e=>e.currentTarget.style.color=C.accent2} onMouseLeave={e=>e.currentTarget.style.color=C.txt2}
      >← Back to Playlists</button>
      <div style={{display:"flex",gap:28,alignItems:"flex-end",marginBottom:36,background:`linear-gradient(135deg,${playlist.color}18,transparent 60%)`,padding:"24px",borderRadius:18,border:`1px solid ${playlist.color}22`}}>
        <Tile color={playlist.color} size={168} radius={16} emoji="🎶" style={{fontSize:60,flexShrink:0}}/>
        <div>
          <div style={{fontSize:11,color:C.txt2,textTransform:"uppercase",letterSpacing:"1.5px",marginBottom:8,fontWeight:700}}>Playlist</div>
          <div style={{fontSize:34,fontWeight:900,color:"#fff",letterSpacing:"-1px",lineHeight:1.1,marginBottom:10}}>{playlist.name}</div>
          <div style={{fontSize:13,color:C.txt2}}>{pts.length} tracks · {fmt(pts.reduce((a,t)=>a+t.dur,0))} total</div>
          <div style={{display:"flex",gap:10,marginTop:18}}>
            <button onClick={()=>pts[0]&&playT(pts[0])} style={{padding:"10px 28px",borderRadius:22,border:"none",background:C.grad,color:"#fff",fontWeight:700,cursor:"pointer",fontSize:14,fontFamily:"'Plus Jakarta Sans',sans-serif",boxShadow:`0 6px 20px ${C.accent}50`,transition:"transform 0.2s"}}
              onMouseEnter={e=>e.currentTarget.style.transform="translateY(-2px)"} onMouseLeave={e=>e.currentTarget.style.transform="translateY(0)"}
            >▶  Play All</button>
            <Pill>✎ Edit</Pill>
          </div>
        </div>
      </div>
      <TTable tracks={pts} cur={cur} playing={playing} playT={playT} toggleLike={toggleLike} openCtx={openCtx}/>
    </div>
  );
}

function UpPage({uploads,setUploads,dragging,setDragging,notify}){
  const fileInput=useRef();
  const simulate=names=>{
    const files=names.map(name=>({id:Date.now()+Math.random(),name,progress:0,status:"uploading"}));
    setUploads(f=>[...files,...f]);
    files.forEach(file=>{
      let p=0;
      const iv=setInterval(()=>{p+=Math.random()*18+5;if(p>=100){clearInterval(iv);setUploads(fs=>fs.map(f=>f.id===file.id?{...f,progress:100,status:"done"}:f));notify(`"${file.name}" uploaded`);}else setUploads(fs=>fs.map(f=>f.id===file.id?{...f,progress:Math.floor(p)}:f));},170);
    });
  };
  return(
    <div style={{padding:"28px 32px",maxWidth:700,animation:"fadeUp 0.3s ease"}}>
      <div style={{fontSize:24,fontWeight:800,color:"#fff",letterSpacing:"-0.4px",marginBottom:4}}>Upload Music</div>
      <div style={{fontSize:13,color:C.txt2,marginBottom:26}}>Drag a folder or files — ID3 metadata is read automatically on upload.</div>
      <div onDragOver={e=>{e.preventDefault();setDragging(true);}} onDragLeave={()=>setDragging(false)}
        onDrop={e=>{e.preventDefault();setDragging(false);const f=Array.from(e.dataTransfer.files).map(x=>x.name);if(f.length)simulate(f);}}
        onClick={()=>fileInput.current.click()}
        style={{border:`2px dashed ${dragging?C.accent2:C.border2}`,borderRadius:18,padding:"58px 32px",textAlign:"center",cursor:"pointer",background:dragging?`${C.accent}0a`:C.card,transition:"all 0.25s",marginBottom:22,boxShadow:dragging?`0 0 0 4px ${C.accent}20`:"none"}}
      >
        <div style={{fontSize:50,marginBottom:14,filter:dragging?`drop-shadow(0 0 20px ${C.accent2})`:"none",transition:"filter 0.3s"}}>{dragging?"📂":"🎵"}</div>
        <div style={{fontSize:17,fontWeight:700,color:dragging?C.accent2:"#bbb",marginBottom:7}}>{dragging?"Drop to upload":"Drag & drop music or a folder"}</div>
        <div style={{fontSize:12,color:C.txt3,marginBottom:20}}>MP3, FLAC, AAC, WAV, OGG · Max 200 MB per file</div>
        <Pill style={{margin:"0 auto"}}>Browse Files</Pill>
        <input ref={fileInput} type="file" multiple accept="audio/*" onChange={e=>simulate(Array.from(e.target.files).map(f=>f.name))} style={{display:"none"}}/>
      </div>
      {uploads.length>0&&(
        <div style={{background:C.card,borderRadius:14,border:`1px solid ${C.border}`,overflow:"hidden"}}>
          <div style={{padding:"12px 18px",borderBottom:`1px solid ${C.border}`,fontSize:12,fontWeight:700,color:C.txt2,display:"flex",justifyContent:"space-between"}}>
            <span>Upload Queue</span>
            <button onClick={()=>setUploads([])} style={{background:"transparent",border:"none",color:C.txt3,cursor:"pointer",fontSize:11,fontFamily:"'Plus Jakarta Sans',sans-serif"}}>Clear all</button>
          </div>
          {uploads.map(f=>(
            <div key={f.id} style={{padding:"12px 18px",borderBottom:`1px solid ${C.border}18`,display:"flex",alignItems:"center",gap:12}}>
              <div style={{fontSize:18}}>{f.status==="done"?"✅":"🎵"}</div>
              <div style={{flex:1}}>
                <div style={{fontSize:12,color:"#ccc",marginBottom:6,fontWeight:600}}>{f.name}</div>
                <div style={{height:4,background:C.border2,borderRadius:2,overflow:"hidden"}}>
                  <div style={{height:"100%",width:`${f.progress}%`,background:f.status==="done"?"#14b8a6":C.grad,borderRadius:2,transition:"width 0.25s"}}/>
                </div>
              </div>
              <div style={{fontSize:11,color:C.txt3,fontFamily:"'JetBrains Mono'",flexShrink:0,minWidth:34,textAlign:"right"}}>{f.status==="done"?"Done":f.progress+"%"}</div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

function PlayerBar({cur,playing,setPlaying,prog,setProg,vol,setVol,shuffle,setShuffle,repeat,setRepeat,queue,showQ,setShowQ,toggleLike}){
  const seekRef=useRef();
  const elapsed=cur?Math.floor((prog/100)*cur.dur):0;
  const seek=e=>{const r=seekRef.current.getBoundingClientRect();setProg(Math.max(0,Math.min(100,(e.clientX-r.left)/r.width*100)));};
  return(
    <div style={{height:80,flexShrink:0,display:"flex",alignItems:"center",gap:10,padding:"0 22px",background:"rgba(11,11,15,0.97)",backdropFilter:"blur(32px)",borderTop:`1px solid ${C.border}`,zIndex:200,position:"relative"}}>
      <div style={{position:"absolute",top:0,left:0,right:0,height:1,background:cur?`linear-gradient(90deg,transparent,${cur.color}88,transparent)`:`${C.border}`}}/>
      <div style={{display:"flex",alignItems:"center",gap:12,width:240,flexShrink:0,minWidth:0}}>
        {cur?(<>
          <Tile color={cur.color} size={48} radius={9} emoji="♪"/>
          <div style={{flex:1,minWidth:0}}>
            <div style={{fontSize:13,fontWeight:700,color:"#eee",whiteSpace:"nowrap",overflow:"hidden",textOverflow:"ellipsis"}}>{cur.title}</div>
            <div style={{fontSize:11,color:C.txt2,marginTop:1}}>{cur.artist}</div>
          </div>
          <Heart liked={cur.liked} onToggle={()=>toggleLike(cur.id)} size={14}/>
        </>):(<div style={{color:C.txt3,fontSize:12}}>Nothing playing</div>)}
      </div>
      <div style={{flex:1,display:"flex",flexDirection:"column",alignItems:"center",gap:7,maxWidth:540,margin:"0 auto"}}>
        <div style={{display:"flex",alignItems:"center",gap:20}}>
          {[[shuffle?"⇄":"⇄",()=>setShuffle(!shuffle),shuffle,"Shuffle"],["⏮",()=>{},false,"Prev"]].map(([ico,fn,a,t])=>(
            <button key={t} onClick={fn} title={t} style={{background:"none",border:"none",cursor:"pointer",fontSize:15,color:a?C.accent2:C.txt3,padding:4,transition:"color 0.2s"}}
              onMouseEnter={e=>{if(!a)e.currentTarget.style.color="#aaa";}} onMouseLeave={e=>{if(!a)e.currentTarget.style.color=C.txt3;}}
            >{ico}</button>
          ))}
          <button onClick={()=>setPlaying(!playing)} disabled={!cur} style={{width:42,height:42,borderRadius:"50%",border:"none",background:cur?C.grad:"#222",color:"#fff",fontSize:15,cursor:cur?"pointer":"default",display:"flex",alignItems:"center",justifyContent:"center",boxShadow:cur?`0 6px 20px ${C.accent}55`:"none",transition:"all 0.2s",flexShrink:0}}
            onMouseEnter={e=>{if(cur)e.currentTarget.style.transform="scale(1.08)";}} onMouseLeave={e=>e.currentTarget.style.transform="scale(1)"}
          >{playing?"⏸":"▶"}</button>
          {[["⏭",()=>{},false,"Next"],[repeat==="one"?"🔂":"🔁",()=>setRepeat(r=>r==="off"?"all":r==="all"?"one":"off"),repeat!=="off","Repeat"]].map(([ico,fn,a,t])=>(
            <button key={t} onClick={fn} title={t} style={{background:"none",border:"none",cursor:"pointer",fontSize:15,color:a?C.accent2:C.txt3,padding:4,transition:"color 0.2s"}}
              onMouseEnter={e=>{if(!a)e.currentTarget.style.color="#aaa";}} onMouseLeave={e=>{if(!a)e.currentTarget.style.color=C.txt3;}}
            >{ico}</button>
          ))}
        </div>
        <div style={{display:"flex",alignItems:"center",gap:9,width:"100%"}}>
          <span style={{fontSize:10,color:C.txt3,fontFamily:"'JetBrains Mono'",minWidth:32,textAlign:"right"}}>{fmt(elapsed)}</span>
          <div ref={seekRef} onClick={seek} style={{flex:1,height:4,background:C.border2,borderRadius:2,cursor:"pointer",position:"relative",transition:"height 0.15s"}}
            onMouseEnter={e=>e.currentTarget.style.height="6px"} onMouseLeave={e=>e.currentTarget.style.height="4px"}
          >
            <div style={{height:"100%",width:`${prog}%`,background:C.grad,borderRadius:2,pointerEvents:"none"}}/>
            <div style={{position:"absolute",top:"50%",left:`${prog}%`,transform:"translate(-50%,-50%)",width:11,height:11,borderRadius:"50%",background:"#fff",pointerEvents:"none",boxShadow:`0 0 8px ${C.accent}`}}/>
          </div>
          <span style={{fontSize:10,color:C.txt3,fontFamily:"'JetBrains Mono'",minWidth:32}}>{cur?fmt(cur.dur):"0:00"}</span>
        </div>
      </div>
      <div style={{display:"flex",alignItems:"center",gap:10,width:210,justifyContent:"flex-end",flexShrink:0}}>
        <span style={{fontSize:13,color:C.txt3}}>🔉</span>
        <input type="range" min={0} max={100} value={vol} onChange={e=>setVol(+e.target.value)} style={{width:76,accentColor:C.accent2,cursor:"pointer"}}/>
        <button onClick={()=>setShowQ(!showQ)} style={{padding:"5px 11px",borderRadius:8,border:`1px solid ${showQ?C.accent+"44":C.border}`,background:showQ?`${C.accent}18`:"transparent",color:showQ?C.accent2:C.txt3,cursor:"pointer",fontSize:12,fontFamily:"'Plus Jakarta Sans',sans-serif",display:"flex",alignItems:"center",gap:5,transition:"all 0.2s"}}>
          ≡ Queue{queue.length>0&&<span style={{background:C.accent,color:"#fff",borderRadius:"50%",width:16,height:16,fontSize:10,display:"flex",alignItems:"center",justifyContent:"center",fontWeight:700}}>{queue.length}</span>}
        </button>
      </div>
    </div>
  );
}

function QPanel({queue,setQueue,cur,playT,onClose}){
  return(
    <div style={{position:"fixed",right:0,bottom:80,width:300,maxHeight:"calc(100vh-128px)",background:"#12121c",borderLeft:`1px solid ${C.border}`,borderTop:`1px solid ${C.border}`,display:"flex",flexDirection:"column",borderRadius:"14px 0 0 0",boxShadow:"-10px 0 36px rgba(0,0,0,0.5)",zIndex:150,animation:"fadeUp 0.25s ease"}}>
      <div style={{padding:"14px 18px",borderBottom:`1px solid ${C.border}`,display:"flex",alignItems:"center",justifyContent:"space-between"}}>
        <div style={{fontSize:13,fontWeight:700,color:"#eee"}}>Queue <span style={{color:C.txt3,fontWeight:400}}>({queue.length})</span></div>
        <div style={{display:"flex",gap:10}}>
          {queue.length>0&&<button onClick={()=>setQueue([])} style={{background:"transparent",border:"none",color:C.txt3,cursor:"pointer",fontSize:11,fontFamily:"'Plus Jakarta Sans',sans-serif"}}>Clear</button>}
          <button onClick={onClose} style={{background:"transparent",border:"none",color:C.txt3,cursor:"pointer",fontSize:17,lineHeight:1}}>✕</button>
        </div>
      </div>
      <div style={{overflowY:"auto",flex:1}}>
        {cur&&(<div style={{padding:"11px 15px",borderBottom:`1px solid ${C.border}`}}>
          <div style={{fontSize:10,color:C.txt3,textTransform:"uppercase",letterSpacing:"0.5px",marginBottom:7,fontWeight:700}}>Now Playing</div>
          <div style={{display:"flex",alignItems:"center",gap:9}}>
            <Tile color={cur.color} size={34} radius={7} emoji="♪"/>
            <div><div style={{fontSize:12,fontWeight:700,color:C.accent2}}>{cur.title}</div><div style={{fontSize:10,color:C.txt2}}>{cur.artist}</div></div>
          </div>
        </div>)}
        {queue.length===0?(<div style={{padding:32,textAlign:"center",color:C.txt3,fontSize:12,lineHeight:1.8}}>Queue is empty.<br/>Right-click any track to add.</div>):queue.map((t,i)=>(
          <div key={`${t.id}-${i}`} onDoubleClick={()=>playT(t)} style={{display:"flex",alignItems:"center",gap:9,padding:"9px 15px",borderBottom:`1px solid ${C.border}15`,cursor:"pointer",transition:"background 0.15s"}}
            onMouseEnter={e=>e.currentTarget.style.background=C.cardHov} onMouseLeave={e=>e.currentTarget.style.background="transparent"}
          >
            <span style={{fontSize:10,color:C.txt3,fontFamily:"'JetBrains Mono'",width:16,flexShrink:0,textAlign:"right"}}>{i+1}</span>
            <Tile color={t.color} size={32} radius={6} emoji="♪"/>
            <div style={{flex:1,minWidth:0}}>
              <div style={{fontSize:12,fontWeight:600,color:"#ccc",whiteSpace:"nowrap",overflow:"hidden",textOverflow:"ellipsis"}}>{t.title}</div>
              <div style={{fontSize:10,color:C.txt2}}>{t.artist}</div>
            </div>
            <button onClick={e=>{e.stopPropagation();setQueue(q=>q.filter((_,j)=>j!==i));}} style={{background:"transparent",border:"none",color:C.txt3,cursor:"pointer",fontSize:13,flexShrink:0,transition:"color 0.2s"}}
              onMouseEnter={e=>e.currentTarget.style.color="#ef4444"} onMouseLeave={e=>e.currentTarget.style.color=C.txt3}
            >✕</button>
          </div>
        ))}
      </div>
    </div>
  );
}
