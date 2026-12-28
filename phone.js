// The phone copy keeps everything on this device. Nothing here talks to a server.
{
window.phoneApp=true;
navigator.storage?.persist?.().catch(()=>{});
document.addEventListener('DOMContentLoaded',()=>{
  const $=id=>document.getElementById(id);
  // On an iPhone, Safari and the Home Screen app keep separate storage, so point people to the app before they save anything
  if(navigator.standalone===false)$('hint2').hidden=false;
  // Once every file is stored the app opens with no connection. A new version is fetched in the background and starts when nothing is going on
  if('serviceWorker'in navigator){
    const had=!!navigator.serviceWorker.controller;let fresh=false;
    const busy=()=>!$('stove').hidden||$('order').open||document.querySelector('.toss,.fly')||$('draft').value||$('term').value||$('mtext').value||/^(INPUT|TEXTAREA|SELECT)$/.test(document.activeElement?.tagName),restart=()=>{if(fresh&&!busy()){fresh=false;location.reload()}};
    navigator.serviceWorker.addEventListener('controllerchange',()=>{if(had){fresh=true;if(document.hidden)restart()}});
    navigator.serviceWorker.register('sw.js').then(r=>document.addEventListener('visibilitychange',()=>{restart();if(!document.hidden)r.update().catch(()=>{})})).catch(()=>{});
  }
});
}
