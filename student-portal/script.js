// Shared navigation and sample course data for seneca website.
const courses = [
  {code:"ETY 155",name:"Electricity",units:"3.00",term:"Fall 2026",grade:"B"},
  {code:"ICO 155",name:"Introduction to Computers",units:"3.00",term:"Fall 2026",grade:"A"},
  {code:"LIN 155",name:"Lab Instrumentation",units:"3.00",term:"Fall 2026",grade:"B+"},
  {code:"MTH 147",name:"Mathematics with Foundations",units:"3.00",term:"Fall 2026",grade:"C"},
  {code:"PRG 155",name:"Programming Using C",units:"3.00",term:"Fall 2026",grade:"B+"}
];
function goHome(){window.location.href="index.html";}
function setActive(route){
  document.querySelectorAll(".nav-item").forEach(link=>{
    link.classList.toggle("active",link.dataset.route===route);
  });
}
function renderSidebar(active){
  const sidebar=document.getElementById("sidebar");
  if(!sidebar)return;
  sidebar.innerHTML=`
    <a class="nav-item ${active==="progress"?"active":""}" data-route="progress" href="progress.html"><span class="nav-emoji">📈</span>Academic Progress</a>
    <a class="nav-item ${active==="graduation"?"active":""}" data-route="graduation" href="graduation.html"><span class="nav-emoji">🎓</span>Expected Graduation Term</a>
    <a class="nav-item ${active==="advisor"?"active":""}" data-route="advisor" href="advisor.html"><span class="nav-emoji">👥</span>Academic Contacts</a>`;
}
function renderHeader(){
  return `<div class="demo-strip">STUDENT ACADEMIC PORTAL </div>
  <header class="topbar">
    <a class="top-icon" href="index.html" title="Back to student home">‹</a>
    <button class="top-icon" title="Recent pages" onclick="history.back()">◷</button>
    <button class="top-icon" title="Saved pages" onclick="alert('student portal')">♡</button>
    <div class="brand">Student Portal</div>
    <input class="search" aria-label="Search" placeholder="⌕  Search in All Category" onkeydown="if(event.key==='Enter')alert('student portal for grades only.')">
    <a class="top-icon" href="index.html" title="Home">⌂</a>
    <button class="top-icon" title="More" onclick="alert('student portal')">⋮</button>
  </header>`;
}
function courseUrl(index){return `course.html?id=${index}`;}
