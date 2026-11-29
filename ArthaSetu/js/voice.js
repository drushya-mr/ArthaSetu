(function(g){
 let recognition=null, listening=false;
 function init(){
  const button=document.getElementById("mic-button");if(!button)return;
  const SR=window.SpeechRecognition||window.webkitSpeechRecognition;
  if(!SR){const n=document.getElementById("voice-notice-container");if(n)n.innerHTML='<div class="notice">Voice input is not available in this browser. You can use the text command box below.</div>';return;}
  recognition=new SR();recognition.lang=document.getElementById("lang-toggle")?.value==="kn"?"kn-IN":"en-IN";recognition.interimResults=false;
  recognition.onstart=()=>{listening=true;setStatus("Listening…");button.classList.add("recording")};
  recognition.onend=()=>{listening=false;setStatus("Touch to speak by voice");button.classList.remove("recording")};
  recognition.onerror=()=>g.ArthaUI.toast("Microphone input failed. Please type your command.");
  recognition.onresult=e=>{const phrase=e.results[0][0].transcript;document.getElementById("recognized-text-display").textContent=phrase;g.ArthaUI.process(phrase)};
  button.addEventListener("click",()=>{if(listening)recognition.stop();else{recognition.lang=document.getElementById("lang-toggle")?.value==="kn"?"kn-IN":"en-IN";recognition.start()}});
 }
 function setStatus(s){const e=document.getElementById("mic-status-text");if(e)e.textContent=s;}
 function speak(text){if(!("speechSynthesis" in window)){g.ArthaUI.toast("Speech output is not supported.");return;}speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(text);u.lang=document.getElementById("lang-toggle")?.value==="kn"?"kn-IN":"en-IN";speechSynthesis.speak(u);}
 g.ArthaVoice={init,speak};
})(window);
