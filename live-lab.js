/* Live frontend lab. The preview uses a unique-origin sandboxed iframe. */
(function(){
"use strict";
const labs=window.PRACTICE_LABS||[];
const el=(tag,txt,cls)=>{const x=document.createElement(tag);if(txt!==undefined)x.textContent=txt;if(cls)x.className=cls;return x};
function add(parent,tag,txt,cls){const x=el(tag,txt,cls);parent.append(x);return x}
function btn(parent,txt,fn,cls){const b=add(parent,'button',txt,cls);b.type='button';b.onclick=fn;return b}
const baseCSS="*{box-sizing:border-box}body{margin:0;padding:16px;font:15px/1.6 system-ui,sans-serif;color:#172331;background:#fff}input,select,button,textarea{font:inherit;padding:8px;border:1px solid #aebac7;border-radius:7px;max-width:100%;margin:4px 3px}input:not([type=checkbox]):not([type=radio]):not([type=file]){width: min(200px,95%)}button{background:#eaf1f8;color:#162d45;cursor:pointer}button:disabled{opacity:.5;cursor:default}label{display:inline-block;margin:5px 0}table{border-collapse:collapse;width:100%}th,td{border:1px solid #d5dde6;padding:8px;text-align:left}th{background:#eef3f8}p,ul{margin:12px 0}li{margin:6px 0}dialog{border:1px solid #aebac7;border-radius:12px;max-width:90%}dialog::backdrop{background:#0006}.invalid{border:2px solid #dc2626}fieldset{border:1px solid #aebac7;border-radius:8px}";
const jqueryTag='<script src="https://code.jquery.com/jquery-3.7.1.min.js" integrity="sha256-/JqT3SQfawRcv/BIHPThkBvs0OEvtFFmqPF/lYI/Cxo=" crossorigin="anonymous"><\/script>';
const csp="default-src 'none'; script-src 'unsafe-inline' https://code.jquery.com/jquery-3.7.1.min.js; style-src 'unsafe-inline'; img-src data: blob:; font-src 'none'; connect-src 'none'; form-action 'none'; base-uri 'none'; object-src 'none'; frame-src 'none'; media-src 'none'";
const escapeScript=s=>String(s).replace(/<\/script/gi,'<\\/script');
const escapeStyle=s=>String(s).replace(/<\/style/gi,'<\\/style');
function previewDoc(markup,css,code,isJq,token){
 const bridge='('+function(token){
  const send=(type,items)=>parent.postMessage({labPreview:true,token,type,items},'*');
  const fmt=x=>{if(typeof x==='string')return x;try{const s=JSON.stringify(x);return s===undefined?String(x):s}catch(e){return String(x)}};
  for(const name of ['log','info','warn','error']){const native=console[name];console[name]=function(...args){send(name,args.map(fmt));native.apply(console,args)}}
  window.addEventListener('error',e=>send('error',[e.message||'リソース読み込みエラー']));
  window.addEventListener('unhandledrejection',e=>send('error',[fmt(e.reason)]));
  document.addEventListener('submit',e=>{e.preventDefault();send('log',['フォーム送信（模擬）: '+JSON.stringify(Array.from(new FormData(e.target).entries()).map(([k,v])=>[k,typeof v==='string'?v:'[ファイル]']))]);});
  document.addEventListener('click',e=>{const a=e.target.closest?.('a');if(a)e.preventDefault();});
 }.toString()+')('+JSON.stringify(token)+');';
 const userCode=escapeScript(code);
 return '<!doctype html><html lang="ja"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta http-equiv="Content-Security-Policy" content="'+csp+'"><style>'+baseCSS+'\n'+escapeStyle(css)+'</style><script>'+bridge+'<\/script>'+(isJq?jqueryTag:'')+'</head><body>'+markup+'<script>'+(isJq?'if(!window.jQuery) console.error("jQueryの読み込みに失敗しました。通信環境を確認し、再実行してください。");\n':'')+userCode+'<\/script></body></html>';
}
let active=null;
window.addEventListener('message',e=>{
 if(!active||e.source!==active.frame.contentWindow||!e.data||e.data.labPreview!==true||e.data.token!==active.token||!Array.isArray(e.data.items))return;
 const {type,items}=e.data;
 const line=el('div',(type==='error'?'エラー: ':type==='warn'?'警告: ':'')+items.map(String).join(' ').slice(0,3000),type==='error'?'incorrect':'');
 if(active.log.children.length>=80)active.log.firstChild.remove();
 active.log.append(line);active.log.scrollTop=active.log.scrollHeight;
});
function find(course,id){return labs.find(l=>l.course===course&&l.id===id)}
function related(course,q){
 const list=labs.filter(l=>l.course===course);
 if(q?.labId)return find(course,q.labId);
 const t=(q?.title||'')+' '+(q?.prompt||'');
 const lookup=[[/必須|required/i,1],[/max|範囲|桁数/i,2],[/年月|月の入力/i,4],[/複数選択/i,6],[/チェック|checked/i,8],[/label|ラベル/i,9],[/readonly/i,10],[/disabled|無効/i,11],[/ファイル/i,12],[/pattern|パターン/i,13],[/表|ヘッダ/i,15],[/リセット/i,20]];
 const jslookup=[[/Select2|change|trigger/i,17],[/クリア/i,4],[/チェック|checked/i,5],[/イベント.*委譲|closest/i,9],[/data属性/i,10],[/検索|filter/i,11],[/期間|パラメータ/i,15],[/コンボ|選択ラベル/i,3],[/送信|submit|CSRF/i,14],[/finally|always|Ajax|非同期|fetch/i,19],[/入力値|val/i,2],[/class|opacity/i,7],[/安全|textContent/i,20],[/click|クリック/i,1]];
 const match=(course==='html'?lookup:jslookup).find(([re])=>re.test(t));
 return list[(match?match[1]-1:Math.max(0,(q?.chapter||1)-1))]||list[0];
}
function attach(parent,course,lab,opts={}){
 if(!lab)return;
 const panel=add(parent,'section',undefined,'panel lab-panel');
 add(panel,'span',opts.related?'関連する実習':'LIVE CODING','tag');
 add(panel,'h3',lab.title);
 add(panel,'p',lab.goal,'muted');
 if(opts.related)add(panel,'small','元の設問とは別の、関連する動作確認用コードです。');
 const editors={},tabs=add(panel,'div',undefined,'row lab-tabs'),fields=['html','css','js'];
 const names={html:'HTML',css:'CSS',js:course==='jquery'?'jQuery':'JavaScript'};
 let current=course==='html'?'html':'js';
 for(const f of fields){
  btn(tabs,names[f],()=>show(f));
  const e=add(panel,'textarea');editors[f]=e;e.value=lab[f]||'';e.autocapitalize='off';e.autocomplete='off';e.spellcheck=false;e.setAttribute('aria-label',names[f]+'コード');e.className='lab-editor';
 }
 function show(f){current=f;for(let i=0;i<fields.length;i++){editors[fields[i]].hidden=fields[i]!==f;tabs.children[i].classList.toggle('active',fields[i]===f)}}
 show(current);
 const toolbar=add(panel,'div',undefined,'row lab-tools');
 for(const s of ['<','>','/','(',')','{','}','[',']','"',"'",';','=','_','    '])btn(toolbar,s==='    '?'Tab':s,()=>{const e=editors[current];e.setRangeText(s,e.selectionStart,e.selectionEnd,'end');e.focus();if(current!=='js')schedule()});
 const actions=add(panel,'div',undefined,'row');
 btn(actions,'▶ 実行・反映',()=>run(),'primary');
 btn(actions,'初期化',()=>{for(const f of fields)editors[f].value=lab[f]||'';run()});
 const answerRow=add(panel,'div',undefined,'row');answerRow.style.marginTop='8px';
 if(opts.getAnswer&&lab.template&&!opts.related)btn(answerRow,'入力した回答を反映',()=>{const a=opts.getAnswer();if(a===null||a===undefined||!String(a).trim()){notice.textContent='先に問題の回答を入力・選択してください。';return}editors[lab.field].value=lab.template.replaceAll('_____',()=>String(a));show(lab.field);run()});
 if(opts.related||!opts.getAnswer)btn(answerRow,'完成例を表示',()=>{for(const f of fields)editors[f].value=lab.solution[f]||'';show(lab.field||current);run()});
 else btn(answerRow,'正解コードを反映',()=>{if(!opts.isAnswered?.()){notice.textContent='解答確認のあとに完成例を表示できます。';return}for(const f of fields)editors[f].value=lab.solution[f]||'';show(lab.field||current);run()});
 const notice=add(panel,'p','HTML/CSSは入力後に自動反映。JSは実行ボタンで反映します。','muted lab-notice');
 const previewHeader=add(panel,'div',undefined,'row lab-preview-header');add(previewHeader,'strong','画面プレビュー');add(previewHeader,'span','実際に操作できます','pill');
 const frame=add(panel,'iframe');frame.className='lab-frame';frame.title='コード実行プレビュー';frame.setAttribute('sandbox','allow-scripts');frame.setAttribute('referrerpolicy','no-referrer');
 add(panel,'strong','コンソール');const log=add(panel,'div',undefined,'lab-console');log.setAttribute('aria-live','polite');
 add(panel,'small',course==='jquery'?'jQuery 3.7.1 をCDNから読み込みます（通信が必要な場合があります）。外部API通信・実際のファイル送信はできません。':'外部API通信・実際のフォーム送信は行いません。無限ループ等のコードは避けてください。');
 let timer,runId=0;
 function schedule(){clearTimeout(timer);timer=setTimeout(()=>{if(panel.isConnected)run()},400)}
 editors.html.addEventListener('input',schedule);editors.css.addEventListener('input',schedule);
 function run(){
  clearTimeout(timer);
  if(!panel.isConnected)return;
  if(fields.some(f=>editors[f].value.length>50000)){notice.textContent='各コード欄は5万文字までです。';return}
  const token=String(Date.now())+'-'+String(++runId)+'-'+Math.random().toString(36).slice(2);
  log.replaceChildren();active={frame,log,token};frame.srcdoc=previewDoc(editors.html.value,editors.css.value,editors.js.value,course==='jquery',token);
  notice.textContent='反映しました。プレビュー内で操作してください。';
 }
 run();
}
function free(course){
 const html="<h2>予約管理</h2>\n<input id='name' placeholder='予約名'>\n<button id='run'>反映</button>\n<p id='out'>ここに表示</p>";
 const js=course==='jquery'?"$('#run').on('click', function() {\n  $('#out').text($('#name').val());\n});":"document.querySelector('#run').onclick = () => {\n  document.querySelector('#out').textContent = document.querySelector('#name').value;\n};";
 return {id:'free',course,title:'自由にコードを書く',goal:'HTML・CSS・JavaScriptを自由に編集して、表示や挙動を確認してください。',html,css:'h2 { color: #176b86; }\nbutton { background: #e1f4eb; }',js:course==='html'?'':js,solution:{html,css:'h2 { color: #176b86; }',js:course==='html'?'':js},field:course==='html'?'html':'js'};
}
window.LiveLab={labs,attach,related,free,find};
})();