
const PAGES=['home','about','services','technologies','work','industries','pricing','certifications','process','team','careers','insights','contact'];
function gotoPage(n){
  document.getElementById('view-login').style.display='none';
  document.getElementById('view-register').style.display='none';
  document.getElementById('dashboard').style.display='none';
  PAGES.forEach(p=>{const el=document.getElementById('page-'+p);if(el)el.classList.remove('active');});
  const t=document.getElementById('page-'+n);if(t){t.classList.add('active');}
  window.scrollTo(0,0);setTimeout(()=>{initReveal();animateExpBars();},80);
}
const users=[{name:'Demo Client',email:'demo@anchorpoint-systems.example',password:'demo1234'}];
let currentUser=null;
function showView(view){
  PAGES.forEach(p=>{const el=document.getElementById('page-'+p);if(el)el.classList.remove('active');});
  document.getElementById('view-login').style.display='none';
  document.getElementById('view-register').style.display='none';
  document.getElementById('dashboard').style.display='none';
  if(view==='login'){document.getElementById('view-login').style.display='flex';window.scrollTo(0,0);}
  else if(view==='register'){document.getElementById('view-register').style.display='flex';window.scrollTo(0,0);}
  else if(view==='dashboard'){
    if(!currentUser){showView('login');return;}
    document.getElementById('dashboard').style.display='grid';
    document.getElementById('dash-welcome').textContent='Welcome back, '+currentUser.name.split(' ')[0];
    document.getElementById('s-name').value=currentUser.name;
    document.getElementById('s-email').value=currentUser.email;
    window.scrollTo(0,0);animateCounters();animateProgressBars();
  }
}
function updateStrength(v){
  const fill=document.getElementById('strength-fill'),label=document.getElementById('strength-label');
  let s=0;if(v.length>=4)s++;if(v.length>=8)s++;if(/[A-Z]/.test(v)&&/[a-z]/.test(v))s++;if(/[0-9]/.test(v))s++;if(/[^A-Za-z0-9]/.test(v))s++;
  const lvls=[{p:0,c:'var(--rose)',t:'\u00A0'},{p:20,c:'var(--rose)',t:'Weak'},{p:40,c:'var(--rose)',t:'Weak'},{p:60,c:'var(--gold)',t:'Okay'},{p:80,c:'var(--green)',t:'Good'},{p:100,c:'var(--green)',t:'Strong'}];
  const l=lvls[v.length===0?0:s];fill.style.width=l.p+'%';fill.style.background=l.c;label.textContent=l.t;
}
function handleRegister(e){
  e.preventDefault();const name=document.getElementById('r-name').value.trim(),email=document.getElementById('r-email').value.trim().toLowerCase(),pass=document.getElementById('r-pass').value,err=document.getElementById('register-error');
  if(users.some(u=>u.email===email)){err.textContent='An account with this email already exists.';err.style.display='block';return false;}
  users.push({name,email,password:pass});currentUser={name,email};err.style.display='none';onLoginSuccess();showToast('Account created \u2014 welcome, '+name.split(' ')[0]+'.');return false;
}
function handleLogin(e){
  e.preventDefault();const email=document.getElementById('l-email').value.trim().toLowerCase(),pass=document.getElementById('l-pass').value,err=document.getElementById('login-error');
  const match=users.find(u=>u.email===email&&u.password===pass);
  if(!match){err.textContent='Email or password not recognized. Use demo@anchorpoint-systems.example / demo1234, or register.';err.style.display='block';return false;}
  currentUser={name:match.name,email:match.email};err.style.display='none';onLoginSuccess();showToast('Logged in as '+currentUser.name+'.');return false;
}
function onLoginSuccess(){document.getElementById('auth-chip').style.display='none';document.getElementById('dash-chip').style.display='flex';document.getElementById('user-pill-name').textContent=currentUser.name;showView('dashboard');}
function quickDemoLogin(){currentUser={name:users[0].name,email:users[0].email};onLoginSuccess();showToast('Signed in with the demo account.');}
function logout(){currentUser=null;document.getElementById('auth-chip').style.display='flex';document.getElementById('dash-chip').style.display='none';gotoPage('home');}
function handleContact(e){e.preventDefault();document.getElementById('contact-note').style.display='block';e.target.reset();showToast("Message sent \u2014 we'll reply within one business day.");return false;}
function showToast(msg){const c=document.getElementById('toast-container'),t=document.createElement('div');t.className='toast';t.textContent=msg;c.appendChild(t);setTimeout(()=>{t.classList.add('leaving');setTimeout(()=>t.remove(),300);},3400);}
function switchPanel(name){document.querySelectorAll('.dash-panel').forEach(p=>p.classList.remove('active'));document.querySelectorAll('.side-link').forEach(l=>l.classList.remove('active'));document.getElementById('panel-'+name).classList.add('active');document.querySelector('.side-link[data-panel="'+name+'"]').classList.add('active');if(name==='tickets'&&ticketsEl.childElementCount===0)renderTickets();}
function animateCounters(){document.querySelectorAll('[data-count-to]').forEach(el=>{const target=parseFloat(el.getAttribute('data-count-to')),suffix=el.getAttribute('data-suffix')||'',isDecimal=target%1!==0,duration=900,start=performance.now();function tick(now){const p=Math.min((now-start)/duration,1),e2=1-Math.pow(1-p,3),v=target*e2;el.textContent=(isDecimal?v.toFixed(2):Math.round(v))+suffix;if(p<1)requestAnimationFrame(tick);}requestAnimationFrame(tick);});}
function animateProgressBars(){document.querySelectorAll('.progress-fill').forEach(b=>{const w=b.getAttribute('data-width');b.style.width='0%';requestAnimationFrame(()=>requestAnimationFrame(()=>{b.style.width=w+'%';}));});}
function animateExpBars(){document.querySelectorAll('.exp-fill').forEach(b=>{const w=b.getAttribute('data-w');b.style.width='0%';requestAnimationFrame(()=>requestAnimationFrame(()=>{b.style.width=w+'%';}));});}
function filterProjects(s){document.querySelectorAll('#proj-filters .chip').forEach(c=>c.classList.remove('active'));document.querySelector('#proj-filters .chip[data-filter="'+s+'"]').classList.add('active');document.querySelectorAll('#projects-list .proj-row').forEach(r=>{r.style.display=(s==='all'||r.getAttribute('data-status')===s)?'flex':'none';});}
let tickets=[{id:4471,subject:'API rate limit hit during peak hours',status:'open',priority:'high'},{id:4468,subject:'SSO login redirect loop on staging',status:'open',priority:'medium'},{id:4460,subject:'Dashboard export button unresponsive',status:'closed',priority:'low'}];
let ticketSort='recent';const priorityRank={high:0,medium:1,low:2};const ticketsEl=document.getElementById('tickets-list');
function renderTickets(){if(tickets.length===0){ticketsEl.innerHTML='<div class="empty-note">No tickets yet.</div>';return;}let list=tickets.slice().reverse();if(ticketSort==='priority')list=list.sort((a,b)=>priorityRank[a.priority]-priorityRank[b.priority]);ticketsEl.innerHTML=list.map(t=>`<div class="ticket-row ${t.status==='closed'?'closed':''}"><div class="ticket-left"><span class="ticket-id">#${t.id}</span><span class="priority-tag ${t.priority}">${t.priority.toUpperCase()}</span><span class="ticket-subject">${escapeHtml(t.subject)}</span></div><div class="ticket-actions"><span class="status-pill ${t.status==='open'?'build':'live'}">${t.status==='open'?'OPEN':'CLOSED'}</span><button class="mini-btn" onclick="toggleTicket(${t.id})">${t.status==='open'?'Close':'Reopen'}</button></div></div>`).join('');}
function sortTickets(m){ticketSort=m;document.querySelectorAll('#ticket-sort .chip').forEach(c=>c.classList.remove('active'));document.querySelector('#ticket-sort .chip[data-sort="'+m+'"]').classList.add('active');renderTickets();}
function toggleTicket(id){const t=tickets.find(t=>t.id===id);if(!t)return;t.status=t.status==='open'?'closed':'open';renderTickets();showToast('Ticket #'+id+' marked '+t.status+'.');addNotification((t.status==='closed'?'Ticket resolved: ':'Ticket reopened: ')+t.subject);}
function addTicket(e){e.preventDefault();const input=document.getElementById('ticket-subject'),priority=document.getElementById('ticket-priority').value,subject=input.value.trim();if(!subject)return false;const id=Math.max(...tickets.map(t=>t.id),4400)+1;tickets.push({id,subject,status:'open',priority});input.value='';renderTickets();showToast('Ticket #'+id+' opened.');addNotification('New '+priority+'-priority ticket: '+subject);return false;}
function escapeHtml(s){const d=document.createElement('div');d.textContent=s;return d.innerHTML;}
let notifs=[{msg:'Deploy completed on staging environment',time:'2 hours ago'},{msg:'Ticket #4471 replied to by engineering',time:'Yesterday'}],unread=2;
function renderNotifs(){const l=document.getElementById('notif-list');if(notifs.length===0){l.innerHTML='<div class="empty-note" style="padding:1rem 1.1rem;">No notifications.</div>';return;}l.innerHTML=notifs.map(n=>`<div class="notif-row"><div class="ndot"></div><div>${escapeHtml(n.msg)}<div class="nt">${n.time}</div></div></div>`).join('');}
function toggleNotifs(){const dd=document.getElementById('notif-dropdown');dd.classList.toggle('open');if(dd.classList.contains('open')){unread=0;document.getElementById('notif-badge').textContent='';renderNotifs();}}
function addNotification(msg){notifs.unshift({msg,time:'Just now'});notifs=notifs.slice(0,8);unread++;const b=document.getElementById('notif-badge');b.textContent=unread;const bell=document.getElementById('notif-bell');bell.classList.remove('shake');void bell.offsetWidth;bell.classList.add('shake');if(document.getElementById('notif-dropdown').classList.contains('open'))renderNotifs();}
document.addEventListener('click',e=>{const w=document.querySelector('.notif-wrap');if(w&&!w.contains(e.target))document.getElementById('notif-dropdown').classList.remove('open');});
function highlight(text,query){if(!query)return escapeHtml(text);const idx=text.toLowerCase().indexOf(query.toLowerCase());if(idx===-1)return escapeHtml(text);return escapeHtml(text.slice(0,idx))+'<mark>'+escapeHtml(text.slice(idx,idx+query.length))+'</mark>'+escapeHtml(text.slice(idx+query.length));}
function handleDashSearch(query){const box=document.getElementById('search-results');query=query.trim();if(!query){box.style.display='none';box.innerHTML='';return;}const pn=['Inventory Platform Rebuild','Cloud Migration \u2014 Core API','Quarterly Security Audit','Managed Support Contract'];const ph=pn.filter(p=>p.toLowerCase().includes(query.toLowerCase())),th=tickets.filter(t=>t.subject.toLowerCase().includes(query.toLowerCase()));if(ph.length===0&&th.length===0){box.style.display='block';box.innerHTML='<h4>Search</h4><div class="empty-note">No matches.</div>';return;}let html='<h4>Search results</h4>';ph.forEach(p=>{html+='<div class="search-hit">'+highlight(p,query)+'<span>PROJECT</span></div>';});th.forEach(t=>{html+='<div class="search-hit">'+highlight(t.subject,query)+'<span>TICKET #'+t.id+'</span></div>';});box.innerHTML=html;box.style.display='block';}
function saveSettings(e){e.preventDefault();const name=document.getElementById('s-name').value.trim(),email=document.getElementById('s-email').value.trim();if(name)currentUser.name=name;if(email)currentUser.email=email;document.getElementById('user-pill-name').textContent=currentUser.name;document.getElementById('dash-welcome').textContent='Welcome back, '+currentUser.name.split(' ')[0];showToast('Settings saved.');addNotification('Account settings updated.');return false;}
function toggleFaq(btn){btn.closest('.faq-item').classList.toggle('open');}
function initReveal(){
  const obs = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if(e.isIntersecting) {
        e.target.classList.add('in');
        // If it has counters inside, animate them
        if(e.target.hasAttribute('data-count-to')) {
          triggerCounter(e.target);
        } else {
          e.target.querySelectorAll('[data-count-to]').forEach(triggerCounter);
        }
      }
    });
  }, { threshold: 0.15, rootMargin: "0px 0px -50px 0px" });
  
  document.querySelectorAll('.reveal, .reveal-up, .reveal-left, .reveal-right, .reveal-scale, .reveal-stagger').forEach(el => obs.observe(el));
}

function triggerCounter(el){
  if(el.classList.contains('counted')) return;
  el.classList.add('counted');
  const target = parseFloat(el.getAttribute('data-count-to'));
  const suffix = el.getAttribute('data-suffix') || '';
  const isDec = target % 1 !== 0;
  const duration = 1500;
  const start = performance.now();
  function tick(now){
    const p = Math.min((now - start) / duration, 1);
    const easeOutQuart = 1 - Math.pow(1 - p, 4);
    const v = target * easeOutQuart;
    el.textContent = (isDec ? v.toFixed(1) : Math.round(v)) + suffix;
    if(p < 1) requestAnimationFrame(tick);
    else el.textContent = target + suffix;
  }
  requestAnimationFrame(tick);
}

// 3D Tilt Effect
function initTilt() {
  document.querySelectorAll('.tilt-card').forEach(card => {
    card.addEventListener('mousemove', e => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const cx = rect.width / 2;
      const cy = rect.height / 2;
      const rotateX = ((y - cy) / cy) * -8; // Max 8 deg
      const rotateY = ((x - cx) / cx) * 8;
      
      card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.02, 1.02, 1.02)`;
    });
    
    card.addEventListener('mouseleave', () => {
      card.style.transform = `perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)`;
    });
  });
}
document.addEventListener('DOMContentLoaded', initTilt);

initReveal();

/* SLA Calculator */
function calcSLA(){
  const rev=parseInt(document.getElementById('sla-rev').value)||0;
  const hours=parseInt(document.getElementById('sla-hours').value)||0;
  const hourlyRevLoss=rev/730;
  const downtimeCost=Math.round(hourlyRevLoss*hours);
  const supportCost=38400;
  const savings=downtimeCost-supportCost;
  document.getElementById('sla-rev-display').textContent='$'+rev.toLocaleString();
  document.getElementById('sla-hours-display').textContent=hours+' hour'+(hours!==1?'s':'');
  document.getElementById('sla-downtime-cost').textContent='$'+downtimeCost.toLocaleString();
  document.getElementById('sla-support-cost').textContent='$'+supportCost.toLocaleString();
  document.getElementById('sla-savings').textContent=(savings>0?'+':'')+'$'+Math.abs(savings).toLocaleString();
  document.getElementById('sla-savings').style.color=savings>0?'var(--green)':'var(--rose)';
}
calcSLA();

/* Typewriter */
(function typewriter(){const words=['weight.','scale.','scrutiny.','downtime.','pressure.','load.'];const el=document.getElementById('type-word');if(!el)return;let wi=0,ci=0,del=false;function step(){const word=words[wi];if(!del){ci++;el.textContent=word.slice(0,ci);if(ci===word.length){del=true;setTimeout(step,1500);return;}}else{ci--;el.textContent=word.slice(0,ci);if(ci===0){del=false;wi=(wi+1)%words.length;}}setTimeout(step,del?50:82);}step();})();

/* Chat */
const chatReplies=[
  {keys:['price','cost','pricing','quote','budget'],reply:'Pricing starts with a fixed-cost Diagnostic ($4,800) so we understand your system before quoting build work. Build partnerships start from $18k/mo. Want details?'},
  {keys:['security','cyber','secure','breach','soc2','iso','hipaa'],reply:'Our security practice covers threat modeling, pen testing, SOC 2, ISO 27001, and HIPAA. Amara Toure leads it \u2014 OSCP & CISSP certified, former government CISO consultant.'},
  {keys:['cloud','aws','azure','gcp','infrastructure','kubernetes','terraform'],reply:'We run cloud architecture across AWS, Azure, and GCP. Advanced AWS Partner status, 12 AWS-certified engineers. What are you looking to build or migrate?'},
  {keys:['healthcare','nhs','hipaa','fhir','hl7','hospital'],reply:'Healthcare is one of our deepest practice areas. We hold NHS DSPT Advanced status and have integrated 12 hospital systems using HL7/FHIR. What are you working on?'},
  {keys:['fintech','finance','trading','bank','payment'],reply:'We build trading platforms, payment gateways, and compliance systems. FCA-regulated environments, sub-50ms latency requirements \u2014 we\'ve done it. Tell me more.'},
  {keys:['contact','talk','human','call','email','phone','speak'],reply:'Reach the team at hello@anchorpoint-systems.example, or go to the Contact page for a structured enquiry. UK: +44 (0)20 7946 0344. US: +1 (555) 019-2044.'},
  {keys:['hi','hello','hey','morning','afternoon'],reply:'Hey! What system are you looking to build, fix, or migrate?'},
  {keys:['project','build','develop','custom','software'],reply:'Custom software is our core practice. We start with a Diagnostic phase to understand your system before we build anything. Want to know how that works?'},
  {keys:['support','ticket','issue','bug','broken','down','outage'],reply:"If you're an existing client, log in and open a ticket \u2014 it routes to engineering immediately. If this is an emergency: +44 (0)20 7946 9911 (clients only)."},
  {keys:['process','how','methodology','sprint','agile'],reply:'We work in four stages: Diagnose \u2192 Architect \u2192 Build & Test \u2192 Operate. Two-week sprints, fortnightly demos \u2014 never slide decks. See the Process page for detail.'},
  {keys:['team','engineer','who','cv','job','hiring','career'],reply:'We hire senior engineers only \u2014 8+ years required, no juniors on client work. We have 7 open roles currently. See the Careers page or go to Contact to send a CV.'},
  {keys:['cert','iso','soc','certified','compliance','gdpr'],reply:"We hold ISO 27001, SOC 2 Type II, NHS DSPT Advanced, Cyber Essentials Plus, PCI DSS Level 1, and are AWS Advanced Partners. See the Certifications page for the full list."},
  {keys:['tech','stack','language','framework','technology'],reply:'We use Go, Rust, Python, TypeScript, .NET \u2014 whatever the problem calls for. Kubernetes, Kafka, PostgreSQL, and InfluxDB are workhorses. See the Tech Stack page for the full list.'},
];
function toggleChat(){const panel=document.getElementById('chat-panel'),fab=document.getElementById('chat-fab'),opening=!panel.classList.contains('open');if(opening){panel.classList.remove('open');void panel.offsetWidth;panel.classList.add('open');fab.style.display='none';document.getElementById('chat-input').focus();}else{panel.classList.remove('open');fab.style.display='flex';}}
function sendChat(e){e.preventDefault();const input=document.getElementById('chat-input'),text=input.value.trim();if(!text)return false;const body=document.getElementById('chat-body');const um=document.createElement('div');um.className='chat-msg user';um.textContent=text;body.appendChild(um);input.value='';body.scrollTop=body.scrollHeight;const typing=document.createElement('div');typing.className='chat-typing';typing.innerHTML='<span></span><span></span><span></span>';body.appendChild(typing);body.scrollTop=body.scrollHeight;const lower=text.toLowerCase(),match=chatReplies.find(r=>r.keys.some(k=>lower.includes(k))),replyText=match?match.reply:"Thanks \u2014 I've flagged that for the team. If it's urgent, call +44 (0)20 7946 0344.";setTimeout(()=>{typing.remove();const bm=document.createElement('div');bm.className='chat-msg bot';bm.textContent=replyText;body.appendChild(bm);body.scrollTop=body.scrollHeight;},900+Math.random()*700);return false;}

/* Particles */
(function initParticles(){const canvas=document.getElementById('bg-canvas'),ctx=canvas.getContext('2d');let w,h,particles,mouse={x:null,y:null};function resize(){w=canvas.width=window.innerWidth;h=canvas.height=window.innerHeight;const d=Math.min(80,Math.floor((w*h)/18000));particles=Array.from({length:d},()=>({x:Math.random()*w,y:Math.random()*h,vx:(Math.random()-.5)*.22,vy:(Math.random()-.5)*.22,r:Math.random()*1.4+.5,c:Math.random()>.7?'139,92,246':Math.random()>.5?'0,229,160':'245,158,11'}));}
window.addEventListener('resize',resize);window.addEventListener('mousemove',e=>{mouse.x=e.clientX;mouse.y=e.clientY;});window.addEventListener('mouseout',()=>{mouse.x=null;mouse.y=null;});resize();const LD=120;
function draw(){ctx.clearRect(0,0,w,h);particles.forEach(p=>{p.x+=p.vx;p.y+=p.vy;if(p.x<0||p.x>w)p.vx*=-1;if(p.y<0||p.y>h)p.vy*=-1;if(mouse.x!==null){const dx=p.x-mouse.x,dy=p.y-mouse.y,d=Math.sqrt(dx*dx+dy*dy);if(d<130){p.x+=dx/d*.35;p.y+=dy/d*.35;}}});for(let i=0;i<particles.length;i++){for(let j=i+1;j<particles.length;j++){const a=particles[i],b=particles[j],dx=a.x-b.x,dy=a.y-b.y,d=Math.sqrt(dx*dx+dy*dy);if(d<LD){ctx.strokeStyle=`rgba(0,229,160,${(1-d/LD)*.1})`;ctx.lineWidth=.7;ctx.beginPath();ctx.moveTo(a.x,a.y);ctx.lineTo(b.x,b.y);ctx.stroke();}}}particles.forEach(p=>{ctx.fillStyle=`rgba(${p.c},.5)`;ctx.beginPath();ctx.arc(p.x,p.y,p.r,0,Math.PI*2);ctx.fill();});}function loop(){draw();requestAnimationFrame(loop);}requestAnimationFrame(loop);})();

/* 3D Hero */
(function initHero3D(){const c=document.getElementById('hero-3d');if(!c||typeof THREE==='undefined')return;const w=c.clientWidth,h=c.clientHeight;const scene=new THREE.Scene(),camera=new THREE.PerspectiveCamera(45,w/h,.1,100);camera.position.set(0,0,5);const renderer=new THREE.WebGLRenderer({antialias:true,alpha:true});renderer.setSize(w,h);renderer.setPixelRatio(Math.min(devicePixelRatio,2));c.insertBefore(renderer.domElement,c.firstChild);const g1=new THREE.IcosahedronGeometry(1.6,1),m1=new THREE.MeshBasicMaterial({color:0x00E5A0,wireframe:true,transparent:true,opacity:.25}),mesh1=new THREE.Mesh(g1,m1);scene.add(mesh1);const g2=new THREE.IcosahedronGeometry(1.1,1),m2=new THREE.MeshBasicMaterial({color:0x8B5CF6,wireframe:true,transparent:true,opacity:.15}),mesh2=new THREE.Mesh(g2,m2);scene.add(mesh2);const pg=new THREE.BufferGeometry(),pts=[];for(let i=0;i<200;i++)pts.push((Math.random()-.5)*6,(Math.random()-.5)*6,(Math.random()-.5)*6);pg.setAttribute('position',new THREE.Float32BufferAttribute(pts,3));scene.add(new THREE.Points(pg,new THREE.PointsMaterial({color:0x00E5A0,size:.025,transparent:true,opacity:.4})));function animate(){requestAnimationFrame(animate);mesh1.rotation.x+=.003;mesh1.rotation.y+=.005;mesh2.rotation.x-=.004;mesh2.rotation.y-=.006;renderer.render(scene,camera);}animate();})();
