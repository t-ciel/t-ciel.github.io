/* Cours Switches : présentation et animation pédagogique uniquement. */
"use strict";
document.addEventListener("DOMContentLoaded",()=>{
 const presentation=document.getElementById("presentation");
 presentation.addEventListener("click",()=>{const enabled=document.body.classList.toggle("presentation");presentation.setAttribute("aria-pressed",String(enabled));presentation.title=enabled?"Quitter la projection":"Activer la projection";presentation.setAttribute("aria-label",presentation.title);});
 if(window.QCMCore)QCMCore.load("qcm.json").then(data=>{document.querySelectorAll(".qcmcore-host").forEach(host=>QCMCore.bindDetails(host.closest("details"),host,data,host.dataset.quizId));}).catch(error=>{console.error(error);document.querySelectorAll(".qcmcore-host").forEach(host=>host.textContent="Impossible de charger le questionnaire.");});
 if(window.CoursPrint)CoursPrint.init({toolbar:"header .actions",content:"main",title:"Les switches"});
 const frame=document.getElementById("frame-demo"),steps=[
 {paths:[],caption:"Prêt. Clique sur Étape suivante.",mac:"Table vide"},
 {paths:["in1"],caption:"PC 1 envoie une trame vers l'imprimante. Le switch apprend son adresse MAC sur P1.",mac:"…01 : P1"},
 {paths:["out2","out3"],caption:"L'adresse de l'imprimante est inconnue. Le switch transmet la trame sur les autres ports raccordés. PC 2 ignore la trame qui ne lui est pas destinée.",mac:"…01 : P1"},
 {paths:["in3"],caption:"L'imprimante répond. Le switch apprend son adresse MAC sur P2.",mac:"…01 : P1  •  …03 : P2"},
 {paths:["out1"],caption:"L'adresse de PC 1 est connue. La réponse est transmise uniquement vers P1.",mac:"…01 : P1  •  …03 : P2"},
 {paths:["in1","out3"],caption:"PC 1 envoie une nouvelle trame. Le switch connaît P2 : seule l'imprimante la reçoit.",mac:"…01 : P1  •  …03 : P2"}];
 let step=0;
 const draw=()=>{const s=steps[step];frame.querySelectorAll("[data-path]").forEach(path=>path.classList.toggle("active",s.paths.includes(path.dataset.path)));frame.querySelector("[data-frame-caption]").textContent=s.caption;frame.querySelector("[data-frame-mac]").textContent=s.mac;frame.querySelector("[data-frame-next]").disabled=step===steps.length-1;};
 frame.querySelector("[data-frame-next]").onclick=()=>{if(step<steps.length-1)step++;draw();};
 frame.querySelector("[data-frame-reset]").onclick=()=>{step=0;draw();};draw();
});
