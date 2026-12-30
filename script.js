(() => {
  "use strict";
  const p = window.PORTFOLIO;
  if (!p) return;
  const qs = (s) => document.querySelector(s);
  const element = (tag, text, cls) => {
    const el = document.createElement(tag);
    if (text !== undefined && text !== null) el.textContent = text;
    if (cls) el.className = cls;
    return el;
  };
  const append = (target, children) => children.forEach(x => target.append(x));
  const skillIcon = (name) => {
    const wrap = element("span",null,"skill-icon");
    wrap.setAttribute("aria-hidden","true");
    const svg = document.createElementNS("http://www.w3.org/2000/svg","svg");
    svg.setAttribute("viewBox","0 0 24 24");
    const use = document.createElementNS("http://www.w3.org/2000/svg","use");
    const valid = ["wallet","people","recruit","systems","shield","message","calendar"];
    use.setAttribute("href","#hr-"+(valid.includes(name)?name:"shield"));
    svg.append(use);wrap.append(svg);return wrap;
  };
  // Month-resolution dates from the resume. Merge overlapping ranges so a transition month is never double-counted.
  const monthNumber = (value) => {
    if(typeof value!=="string" || !/^\d{4}-(0[1-9]|1[0-2])$/.test(value)) return null;
    const [y,m]=value.split("-").map(Number); return y*12+m-1;
  };
  const nowMonth = () => {
    const parts = new Intl.DateTimeFormat("en-IN",{timeZone:"Asia/Kolkata",year:"numeric",month:"2-digit"}).formatToParts(new Date());
    return Number(parts.find(x=>x.type==="year").value)*12+Number(parts.find(x=>x.type==="month").value)-1;
  };
  const displayMonth = value => {
    const n=monthNumber(value); if(n===null)return "";
    return new Intl.DateTimeFormat("en-GB",{month:"short",year:"numeric",timeZone:"UTC"}).format(new Date(Date.UTC(Math.floor(n/12),n%12,1)));
  };
  const monthsLabel = n => {
    if(!Number.isFinite(n)||n<0)return "—";
    if(n===0)return "<1 mo";
    const y=Math.floor(n/12), m=n%12;
    return [y?y+" "+(y===1?"yr":"yrs"):"",m?m+" "+(m===1?"mo":"mos"):""].filter(Boolean).join(" ");
  };
  const spanFor = (j,asOf) => {
    const from=monthNumber(j.start), to=j.end?monthNumber(j.end):asOf;
    return from===null||to===null||from>asOf||to<from?null:[from,Math.min(to,asOf)];
  };
  const totalMonths = (jobs,asOf) => {
    const ranges=jobs.map(j=>spanFor(j,asOf)).filter(Boolean).sort((a,b)=>a[0]-b[0]);
    let total=0, start=null, end=null;
    for(const [a,b] of ranges){
      if(start===null){start=a;end=b;}
      else if(a<=end)end=Math.max(end,b);
      else {total+=end-start;start=a;end=b;}
    }
    return start===null?0:total+end-start;
  };
  const refreshExperience=()=>{
    const current=nowMonth(), starts=p.experience.map(j=>monthNumber(j.start)).filter(x=>x!==null);
    const startYear=starts.length?String(Math.floor(Math.min(...starts)/12)):"—";
    document.querySelectorAll("[data-total-experience]").forEach(el=>el.textContent=monthsLabel(totalMonths(p.experience,current)));
    document.querySelectorAll("[data-career-start]").forEach(el=>el.textContent=startYear);
    document.querySelectorAll("[data-career-range]").forEach(el=>el.textContent=startYear+" – Present");
    document.querySelectorAll("[data-tenure]").forEach(el=>{
      const j=p.experience[Number(el.dataset.tenure)], span=j&&spanFor(j,current);
      el.textContent=span?monthsLabel(span[1]-span[0]):"—";
    });
  };
  document.querySelectorAll("[data-text]").forEach(el => el.textContent = p[el.dataset.text] ?? "");
  document.title = p.name + " | HR & Payroll Professional";
  document.querySelectorAll("[data-email]").forEach(a => a.href = "mailto:" + p.email);
  document.querySelectorAll("[data-resume]").forEach(a => a.href = p.resume);
  qs("#year").textContent = new Date().getFullYear();
  qs("#languages").textContent = "Languages: " + p.languages.join(" · ");
  ["metrics","experience-list","expertise-list","project-list","education-list","certification-list"].forEach(id => qs("#"+id).replaceChildren());
  p.metrics.forEach(m => {
    const d = element("div", null, "metric"); const value=element("strong",m.value); if(m.kind==="experience")value.setAttribute("data-total-experience",""); append(d,[value,element("span",m.label)]); qs("#metrics").append(d);
  });
  p.experience.forEach((j,i) => {
    const row=element("article",null,"job"), title=element("div"), meta=element("div",null,"job-meta");
    let company;
    if(typeof j.url==="string" && /^https:\/\//i.test(j.url)){
      company=element("a",j.company+" ","job-company company-link"); company.href=j.url;company.target="_blank";company.rel="noopener noreferrer";
      const mark=element("span","↗","external-mark");mark.setAttribute("aria-hidden","true");company.append(mark);
    }else company=element("p",j.company,"job-company");
    append(title,[element("h3",j.role),company]);
    const tenure=element("span","—","tenure");tenure.setAttribute("data-tenure",String(i));
    append(meta,[element("span",j.type,"tag"),tenure]);
    const dates=j.start?displayMonth(j.start)+" – "+(j.end?displayMonth(j.end):"Present"):j.period;
    append(row,[element("div",dates,"job-period"),title,meta]); qs("#experience-list").append(row);
  });
  refreshExperience();
  // Keep the total current even if a visitor leaves the page open across a month boundary.
  window.setInterval(refreshExperience,60000);
  p.expertise.forEach(e=>{const card=element("article",null,"expert-card"); append(card,[skillIcon(e.icon),element("h3",e.title),element("p",e.detail)]); qs("#expertise-list").append(card);});
  p.projects.forEach(e=>{
    const card=element("article",null,e.feature?"project project-feature":"project"), head=element("div",null,"project-top"), body=element("div",null,"project-body"), tags=element("div",null,"tags");
    append(head,[element("p",e.context,"eyebrow"),element("h3",e.title)]); e.tags.forEach(t=>tags.append(element("span",t,"tag")));
    append(body,[element("p",e.detail),tags]); append(card,[head,body]); qs("#project-list").append(card);
  });
  p.education.forEach(e=>{const card=element("article",null,"credential"); append(card,[element("h4",e.degree),element("p",e.school),element("p",e.detail),element("p",e.period,"when")]); qs("#education-list").append(card);});
  p.certifications.forEach(e=>{const card=element("article",null,"credential"); append(card,[element("h4",e.name),element("p",[e.issuer,e.detail].filter(Boolean).join(" · "))]); if(e.certificate){const link=element("a","View certificate (PDF) ↗","credential-link");link.href=e.certificate;link.target="_blank";link.rel="noopener noreferrer";card.append(link);} qs("#certification-list").append(card);});
  document.querySelectorAll("[data-linkedin]").forEach(a=>{
    if(p.linkedin && /^https:\/\/(www\.)?linkedin\.com\//i.test(p.linkedin)){
      a.href=p.linkedin;a.hidden=false;a.target="_blank";a.rel="noopener noreferrer";
    } else a.hidden=true;
  });
  const dialog = qs("#keka-dialog"), openLink = qs("#keka-open");
  const kekaCerts = p.certifications.filter(c=>c.provider==="keka" || /keka/i.test(c.issuer || ""));
  qs("#keka-count").textContent = kekaCerts.length + (kekaCerts.length===1?" certificate":" certificates") + " · View collection";
  kekaCerts.forEach(e=>{
    const item=element("article",null,"dialog-certificate"), headline=element("h3",e.name), info=element("p",[e.issuer,e.detail].filter(Boolean).join(" · "));
    append(item,[headline,info]);
    if(e.certificate){const link=element("a","Open certificate PDF ↗","btn primary");link.href=e.certificate;link.target="_blank";link.rel="noopener noreferrer";item.append(link);}
    qs("#keka-certificate-list").append(item);
  });
  if(dialog && typeof dialog.showModal==="function"){
    openLink.addEventListener("click",e=>{e.preventDefault();dialog.showModal();});
    qs(".dialog-close").addEventListener("click",()=>dialog.close());
    dialog.addEventListener("click",e=>{if(e.target===dialog)dialog.close();});
    dialog.addEventListener("close",()=>openLink.focus());
  }
  if("IntersectionObserver" in window && !window.matchMedia("(prefers-reduced-motion: reduce)").matches){
    const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{
      if(entry.isIntersecting){entry.target.classList.add("revealed");observer.unobserve(entry.target);}
    }),{threshold:0.12});
    document.querySelectorAll(".section").forEach(section=>observer.observe(section));
  }
  const motion=qs("#motion-toggle"), root=document.documentElement;
  const motionPreference=window.matchMedia("(prefers-reduced-motion: reduce)");
  let manualMotion=null;
  const syncMotion=()=>{
    const off=manualMotion===null?motionPreference.matches:!manualMotion;
    root.dataset.motion=off?"off":"on";
    motion.textContent=off?"Play motion":"Pause motion";
    motion.setAttribute("aria-pressed",String(off));
  };
  syncMotion();
  motion.addEventListener("click",()=>{manualMotion=root.dataset.motion==="off";syncMotion();});
  if(typeof motionPreference.addEventListener==="function")motionPreference.addEventListener("change",syncMotion);
  const nav=qs("#nav"), button=qs(".nav-toggle");
  button.addEventListener("click",()=>{const open=nav.classList.toggle("open");button.setAttribute("aria-expanded",String(open));});
  nav.querySelectorAll("a").forEach(a=>a.addEventListener("click",()=>{nav.classList.remove("open");button.setAttribute("aria-expanded","false");}));
})();
