// Nachbildung der Google-Dienste: führt Murder.gs unverändert aus (nur zum Testen). Admin-Passwort hier: lehrer2026
const fs=require('fs'), vm=require('vm'), http=require('http'), crypto=require('crypto');
const CODE_GS=`var PROJECTS=PROJECTS||{};
function hashPw(pw,salt){ var h=salt+'|'+pw; for(var i=0;i<200;i++){ var b=Utilities.computeDigest(Utilities.DigestAlgorithm.SHA_256,h+'|'+salt,Utilities.Charset.UTF_8); h=b.map(function(x){return ('0'+(x&255).toString(16)).slice(-2);}).join(''); } return h; }
function doPost(e){ var r; try{ r=JSON.parse(e); var h=PROJECTS[r.project]; r=h?h(r):{ok:false,err:'projekt'}; }catch(x){ r={ok:false,err:'server',msg:String(x)}; } return JSON.stringify(r); }`;
function makeEnv(){
  const sheets={}, cache=new Map(), props={};
  const mk=n=>{ const d=[]; const pr=v=>{ if(typeof v==='string'&&v.length>50000) throw new Error('Zelle zu lang'); return v; };
    return sheets[n]={_data:d, getLastRow:()=>d.length, getMaxRows:()=>1000, setFrozenRows(){}, appendRow:r=>{d.push(r.map(pr));}, deleteRow:r=>{d.splice(r-1,1);},
      getRange:(r,c,h=1,w=1)=>({ setNumberFormat(){}, getValue:()=>(d[r-1]||[])[c-1]??'', setValue:v=>{ while((d[r-1]||(d[r-1]=[])).length<c) d[r-1].push(''); d[r-1][c-1]=pr(v); },
        getValues:()=>Array.from({length:h},(_,i)=>Array.from({length:w},(_,j)=>(d[r-1+i]||[])[c-1+j]??'')), setValues:v=>v.forEach((z,i)=>z.forEach((x,j)=>{ (d[r-1+i]||(d[r-1+i]=[]))[c-1+j]=pr(x); })) }) }; };
  const env={console, SpreadsheetApp:{flush(){}, getActiveSpreadsheet:()=>({getSheetByName:n=>sheets[n]||null, insertSheet:mk})},
    Utilities:{getUuid:()=>crypto.randomUUID(), DigestAlgorithm:{SHA_256:1}, Charset:{UTF_8:1}, computeDigest:(a,s)=>Array.from(crypto.createHash('sha256').update(s,'utf8').digest()).map(b=>b>127?b-256:b)},
    CacheService:{getScriptCache:()=>({get:k=>cache.has(k)?cache.get(k):null, put:(k,v)=>{cache.set(k,String(v));}, remove:k=>{cache.delete(k);}})},
    PropertiesService:{getScriptProperties:()=>({getProperty:k=>props[k]||null})}, LockService:{getScriptLock:()=>({waitLock(){},releaseLock(){}})}, _sheets:sheets, _cache:cache};
  vm.createContext(env); vm.runInContext(CODE_GS,env); vm.runInContext(fs.readFileSync(__dirname+'/Murder.gs','utf8'),env);
  props.ADMIN_SALT='x'; props.ADMIN_HASH=env.hashPw('lehrer2026','x');
  env.call=q=>JSON.parse(env.doPost(JSON.stringify(Object.assign({project:'murder'},q))));
  return env;
}
module.exports={makeEnv};
if(require.main===module){
  const env=makeEnv(); let aus=false;
  http.createServer((req,res)=>{ res.setHeader('Access-Control-Allow-Origin','*'); let b=''; req.on('data',d=>b+=d); req.on('end',()=>{
    if(req.url==='/aus'){ aus=true; return res.end('aus'); } if(req.url==='/an'){ aus=false; return res.end('an'); }
    if(aus) return req.socket.destroy(); res.setHeader('Content-Type','application/json'); res.end(env.doPost(b)); }); }).listen(+(process.env.PORT||8787));
}
