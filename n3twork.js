// Optional N3twork client. No server requests before explicit pairing.
window.createN3twork = function(adapter) {
  const key='tabl3:n3twork';
  const get=id=>document.getElementById(id);
  const dialog=get('network');
  let session, access=null, controls=null, busy=false, conflicts=0;
  // The dot on the menu button: nothing when synced, a ring when waiting, filled for a conflict.
  const mark=state=>{const b=get('menub');if(b?.dataset){if(state)b.dataset.sync=state;else delete b.dataset.sync}};
  dialog.addEventListener?.('close',()=>{conflicts=0});
  try{session=JSON.parse(localStorage.getItem(key))}catch{}
  const web=location.protocol==='https:'&&location.pathname.startsWith('/tabl3/')&&!location.hostname.endsWith('.github.io')&&!window.tabl3Host;
  const deviceKey='n3twork:device';
  function linked(){
    try{
      const data=JSON.parse(localStorage.getItem(deviceKey));
      if(data?.id&&data.tabl3)return {url:location.origin,device:data.id};
    }catch{}
    return null;
  }
  if(web){
    session=linked()||session;
    addEventListener('storage',e=>{
      if(e.key!==deviceKey&&e.key!==key&&e.key!==null)return;
      session=linked()||null;
      report(session?'Connected to N3twork':'Sync off');if(session)void sync();
    });
  }
  const host=window.tabl3Host&&window.chrome?.webview;
  const localUrl='n3twork://this-pc';
  const replies=new Map();
  let nextId=0;
  if(host){
    host.addEventListener('message',({data})=>replies.get(data?.boardReply)?.(data));
    let checking=false;
    const discover=async()=>{
      if(session||checking||localStorage.getItem('tabl3:manualDisconnect')||!adapter.ready()||dialog.open)return;
      checking=true;
      try{
        const res=await hostRequest('/agent/status',{});
        if(!res.ok||!(await res.json()).tabl3||session||dialog.open||!adapter.ready())return;
        const client={url:localUrl,token:crypto.randomUUID()};
        localStorage.setItem(key,JSON.stringify(client));
        session=client;report('Connected to N3twork');await sync();
      }catch{}finally{checking=false}
    };
    setInterval(discover,4500);
    const connect=document.createElement('button');
    connect.id='localConnect';
    connect.textContent='Use N3twork on this PC';
    get('netSetup').prepend(connect);
    connect.onclick=async()=>{
      if(!adapter.ready())return report('Finish editing and use app storage first.');
      if(!confirm('Sync all boards in Tabl3 with the N3twork library on this PC? Paired devices can access them.'))return;
      connect.disabled=true;
      try{
        const client={url:localUrl,token:crypto.randomUUID()};
        await request(client,'/boards');
        localStorage.setItem(key,JSON.stringify(client));
        session=client;report('Connecting…');await sync();
      }catch(e){report('Open N3twork on this PC and try again.')}
      finally{connect.disabled=false}
    };
  }
  function hostRequest(route,options){
    if(!host)throw new TypeError('Local host unavailable');
    return new Promise((resolve,reject)=>{
      const id=++nextId;
      const timer=setTimeout(()=>{replies.delete(id);reject(new TypeError('Host unavailable'))},15000);
      replies.set(id,({status,body})=>{
        clearTimeout(timer);replies.delete(id);
        if(!status)reject(new TypeError('Host unavailable'));
        else resolve(new Response(body,{status}));
      });
      host.postMessage({id,route,body:options.body,revision:options.headers?.['If-Match']});
    });
  }
  const files=document.createElement('button');
  files.textContent='Open';files.hidden=true;
  if(web)files.setAttribute('aria-label','Open N3twork');
  files.onclick=()=>window.open('/n3twork/','_blank','noopener');
  if(web)get('netNow').after(files);
  function report(text){
    if(controls){
      controls.hidden=access?.role!=='admin';
      if(controls.hidden){controls.open=false;controls.querySelector('div').replaceChildren();controls.querySelector('p').textContent=''}
    }
    files.hidden=!web;
    get('netStatus').textContent=[access?.role&&access.role[0].toUpperCase()+access.role.slice(1),text].filter(Boolean).join(' · ');
    get('netOpen').textContent=session?'N3twork · '+text:'Connect N3twork';
    get('netSetup').hidden=web||!!session;
    get('netStop').hidden=web||!session;
    adapter.status?.({paired:!!session,url:session?.url,text,access});
    get('netNow').hidden=!session;
    get('netHost').textContent=session?.url===localUrl?'This PC · N3twork library':session?.url||'';
  }
  async function request(client,path,options={}){
    const headers=client.device?{'X-N3-Device':client.device}:client.token?{Authorization:'Bearer '+client.token}:{};
    const response=client.url===localUrl?await hostRequest(path,options):await fetch(client.url+path,{...options,headers:{...headers,...options.headers},
      mode:'cors',credentials:client.device?'same-origin':'omit',referrerPolicy:'no-referrer',redirect:'error',cache:'no-store',
      signal:AbortSignal.timeout(15000)});
    if(response.status===401){
      if(session===client)access=null;
      throw Error('Access denied. Pair again.');
    }
    if(response.status===403)throw Error('Permission denied. Check your device role.');
    if(response.status===423)throw Error('Board access paused.');
    if(response.status===404)throw Error('Revision unavailable.');
    if(response.status===409)throw Error('Board changed. Refresh before retrying.');
    if(!response.ok)throw Error('Sync paused · '+response.status);
    return response;
  }
  // Boards edited here that the computer does not have yet. A viewer never sends any.
  async function waiting(client){
    if(access?.role==='viewer')return 0;
    const d=adapter.load();let count=0;
    for(const id of Object.keys(d.boards)){
      const board=snapshot(d,id),base=d.network?.[id];
      if(!board||base?.hidden||d.seeds?.[id]&&!base)continue;
      if(base?.url!==client.url||base.hash!==await fingerprint(board))count++;
    }
    return count;
  }
  const boards=n=>n+(n===1?' board':' boards');
  async function showError(e){
    if(!(e instanceof TypeError||e.name==='TimeoutError')){
      mark('waiting');
      if(e.message==='Permission denied. Check your device role.')access=null;
      return report(e.message);
    }
    let count=0;try{if(session)count=await waiting(session)}catch{}
    mark(count?'waiting':'');
    report('Offline · '+(count?boards(count)+' saved here, waiting':'nothing waiting'));
  }
  get('netOpen').onclick=()=>{adapter.hideMenu();dialog.showModal()};
  get('netStop').onclick=()=>{
    if(session?.url===localUrl)localStorage.setItem('tabl3:manualDisconnect','yes');
    access=null;session=null;localStorage.removeItem(key);mark('');
    report('Disconnected. Local copies remain. Revoke this device on the laptop.');
  };
  get('netPair').onclick=async()=>{
    const [url,code]=get('netCode').value.trim().split('#');
    if(!/^https:\/\/[a-z0-9.-]+(:\d+)?$/i.test(url)||!/^[\w-]{43}$/.test(code)){
      report('Paste a full invitation from your laptop.');return;
    }
    if(!adapter.ready()){report('Finish editing and use browser storage to pair.');return}
    if(!confirm('Pair with '+url+'? Editor and admin access sync ALL browser boards. Viewer access allows downloads only.'))return;
    get('netPair').disabled=true;
    try{
      const response=await request({url},'/pair',{method:'POST',headers:{
        'X-Invitation':code,'X-Device':get('netName').value.replace(/[^ -~]/g,'').trim()||'Tabl3'}});
      const {token}=await response.json();
      const client={url,token};
      localStorage.setItem(key,JSON.stringify(client));
      session=client;
      get('netCode').value='';
      report('Connecting…');
      await sync();
    }catch(e){showError(e)}
    finally{get('netPair').disabled=false}
  };
  const idOK=id=>typeof id==='string' && /^[a-zA-Z0-9_-]{1,60}$/.test(id) && !(id in Object.prototype);
  function checked(board){
    if(!board||board.format!=='tabl3'||board.version!==1||typeof board.name!=='string'||!Array.isArray(board.items))return false;
    return board.items.every(i=>i&&idOK(i.id)&&
      ['link','frame','sticky','text','rect','ellipse','doc','image','swatch','pen'].includes(i.type)&&
      (i.color==null||/^(ink|#[0-9a-f]{6})$/i.test(i.color))&&
      (i.text==null||typeof i.text==='string')&&
      (i.type==='link' ? idOK(i.from)&&idOK(i.to) : [i.x,i.y,i.w,i.h].every(Number.isFinite))&&
      (i.type!=='pen'||Array.isArray(i.pts)&&i.pts.every(pt=>Array.isArray(pt)&&pt.every(Number.isFinite)))&&
      (!i.portal||idOK(i.portal))&&
      (!i.file||/^assets\/[\w.-]+$/.test(i.file))&&
      (!i.src||/^data:image\/(png|jpeg|webp|gif);base64,/i.test(i.src)));
  }
  function snapshot(d,id){
    const meta=d.boards[id];
    if(!meta)return null;
    return {format:'tabl3',version:1,name:meta.name,created:meta.created,updated:meta.updated,
      items:Object.values(d.objs[id]||{})};
  }
  async function fingerprint(b){
    const bytes=new TextEncoder().encode(JSON.stringify([b.name,b.items]));
    const digest=await crypto.subtle.digest('SHA-256',bytes);
    return Array.from(new Uint8Array(digest),n=>n.toString(16).padStart(2,'0')).join('');
  }
  // Two people changed one board. Merge card by card against the version both started from.
  const content=['type','text','src','file','pts','from','to','title','url','portal','name'];
  const same=(a,b)=>JSON.stringify(a)===JSON.stringify(b);
  function mergeItem(base,mine,theirs){
    const out={...theirs};let clash=false;
    for(const k of new Set([...Object.keys(mine),...Object.keys(theirs),...Object.keys(base)])){
      if(same(mine[k],theirs[k])||same(mine[k],base[k]))continue;
      if(same(theirs[k],base[k])){if(mine[k]===undefined)delete out[k];else out[k]=mine[k]}
      // Both moved or recoloured it: theirs stands. Both rewrote it: keep both cards.
      else if(content.includes(k))clash=true;
    }
    return {out,clash};
  }
  function merge(base,mine,theirs){
    const map=b=>new Map(b.items.map(i=>[i.id,i])),was=map(base),ours=map(mine),them=map(theirs);
    const items=[];let kept=0;
    for(const id of new Set([...them.keys(),...ours.keys()])){
      const b=was.get(id),m=ours.get(id),t=them.get(id);
      if(same(m,t)){items.push(t);continue}
      // Gone on one side: it stays gone only if the other side left it alone.
      if(!m){if(!same(t,b))items.push(t);continue}
      if(!t){if(!same(m,b))items.push(m);continue}
      if(same(m,b)){items.push(t);continue}
      if(same(t,b)){items.push(m);continue}
      const {out,clash}=mergeItem(b||{},m,t);
      if(!clash){items.push(out);continue}
      kept++;
      items.push(t);
      items.push(m.type==='link'?m:{...m,id:'both-'+crypto.randomUUID().slice(0,18),x:m.x+28,y:m.y+28});
    }
    const ids=new Set(items.map(i=>i.id));
    return {kept,board:{...theirs,name:mine.name===base.name?theirs.name:mine.name,updated:Date.now(),
      items:items.filter(i=>i.type!=='link'||ids.has(i.from)&&ids.has(i.to))}};
  }
  function active(client){
    return client===session&&adapter.ready()&&(client.device?linked()?.device===client.device:JSON.parse(localStorage.getItem(key))?.token===client.token);
  }
  async function reconcile(client,id,remote){
    if(!idOK(id))throw Error('Unsupported board ID');
    const before=adapter.load(),local=snapshot(before,id);
    const base=before.network?.[id];
    const known=base?.url===client.url?base:null;
    if(!local&&known?.hidden)return;
    const hash=local&&await fingerprint(local);
    if(!active(client))return;
    if(remote&&known?.rev===remote.rev&&known.hash===hash)return;
    if(remote&&remote.rev!==known?.rev){
      const res=await request(client,'/boards/'+id+'/'+remote.rev);
      const incoming=await res.json();
      if(!checked(incoming))throw Error('Check board format · '+id);
      const nextHash=await fingerprint(incoming);
      if(!active(client))return;
      const d=adapter.load();
      if(JSON.stringify(snapshot(d,id))!==JSON.stringify(local))return;
      let copy,merged;
      const edited=local&&hash!==nextHash&&known?.hash!==hash&&before.seeds?.[id]!==hash;
      if(edited&&known){
        let base;
        try{base=await (await request(client,'/boards/'+id+'/'+known.rev)).json()}catch{}
        if(!active(client))return;
        if(base&&checked(base)&&await fingerprint(base)===known.hash){
          merged=merge(base,local,incoming);
          if(!active(client)||JSON.stringify(snapshot(adapter.load(),id))!==JSON.stringify(local))return;
        }
      }
      if(edited&&!merged){
        copy='copy-'+crypto.randomUUID();
        d.boards[copy]={...d.boards[id],name:local.name+' (conflict copy)',updated:Date.now()};
        d.objs[copy]=d.objs[id];
      }
      const result=merged?.board||incoming;
      d.boards[id]={name:result.name,created:result.created,updated:result.updated};
      d.objs[id]=Object.fromEntries(result.items.map(item=>[item.id,item]));
      (d.network??={})[id]={url:client.url,rev:remote.rev,hash:nextHash};
      if(copy)conflicts++;
      adapter.save(d,hash!==nextHash?id:null,copy,merged?.kept);
      return;
    }
    if(!local)return;
    if(!checked(local))throw Error('Check board format · '+id);
    const res=await request(client,'/boards/'+id,{method:'PUT',body:JSON.stringify(local),
      headers:{'Content-Type':'application/json','If-Match':'"'+(remote?.rev||0)+'"'}});
    const {rev}=await res.json();
    if(!active(client))return;
    const d=adapter.load();
    if(!d.boards[id])return;
    (d.network??={})[id]={url:client.url,rev,hash};
    adapter.save(d);
  }
  async function sync(){
    const client=session;
    if(!client||busy||document.hidden&&client.url!==localUrl)return;
    if(!adapter.ready()){report('Paused · finish editing or switch to browser storage');return}
    busy=true;
    try{
      // This computer's own window edits its library directly; there is no device role to ask for.
      if(client.url===localUrl)access={role:'editor',paused:false};
      else{
      const response=await fetch(client.url+'/me',{
        headers:client.device?{'X-N3-Device':client.device}:{Authorization:'Bearer '+client.token},
        credentials:client.device?'same-origin':'omit',cache:'no-store',
        redirect:'error',referrerPolicy:'no-referrer',signal:AbortSignal.timeout(15000)
      });
      if(!active(client))return;
      // Previous servers expose an editor-only board API and return 404 for /me.
      if(response.status===404)access={role:'editor',legacy:true,paused:false};
      else{
        if(!response.ok){access=null;throw Error('Check device access or pair again.')}
        const current=await response.json();
        if(!active(client))return;
        if(!['viewer','editor','admin'].includes(current.role)){access=null;throw Error('Unknown device role.')}
        access=current;
      }
      }
      if(access.paused){mark('waiting');report('Board access paused.');return}
      const heads=await (await request(client,'/boards')).json();
      if(!active(client))return;
      adapter.heads?.(heads);
      if(access.role==='viewer'){
        mark('');
        report('Last check '+new Date().toLocaleTimeString()+' · Download only. Edits stay local.');
        return;
      }
      const remote=new Map(heads.map(b=>[b.id,b]));
      const ids=new Set([...Object.keys(adapter.load().boards),...remote.keys()]);
      let error;
      const unsent=await waiting(client);
      if(unsent){mark('waiting');report('Sending '+boards(unsent)+'…')}
      for(const id of ids){
        if(!active(client))return;
        try{await reconcile(client,id,remote.get(id))}
        catch(e){
          if(e.message.startsWith('Check board format'))error=e;
          else throw e;
        }
      }
      if(error)throw error;
      if(active(client)){
        mark(conflicts?'conflict':'');
        report(conflicts?'Conflict · both versions kept, check your boards':'Synced · '+new Date().toLocaleTimeString());
      }
    }catch(e){if(client===session)showError(e)}
    finally{busy=false}
  }
  // Who else is on the open board. Their changes are fetched as soon as they land.
  const tab=crypto.randomUUID();let looking=false,quiet=0,company=false;
  async function look(){
    const client=session,id=adapter.board?.();
    if(!client||!id||looking||!idOK(id)||document.hidden||quiet>Date.now()||!access||access.paused){if(!client||!id)adapter.peers?.([]);return}
    looking=true;
    try{
      const at=adapter.cursor?.()||{};
      const answer=await (await request(client,'/presence/'+id,{method:'PUT',headers:{'Content-Type':'application/json'},body:JSON.stringify({tab,x:at.x,y:at.y})})).json();
      if(!active(client)||adapter.board?.()!==id){adapter.peers?.([]);return}
      const others=Array.isArray(answer.peers)?answer.peers:[];
      company=others.length>0;adapter.peers?.(others);
      const known=adapter.load().network?.[id];
      if(access.role!=='viewer'&&!busy&&adapter.ready()&&known?.url===client.url){
        const local=snapshot(adapter.load(),id);
        if(local&&(answer.rev>known.rev||company&&known.hash!==await fingerprint(local))){
          busy=true;
          try{await reconcile(client,id,{id,rev:answer.rev})}finally{busy=false}
        }
      }
    }catch{
      // An older computer has no presence: ask again in a minute, and let ordinary sync carry on.
      quiet=Date.now()+60000;adapter.peers?.([]);
    }finally{looking=false}
  }
  setInterval(look,700);
  get('netNow').onclick=sync;
  report(session?'Waiting to sync':web?'Pair this browser or enable board sync in N3twork.':'');
  setInterval(sync,4000);
  addEventListener('online',sync);
  document.addEventListener('visibilitychange',sync);
  // Limit dashboard operations to the authenticated board API.
  async function revision(id,rev){
    const client=session;
    if(!client||!idOK(id)||!Number.isSafeInteger(rev)||rev<1)throw Error('Choose a board revision.');
    const response=await request(client,'/boards/'+id+'/'+rev);
    if(!active(client))throw Error('Connection changed. Try again.');
    return response.blob();
  }
  async function upload(id,board,base){
    const client=session;
    if(!client||!access||access.role==='viewer'||access.paused)throw Error('Board upload unavailable.');
    if(!client||!idOK(id)||!checked(board)||!Number.isSafeInteger(base)||base<0)
      throw Error('Invalid board or revision.');
    return request(client,'/boards/'+id,{method:'PUT',body:JSON.stringify(board),
      headers:{'Content-Type':'application/json','If-Match':'"'+base+'"'}});
  }
  async function manage(path,method='GET',role){
    if(!session||access?.role!=='admin')throw Error('Admin access required.');
    const current=session;
    const response=await request(current,path,{method,headers:role?{'X-Role':role}:{}});
    if(current!==session)throw Error('Connection changed.');
    return response.json();
  }
  // The host-served Tabl3 editor can administer devices without GitHub Pages.
  if(!adapter.status){
    const panel=document.createElement('details');
    panel.hidden=true;
    panel.innerHTML='<summary>Device administration</summary><button type="button">Refresh devices</button><div></div><p role="status"></p>';
    dialog.append(panel);
    const list=panel.querySelector('div'),message=panel.querySelector('p');
    function button(label,action){
      const b=document.createElement('button');
      b.type='button';b.textContent=label;
      b.onclick=async()=>{
        b.disabled=true;
        try{await action();await refreshDevices()}catch(error){message.textContent=error.message}
        finally{b.disabled=false}
      };
      return b;
    }
    async function refreshDevices(){
      const data=await manage('/devices');
      if(access?.role!=='admin')return;
      list.replaceChildren();
      for(const device of data.devices){
        const row=document.createElement('div'),name=document.createElement('p');
        name.textContent=device.label+' · '+device.role;
        row.append(name);
        if(device.role!=='admin'){
          const role=device.role==='viewer'?'editor':'viewer';
          row.append(button('Make '+role,async()=>{
            if(confirm('Change '+device.label+' to '+role+'?'))await manage('/devices/'+device.id,'PUT',role);
          }),button('Revoke',async()=>{
            if(confirm('Revoke '+device.label+'? Saved copies remain.'))await manage('/devices/'+device.id,'DELETE');
          }));
        }
        list.append(row);
      }
      for(const role of ['viewer','editor'])list.append(button('Invite '+role,async()=>{
        if(!confirm('Replace any active invitation with one for a '+role+'?'))return;
        const grant=await manage('/invite','POST',role);
        const input=document.createElement('input');
        input.readOnly=true;input.value=grant.invitation;input.onclick=()=>input.select();
        message.textContent='Share privately. Valid once for five minutes.';
        message.append(input);
        setTimeout(()=>{if(input.isConnected)message.textContent=''},300000);
      }));
      if(data.inviting)list.append(button('Cancel invitation',async()=>{await manage('/invite','DELETE');message.textContent=''}));
      else message.textContent='';
      list.append(button(data.paused?'Resume boards':'Pause boards',async()=>{
        if(data.paused||confirm('Pause board access and cancel pending invitations?')){
          await manage(data.paused?'/resume':'/pause','POST');
          await sync();
        }
      }));
    }
    panel.querySelector('button').onclick=()=>refreshDevices().catch(error=>message.textContent=error.message);
    panel.ontoggle=()=>{if(panel.open)panel.querySelector('button').click()};
    dialog.addEventListener('close',()=>{message.textContent='';panel.open=false});
    controls=panel;
  }
  return {
    sync,look,fingerprint,paired:()=>!!session,revision,upload,checked,snapshot,idOK,
    access:()=>access,
    listDevices:()=>manage('/devices'),
    invite:role=>manage('/invite','POST',role),
    cancelInvite:()=>manage('/invite','DELETE'),
    changeDevice:(id,role)=>manage('/devices/'+encodeURIComponent(id),role?'PUT':'DELETE',role),
    pause:paused=>manage(paused?'/pause':'/resume','POST'),
  };
};
