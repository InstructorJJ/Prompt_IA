let currentSection = 1;
const totalSections = 6;
let timerSeconds = 30 * 60;
let timerRunning = false;

// BUILD NAV DOTS
const navDots = document.getElementById('nav-dots');
const labels = ['Portada','¿Qué es?','Componentes','Errores','Demo','Práctica'];
for(let i=1; i<=totalSections; i++){
  const d = document.createElement('div');
  d.className = 'nav-dot' + (i===1?' active':'');
  d.title = labels[i-1];
  d.onclick = () => goToSection(i);
  navDots.appendChild(d);
}

function goToSection(n){
  document.getElementById('s'+currentSection).classList.remove('active');
  document.querySelectorAll('.nav-dot')[currentSection-1].classList.remove('active');
  document.getElementById('p'+currentSection).className = 'sp-item done';
  currentSection = n;
  document.getElementById('s'+currentSection).classList.add('active');
  document.querySelectorAll('.nav-dot')[currentSection-1].classList.add('active');
  document.getElementById('p'+currentSection).className = 'sp-item current';
  document.getElementById('section-counter').textContent = currentSection + ' / ' + totalSections;
  if(currentSection===1 && !timerRunning){ startTimer(); }
}

function nextSection(){ if(currentSection < totalSections) goToSection(currentSection+1); }
function prevSection(){ if(currentSection > 1) goToSection(currentSection-1); }

// KEYBOARD NAV
document.addEventListener('keydown', e => {
  if(e.key==='ArrowRight'||e.key==='ArrowDown') nextSection();
  if(e.key==='ArrowLeft'||e.key==='ArrowUp') prevSection();
});

// TIMER
function startTimer(){
  timerRunning = true;
  const interval = setInterval(()=>{
    timerSeconds--;
    if(timerSeconds <= 0){ clearInterval(interval); }
    updateTimer();
  },1000);
  updateTimer();
}

function updateTimer(){
  const m = Math.floor(timerSeconds/60);
  const s = timerSeconds%60;
  document.getElementById('timer-text').textContent = String(m).padStart(2,'0')+':'+String(s).padStart(2,'0');
  const pct = (timerSeconds / (30*60)) * 100;
  document.getElementById('timer-progress').style.width = pct+'%';
  if(timerSeconds <= 300) document.getElementById('timer-text').style.color = 'var(--danger)';
}

// Start timer automatically
setTimeout(startTimer, 500);

// COMPONENT REVEAL
function revealComponent(el){
  el.classList.toggle('revealed');
}

// TABS
function switchTab(btn, tabId){
  const parent = btn.closest('.section-inner') || btn.parentElement.parentElement;
  parent.querySelectorAll('.tab').forEach(t => t.classList.remove('active'));
  parent.querySelectorAll('.tab-content').forEach(c => c.classList.remove('active'));
  btn.classList.add('active');
  document.getElementById(tabId).classList.add('active');
}

// Init progress
document.getElementById('p1').className = 'sp-item current';