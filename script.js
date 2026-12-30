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
  document.querySelectorAll("[data-text]").forEach(el => el.textContent = p[el.dataset.text] ?? "");
  document.title = p.name + " | HR & Payroll Professional";
  document.querySelectorAll("[data-email]").forEach(a => a.href = "mailto:" + p.email);
  document.querySelectorAll("[data-resume]").forEach(a => a.href = p.resume);
  qs("#year").textContent = new Date().getFullYear();
  qs("#languages").textContent = "Languages: " + p.languages.join(" · ");
  ["metrics","experience-list","expertise-list","project-list","education-list","certification-list"].forEach(id => qs("#"+id).replaceChildren());
  p.metrics.forEach(m => {
    const d = element("div", null, "metric"); append(d,[element("strong",m.value),element("span",m.label)]); qs("#metrics").append(d);
  });
  p.experience.forEach(j => {
    const row=element("article",null,"job"); const title=element("div"); append(title,[element("h3",j.role),element("p",j.company,"job-company")]);
    append(row,[element("div",j.period,"job-period"),title,element("span",j.type,"tag")]); qs("#experience-list").append(row);
  });
  p.expertise.forEach(e=>{const card=element("article",null,"expert-card"); append(card,[skillIcon(e.icon),element("h3",e.title),element("p",e.detail)]); qs("#expertise-list").append(card);});
  p.projects.forEach(e=>{
    const card=element("article",null,"project"), head=element("div",null,"project-top"), body=element("div",null,"project-body"), tags=element("div",null,"tags");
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
  const nav=qs("#nav"), button=qs(".nav-toggle");
  button.addEventListener("click",()=>{const open=nav.classList.toggle("open");button.setAttribute("aria-expanded",String(open));});
  nav.querySelectorAll("a").forEach(a=>a.addEventListener("click",()=>{nav.classList.remove("open");button.setAttribute("aria-expanded","false");}));
})();
