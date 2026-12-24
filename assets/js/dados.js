/* Dados salvos no navegador: contagem de progresso, backup e restauracao.
 * Usado pela tela inicial e pelo acervo. A lista de chaves fica so aqui. */
(function(){
  "use strict";

  var PREFIXOS=["site.","pratica.","ml.","ai_eng_v"];
  var EXATAS=["quiz_xp","plano-pratica-v1","certificacoes-v1","simulados-v1"];
  var CREDENCIAL=/api_key|token|secret|credential|password|gemini/i;

  /* Chave de API nunca entra no backup, nem na volta. */
  function ehProgresso(k){
    if(!k||k==="__proto__"||k==="constructor"||k==="prototype"||CREDENCIAL.test(k))return false;
    if(EXATAS.indexOf(k)>-1||k.indexOf("-CL-")>-1)return true;
    return PREFIXOS.some(function(p){return k.indexOf(p)===0});
  }

  function lerJson(k){
    try{var v=JSON.parse(localStorage.getItem(k)||"{}");return v&&typeof v==="object"?v:{}}catch(e){return {}}
  }

  function progresso(){
    var ix=window.ESTUDOS_INDICE||{docs:[],marcos:[]},r={topicos:0,totalTopicos:0,marcos:0,totalMarcos:ix.marcos.length,acertos:0};
    ix.docs.forEach(function(d){
      var feitos=lerJson(d.chave);
      r.totalTopicos+=d.topicos.length;
      d.topicos.forEach(function(t){if(feitos[t[0]])r.topicos++});
    });
    var plano=lerJson("plano-pratica-v1");
    ix.marcos.forEach(function(m){if(plano[m.id])r.marcos++});
    try{
      for(var i=0;i<localStorage.length;i++){
        var k=localStorage.key(i);
        if(/^pratica\.(ex|quiz)\./.test(k)&&localStorage.getItem(k)==="correct")r.acertos++;
      }
    }catch(e){}
    return r;
  }

  /* Exercicios cuja revisao venceu, do mais atrasado para o mais recente. */
  function revisoes(){
    var r=lerJson("site.revisao.v1"),agora=Date.now();
    return Object.keys(r).filter(function(id){
      return r[id]&&r[id].p<=agora&&/^(trilhas|cadernos)\/[\w-]+\.html#[\w-]+$/.test(r[id].u||"");
    }).sort(function(a,b){return r[a].p-r[b].p}).map(function(id){
      var u=r[id].u.split("#");
      return {id:id,t:r[id].t||"Exercício",url:u[0]+"?revisar="+encodeURIComponent(id)+"#"+u[1]};
    });
  }

  function exportar(){
    var b={versao:1,exportadoEm:new Date().toISOString(),origem:"site-estudos",dados:{}};
    for(var i=0;i<localStorage.length;i++){
      var k=localStorage.key(i);
      if(ehProgresso(k))b.dados[k]=localStorage.getItem(k);
    }
    return b;
  }

  /* Devolve quantas chaves gravou. Lanca erro com mensagem legivel se o arquivo nao serve. */
  function importar(texto){
    if(texto.length>5000000)throw new Error("O arquivo passa de 5 MB.");
    var j;
    try{j=JSON.parse(texto)}catch(e){throw new Error("O arquivo não é um JSON válido.")}
    var d=j&&j.dados;
    if(!d||typeof d!=="object"||Array.isArray(d))throw new Error("Este arquivo não é um backup do site.");
    var ks=Object.keys(d),n=0;
    if(ks.length>2500)throw new Error("O arquivo tem chaves demais para ser um backup do site.");
    ks.forEach(function(k){
      if(ehProgresso(k)&&typeof d[k]==="string"&&d[k].length<=500000){localStorage.setItem(k,d[k]);n++}
    });
    return n;
  }

  window.Estudos={ehProgresso:ehProgresso,lerJson:lerJson,progresso:progresso,revisoes:revisoes,exportar:exportar,importar:importar};

  /* ---------- janela de backup ---------- */
  function q(id){return document.getElementById(id)}
  var modal=q("backupModal"),botao=q("btnBackup");
  if(!modal||!botao)return;
  var msg=q("backupMsg"),arq=q("backupFileInput");
  function avisar(t){msg.textContent=t;msg.style.display="block"}
  function mostrar(on){
    modal.hidden=!on;modal.classList.toggle("open",on);
    document.documentElement.style.overflow=on?"hidden":"";
    if(on){msg.style.display="none";q("btnExportarJson").focus()}else botao.focus();
  }
  botao.addEventListener("click",function(){mostrar(true)});
  q("btnFecharBackup").addEventListener("click",function(){mostrar(false)});
  modal.addEventListener("click",function(e){if(e.target===modal)mostrar(false)});
  document.addEventListener("keydown",function(e){if(e.key==="Escape"&&!modal.hidden)mostrar(false)});

  q("btnExportarJson").addEventListener("click",function(){
    var b;
    try{b=exportar()}catch(e){avisar("O navegador não deixou ler os dados salvos (navegação privativa?).");return}
    var url=URL.createObjectURL(new Blob([JSON.stringify(b,null,2)],{type:"application/json"}));
    var a=document.createElement("a");
    a.href=url;a.download="estudos-backup-"+new Date().toISOString().slice(0,10)+".json";
    document.body.appendChild(a);a.click();a.remove();
    URL.revokeObjectURL(url);
    avisar("Backup exportado. Chaves de API ficam de fora.");
  });
  q("btnRestaurarJson").addEventListener("click",function(){arq.click()});
  arq.addEventListener("change",function(){
    var f=arq.files&&arq.files[0];
    if(!f)return;
    f.text().then(function(t){
      var n=importar(t);
      avisar(n+" registros restaurados. Atualizando a página.");
      setTimeout(function(){location.reload()},900);
    }).catch(function(e){avisar("Não foi possível restaurar. "+e.message);arq.value=""});
  });
})();
