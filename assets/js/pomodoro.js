/* Widget Pomodoro compartilhado pelas páginas do site de estudos. */
(function(){
  "use strict";
  var SETTINGS_KEY="site.pomodoro.config.v1";
  var SESSION_KEY="site.pomodoro.session.v1";
  var SUGGESTED={focusMinutes:25,shortBreakMinutes:5,longBreakMinutes:15,focusesPerCycle:4};
  var PHASE_NAMES={focus:"Foco",short:"Pausa curta",long:"Pausa longa"};
  var script=document.currentScript;
  var originalTitle=document.title;
  var root=document.getElementById("pomodoro");
  if(!root){root=document.createElement("aside");root.id="pomodoro";document.body.appendChild(root)}
  root.className="pomodoro";
  root.setAttribute("aria-label","Técnica Pomodoro");
  root.innerHTML='<button class="pomodoro-summary" id="pomodoroToggle" type="button" aria-expanded="false" aria-controls="pomodoroPanel">'
    +'<span class="pomodoro-indicator" aria-hidden="true"></span><span class="pomodoro-phase" id="pomodoroSummaryPhase"></span><span class="pomodoro-summary-time" id="pomodoroSummaryTime"></span></button>'
    +'<section class="pomodoro-panel" id="pomodoroPanel" aria-label="Controles do Pomodoro" hidden>'
    +'<div class="pomodoro-progress" role="progressbar" aria-label="Progresso da etapa" aria-valuemin="0" aria-valuemax="100" aria-valuenow="0"><span id="pomodoroProgress"></span></div>'
    +'<p class="pomodoro-cycle" id="pomodoroCycle"></p>'
    +'<div class="pomodoro-controls"><button type="button" class="pomodoro-primary" id="pomodoroStart">Pausar</button><button type="button" id="pomodoroSkip">Pular</button><button type="button" id="pomodoroReset">Encerrar</button><button type="button" id="pomodoroOpenConfig">Configurar</button></div>'
    +'</section><p class="pomodoro-live" id="pomodoroLive" role="status" aria-live="polite"></p>';

  /* As configuracoes ficam num modal, aberto por qualquer .abre-pomo ou link para a antiga pagina do Pomodoro. */
  var FIELDS={focusMinutes:["Foco","minutos",1,120],shortBreakMinutes:["Pausa curta","minutos",1,60],longBreakMinutes:["Pausa longa","minutos",1,60],focusesPerCycle:["Pausa longa a cada","focos",2,12]};
  var modal=document.createElement("dialog");
  modal.id="pomodoroModal";modal.className="pomodoro-modal";modal.setAttribute("aria-labelledby","pomodoroModalTitle");
  modal.innerHTML='<form id="pomodoroForm" novalidate><div class="pomodoro-modal-head"><h2 id="pomodoroModalTitle">Pomodoro</h2><button type="button" id="pomodoroModalClose" aria-label="Fechar">✕</button></div>'
    +Object.keys(FIELDS).map(function(k){var f=FIELDS[k];return '<label class="pomodoro-field"><span>'+f[0]+'</span><input name="'+k+'" type="number" inputmode="numeric" min="'+f[2]+'" max="'+f[3]+'" step="1" required><small>'+f[1]+'</small></label>'}).join("")
    +'<p class="pomodoro-error" id="pomodoroError" role="alert"></p>'
    +'<div class="pomodoro-modal-actions"><button type="submit" class="pomodoro-primary" id="pomodoroBegin">Começar</button><button type="button" id="pomodoroSave">Só salvar</button><button type="button" id="pomodoroTest">Testar som</button></div></form>';
  document.body.appendChild(modal);

  var cssUrl=script?new URL("../css/pomodoro.css",script.src).href:"assets/css/pomodoro.css";
  if(!Array.from(document.querySelectorAll('link[rel="stylesheet"]')).some(function(link){return link.href===cssUrl})){var stylesheet=document.createElement("link");stylesheet.rel="stylesheet";stylesheet.href=cssUrl;document.head.appendChild(stylesheet)}
  function byId(id){return document.getElementById(id)}
  var els={toggle:byId("pomodoroToggle"),panel:byId("pomodoroPanel"),summaryPhase:byId("pomodoroSummaryPhase"),summaryTime:byId("pomodoroSummaryTime"),cycle:byId("pomodoroCycle"),start:byId("pomodoroStart"),reset:byId("pomodoroReset"),skip:byId("pomodoroSkip"),progress:byId("pomodoroProgress"),progressTrack:root.querySelector(".pomodoro-progress"),live:byId("pomodoroLive"),form:byId("pomodoroForm"),error:byId("pomodoroError"),begin:byId("pomodoroBegin")};
  var config=readConfig();
  var session=null;
  var ticker=null,audioContext=null;
  var legacySession=readJson(SESSION_KEY);
  if(!config&&validLegacySession(legacySession)){config=Object.assign({},SUGGESTED);writeConfig(config)}
  if(config){session=readSession()||newSession()}

  function readJson(key){try{return JSON.parse(localStorage.getItem(key))}catch(e){return null}}
  function wholeNumber(value,min,max){var n=Number(value);return Number.isInteger(n)&&n>=min&&n<=max}
  function validConfig(value){return value&&wholeNumber(value.focusMinutes,1,120)&&wholeNumber(value.shortBreakMinutes,1,60)&&wholeNumber(value.longBreakMinutes,1,60)&&wholeNumber(value.focusesPerCycle,2,12)}
  function readConfig(){var saved=readJson(SETTINGS_KEY);return validConfig(saved)?saved:null}
  function writeConfig(value){try{localStorage.setItem(SETTINGS_KEY,JSON.stringify(value));return true}catch(e){return false}}
  function durations(){return {focus:config.focusMinutes*60,short:config.shortBreakMinutes*60,long:config.longBreakMinutes*60}}
  function validLegacySession(value){return value&&["focus","short","long"].includes(value.phase)&&["idle","running","paused"].includes(value.status)}
  function newSession(){return {phase:"focus",cycle:1,status:"idle",remaining:durations().focus}}
  function readSession(){var saved=readJson(SESSION_KEY);if(!saved||!config||!validLegacySession(saved)||!wholeNumber(saved.cycle,1,12))return null;var d=durations();if(saved.status==="running"&&Number.isFinite(saved.endsAt))return Object.assign({},saved,{cycle:Math.min(saved.cycle,config.focusesPerCycle)});var remaining=Number(saved.remaining);return {phase:saved.phase,cycle:Math.min(saved.cycle,config.focusesPerCycle),status:saved.status,remaining:Number.isFinite(remaining)?Math.max(0,Math.min(d[saved.phase],remaining)):d[saved.phase]}}
  function persist(){if(!session)return;try{var saved={phase:session.phase,cycle:session.cycle,status:session.status};if(session.status==="running")saved.endsAt=session.endsAt;else saved.remaining=session.remaining;localStorage.setItem(SESSION_KEY,JSON.stringify(saved))}catch(e){}}
  function secondsFor(phase){return durations()[phase]}
  function remaining(){return session.status==="running"?Math.max(0,(session.endsAt-Date.now())/1000):session.remaining}
  function timeText(seconds){var total=Math.max(0,Math.ceil(seconds));return String(Math.floor(total/60)).padStart(2,"0")+":"+String(total%60).padStart(2,"0")}
  function announce(message){els.live.textContent="";window.setTimeout(function(){els.live.textContent=message},20)}
  function open(){els.panel.hidden=false;root.dataset.open="true";els.toggle.setAttribute("aria-expanded","true")}
  function close(){els.panel.hidden=true;delete root.dataset.open;els.toggle.setAttribute("aria-expanded","false")}
  /* parado, o relogio nao aparece na pagina */
  function render(){
    var active=!!session&&session.status!=="idle",running=active&&session.status==="running";
    root.hidden=!active;
    if(!active){close();document.title=originalTitle;return}
    var left=remaining(),full=durations()[session.phase],percent=Math.max(0,Math.min(100,(full-left)/full*100));
    root.dataset.state=running?"running":"paused";root.dataset.phase=session.phase;
    els.summaryPhase.textContent=PHASE_NAMES[session.phase]+(running?"":" · pausado");els.summaryTime.textContent=timeText(left);
    els.cycle.textContent="Foco "+session.cycle+" de "+config.focusesPerCycle;
    els.progress.style.width=percent+"%";els.progressTrack.setAttribute("aria-valuenow",String(Math.round(percent)));
    els.start.textContent=running?"Pausar":"Continuar";
    document.title=(running?timeText(left)+" · ":"")+originalTitle;
  }
  function openModal(){
    var value=config||SUGGESTED;
    Object.keys(FIELDS).forEach(function(k){var i=els.form.elements[k];i.value=value[k];i.removeAttribute("aria-invalid")});
    els.error.textContent="";
    els.begin.textContent=session&&session.status!=="idle"?"Salvar e continuar":"Começar";
    if(!modal.open)modal.showModal();
  }
  function saveForm(){
    var value={},wrong=null;
    Object.keys(FIELDS).forEach(function(k){
      var i=els.form.elements[k],f=FIELDS[k],ok=i.value!==""&&wholeNumber(i.value,f[2],f[3]);
      value[k]=Number(i.value);i.setAttribute("aria-invalid",String(!ok));if(!ok&&!wrong)wrong=k;
    });
    if(wrong){els.error.textContent=FIELDS[wrong][0]+": use um número de "+FIELDS[wrong][2]+" a "+FIELDS[wrong][3]+".";els.form.elements[wrong].focus();return false}
    if(!writeConfig(value)){els.error.textContent="O navegador não deixou salvar. Confira a permissão de armazenamento do site.";return false}
    applyConfig();return true;
  }
  function stopTicker(){if(ticker){clearInterval(ticker);ticker=null}}
  function beginTicker(){stopTicker();ticker=window.setInterval(syncTime,250)}
  function sound(kind){
    var Ctx=window.AudioContext||window.webkitAudioContext;
    if(!Ctx){announce("Este navegador não disponibilizou o áudio do Pomodoro.");return Promise.resolve(false)}
    try{
      if(!audioContext)audioContext=new Ctx();
      var notes=kind==="start"?[{f:587,t:0,g:.2,d:.3},{f:784,t:.18,g:.16,d:.32}]:kind==="test"?[{f:587,t:0,g:.24,d:.3},{f:659,t:.42,g:.2,d:.3},{f:784,t:.84,g:.2,d:.36}]:[{f:659,t:0,g:.18,d:.3},{f:784,t:.2,g:.17,d:.32},{f:988,t:.42,g:.15,d:.36},{f:kind==="short"||kind==="long"?523:587,t:1,g:.2,d:.3}];
      return new Promise(function(resolve){
        function fail(message){announce(message);resolve(false)}
        function play(){
          if(audioContext.state!=="running"){fail("O navegador manteve o áudio bloqueado. Confira a saída de som e a permissão do site.");return}
          try{notes.forEach(function(note){var oscillator=audioContext.createOscillator(),gain=audioContext.createGain(),at=audioContext.currentTime+note.t;oscillator.type="sine";oscillator.frequency.value=note.f;gain.gain.setValueAtTime(.0001,at);gain.gain.exponentialRampToValueAtTime(note.g,at+.04);gain.gain.exponentialRampToValueAtTime(.0001,at+note.d);oscillator.connect(gain);gain.connect(audioContext.destination);oscillator.start(at);oscillator.stop(at+note.d+.02)});resolve(true)}catch(error){fail("Não foi possível reproduzir o som. Confira a saída de áudio do navegador.")}
        }
        if(audioContext.state==="running"){play();return}
        try{Promise.resolve(audioContext.resume()).then(play).catch(function(){fail("O navegador bloqueou o áudio. Clique em Testar som novamente e confira a permissão/saída de som do site.")})}catch(error){fail("Não foi possível liberar o áudio neste navegador.")}
      })
    }catch(error){announce("Não foi possível iniciar o áudio do Pomodoro neste navegador.");return Promise.resolve(false)}
  }
  function nextPhase(){if(session.phase==="focus"){session.phase=session.cycle>=config.focusesPerCycle?"long":"short";session.remaining=secondsFor(session.phase)}else if(session.phase==="long"){session.phase="focus";session.cycle=1;session.remaining=secondsFor("focus")}else{session.phase="focus";session.cycle=Math.min(config.focusesPerCycle,session.cycle+1);session.remaining=secondsFor("focus")}}
  function completePhases(){if(!session||session.status!=="running")return;var now=Date.now(),boundary=session.endsAt,count=0,ended="";while(now>=boundary&&count<1000){ended=PHASE_NAMES[session.phase];nextPhase();boundary+=session.remaining*1000;count++}if(!count){render();return}session.status="running";session.endsAt=boundary;persist();render();sound(session.phase);announce(ended+" concluído. "+(session.phase==="focus"?"Começa o foco.":session.phase==="short"?"Começa a pausa curta.":"Começa a pausa prolongada."))}
  function syncTime(){if(!session||session.status!=="running")return;if(remaining()<=0)completePhases();else render()}
  function startOrPause(){if(!config){openModal();return}if(session.status==="running"){session.remaining=remaining();session.status="paused";delete session.endsAt;stopTicker();persist();render();announce("Contagem pausada.");return}if(session.status==="idle")session=newSession();session.status="running";session.endsAt=Date.now()+session.remaining*1000;persist();sound("start");beginTicker();render();announce(session.phase==="focus"?"Contagem de foco iniciada.":"Contagem da pausa iniciada.")}
  function advance(){if(!session||!config)return;if(session.status==="running"&&remaining()<=0){completePhases();return}stopTicker();nextPhase();session.status="paused";delete session.endsAt;persist();render();announce(PHASE_NAMES[session.phase]+" selecionado; retome para iniciar a contagem.")}
  function reset(){if(!config)return;stopTicker();session=newSession();persist();render();announce("Sessão encerrada. Os tempos foram mantidos.")}
  function applyConfig(){var updated=readConfig();if(!updated){config=null;session=null;stopTicker();render();return}config=updated;if(session){session.cycle=Math.min(session.cycle,config.focusesPerCycle);if(session.status==="idle")session=newSession();persist()}else session=newSession();if(session.status==="running")beginTicker();render()}
  els.toggle.addEventListener("click",function(){if(els.panel.hidden)open();else close()});
  els.start.addEventListener("click",startOrPause);
  els.form.addEventListener("submit",function(event){event.preventDefault();if(!saveForm())return;modal.close();if(session.status!=="running")startOrPause()});
  byId("pomodoroSave").addEventListener("click",function(){if(saveForm())modal.close()});
  byId("pomodoroModalClose").addEventListener("click",function(){modal.close()});
  modal.addEventListener("click",function(event){if(event.target===modal)modal.close()});
  byId("pomodoroOpenConfig").addEventListener("click",openModal);
  byId("pomodoroTest").addEventListener("click",function(){els.error.textContent="";sound("test").then(function(ok){if(!ok)els.error.textContent="O som não tocou. Confira o volume e a permissão de som do site."})});
  document.addEventListener("click",function(event){
    if(event.ctrlKey||event.metaKey||event.shiftKey||!event.target.closest('.abre-pomo,a[href$="pomodoro.html"]'))return;
    event.preventDefault();openModal();
  });
  if(location.hash==="#pomodoro"){history.replaceState(null,"",location.pathname+location.search);openModal()}
  els.reset.addEventListener("click",reset);
  els.skip.addEventListener("click",advance);
  document.addEventListener("visibilitychange",function(){if(!document.hidden)syncTime()});
  window.addEventListener("storage",function(event){if(event.key===SETTINGS_KEY){applyConfig();return}if(event.key===SESSION_KEY&&config){stopTicker();session=readSession()||newSession();if(session.status==="running")beginTicker();render()}});
  if(session&&session.status==="running"){if(remaining()<=0)completePhases();else beginTicker()}
  render();
})();
