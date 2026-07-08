import { useState, useRef, useEffect } from "react";

const NAVY  = "#0D1B3E";
const TEAL  = "#1A9E8F";
const AMBER = "#F4A623";
const RUST  = "#C0392B";
const GREEN = "#1A6B3A";
const GREY  = "#F0F4F8";
const WHITE = "#FFFFFF";
const MID   = "#64748B";

function TASSLogo({ size = "md", theme = "light" }) {
  const scales = { sm:{the:9,main:18,sub:16,tag:9,rW:16,rH:1.5,gap:2}, md:{the:11,main:24,sub:22,tag:11,rW:22,rH:2,gap:3}, lg:{the:14,main:32,sub:29,tag:13,rW:28,rH:2,gap:4} };
  const s = scales[size] || scales.md;
  const navy = theme === "dark" ? "#fff" : NAVY;
  const tag  = theme === "dark" ? "rgba(255,255,255,0.5)" : "#6B7FA3";
  const tagB = theme === "dark" ? "rgba(255,255,255,0.75)" : "#3D4F6B";
  return (
    <div style={{display:"inline-flex",flexDirection:"column",alignItems:"center",gap:s.gap,userSelect:"none"}}>
      <div style={{display:"flex",alignItems:"center",gap:7}}>
        <div style={{width:s.rW,height:s.rH,background:TEAL,borderRadius:99}}/>
        <span style={{color:TEAL,fontSize:s.the,fontWeight:800,letterSpacing:"0.25em",textTransform:"uppercase",lineHeight:1}}>THE</span>
        <div style={{width:s.rW,height:s.rH,background:TEAL,borderRadius:99}}/>
      </div>
      <div style={{color:navy,fontSize:s.main,fontWeight:900,letterSpacing:"-0.01em",textTransform:"uppercase",lineHeight:1,marginTop:-1}}>APPRENTICESHIP</div>
      <div style={{color:TEAL,fontSize:s.sub,fontWeight:900,letterSpacing:"-0.01em",textTransform:"uppercase",lineHeight:1,marginTop:-3}}>SUCCESS SYSTEM™</div>
      <div style={{width:"70%",height:s.rH,background:TEAL,borderRadius:99}}/>
      <div style={{color:tag,fontSize:s.tag,letterSpacing:"0.16em",textTransform:"uppercase",fontWeight:400,marginTop:1}}>
        Stop Guessing.{" "}<strong style={{fontWeight:800,color:tagB}}>Start Securing.</strong>
      </div>
    </div>
  );
}

const TABS = [
  {id:"home",     icon:"🏠", label:"Home"},
  {id:"mindset",  icon:"🧠", label:"Mindset"},
  {id:"sections", icon:"📋", label:"Sections"},
  {id:"cohorts",  icon:"👤", label:"Cohorts"},
  {id:"sectors",  icon:"🏗️",  label:"Sectors"},
  {id:"examples", icon:"📄", label:"Examples"},
  {id:"builder",  icon:"✍️",  label:"Builder"},
  {id:"review",   icon:"🤖", label:"Review"},
];

function PageHeader({icon,title,subtitle}){
  return (
    <div style={{marginBottom:24}}>
      <div style={{display:"flex",alignItems:"center",gap:10,marginBottom:6}}>
        <span style={{fontSize:22}}>{icon}</span>
        <h2 style={{color:NAVY,fontSize:20,fontWeight:900,margin:0,letterSpacing:"-0.02em"}}>{title}</h2>
      </div>
      <div style={{height:3,width:40,background:AMBER,borderRadius:2,marginBottom:8}}/>
      {subtitle && <p style={{color:MID,fontSize:13,lineHeight:1.6,margin:0}}>{subtitle}</p>}
    </div>
  );
}

function Card({children,style={}}){
  return <div style={{background:WHITE,border:"1px solid #E2E8F0",borderRadius:12,padding:16,marginBottom:12,boxShadow:"0 1px 4px rgba(0,0,0,0.04)",...style}}>{children}</div>;
}

function Pill({label,color=TEAL}){
  return <span style={{background:color+"18",color:color,border:`1px solid ${color}30`,borderRadius:99,padding:"2px 10px",fontSize:11,fontWeight:700,letterSpacing:0.3,display:"inline-block",marginBottom:4}}>{label}</span>;
}

function InfoBox({text,type="tip"}){
  const styles = {
    tip:    {bg:"#FFFBEB",border:AMBER,col:"#92400E"},
    info:   {bg:"#EFF6FF",border:TEAL, col:"#1A5276"},
    success:{bg:"#F0FDF4",border:GREEN,col:"#14532D"},
    warning:{bg:"#FEF2F2",border:RUST, col:"#7F1D1D"},
  };
  const s = styles[type] || styles.tip;
  return (
    <div style={{background:s.bg,borderLeft:`4px solid ${s.border}`,borderRadius:8,padding:"10px 13px",marginBottom:14}}>
      <p style={{color:s.col,fontSize:13,lineHeight:1.65,margin:0}}>{text}</p>
    </div>
  );
}

function Accordion({items,accentColor=TEAL}){
  const [open,setOpen] = useState(null);
  return (
    <div>
      {items.map((item,i) => (
        <div key={i} style={{background:WHITE,border:`1px solid ${open===i?accentColor:"#E2E8F0"}`,borderRadius:10,overflow:"hidden",marginBottom:8,boxShadow:"0 1px 3px rgba(0,0,0,0.04)"}}>
          <button onClick={()=>setOpen(open===i?null:i)} style={{width:"100%",background:"none",border:"none",padding:"13px 15px",display:"flex",justifyContent:"space-between",alignItems:"center",cursor:"pointer",fontFamily:"inherit"}}>
            <span style={{color:NAVY,fontWeight:700,fontSize:14,textAlign:"left"}}>{item.title}</span>
            <span style={{color:accentColor,fontSize:18,flexShrink:0}}>{open===i?"−":"+"}</span>
          </button>
          {open===i && (
            <div style={{padding:"0 15px 15px",borderTop:"1px solid #F0F4F8"}}>
              <div style={{paddingTop:12}}>
                {typeof item.content === "string"
                  ? <p style={{color:"#444",fontSize:13,lineHeight:1.75,margin:0,whiteSpace:"pre-line"}}>{item.content}</p>
                  : item.content}
              </div>
            </div>
          )}
        </div>
      ))}
    </div>
  );
}

function ExampleToggle({weak,strong,weakLabel="✗ Weak",strongLabel="✓ Strong"}){
  const [show,setShow] = useState(null);
  return (
    <div>
      <div style={{display:"flex",gap:8,marginBottom:10}}>
        <button onClick={()=>setShow(show==="weak"?null:"weak")} style={{flex:1,padding:"9px 8px",background:show==="weak"?RUST:WHITE,border:`2px solid ${RUST}`,color:show==="weak"?WHITE:RUST,borderRadius:8,fontWeight:700,fontSize:12,cursor:"pointer",fontFamily:"inherit",textTransform:"uppercase",letterSpacing:0.3}}>
          {show==="weak"?"Hide":weakLabel}
        </button>
        <button onClick={()=>setShow(show==="strong"?null:"strong")} style={{flex:1,padding:"9px 8px",background:show==="strong"?GREEN:WHITE,border:`2px solid ${GREEN}`,color:show==="strong"?WHITE:GREEN,borderRadius:8,fontWeight:700,fontSize:12,cursor:"pointer",fontFamily:"inherit",textTransform:"uppercase",letterSpacing:0.3}}>
          {show==="strong"?"Hide":strongLabel}
        </button>
      </div>
      {show==="weak" && (
        <div style={{background:"#FEF2F2",borderLeft:`3px solid ${RUST}`,borderRadius:8,padding:"12px 14px",marginBottom:8}}>
          <p style={{color:RUST,fontWeight:700,fontSize:11,textTransform:"uppercase",margin:"0 0 6px",letterSpacing:0.5}}>Weak — vague, no evidence</p>
          <p style={{color:"#7F1D1D",fontSize:13,lineHeight:1.7,margin:0,fontStyle:"italic"}}>{weak}</p>
        </div>
      )}
      {show==="strong" && (
        <div style={{background:"#F0FDF4",borderLeft:`3px solid ${GREEN}`,borderRadius:8,padding:"12px 14px",marginBottom:8}}>
          <p style={{color:GREEN,fontWeight:700,fontSize:11,textTransform:"uppercase",margin:"0 0 6px",letterSpacing:0.5}}>Strong — specific, evidenced, tailored</p>
          <p style={{color:"#14532D",fontSize:13,lineHeight:1.75,margin:0,whiteSpace:"pre-line"}}>{strong}</p>
        </div>
      )}
    </div>
  );
}

function Progress({value,max,color=TEAL}){
  return (
    <div style={{background:"#E2E8F0",borderRadius:99,height:6,marginTop:4}}>
      <div style={{background:color,height:6,borderRadius:99,width:`${Math.round((value/max)*100)}%`,transition:"width 0.3s"}}/>
    </div>
  );
}

function NavTabBar({options,active,onSelect}){
  return (
    <div style={{display:"flex",flexWrap:"wrap",gap:6,marginBottom:14}}>
      {options.map((opt,i) => {
        const id = typeof opt === "object" ? opt.id : opt;
        const label = typeof opt === "object" ? opt.label : opt;
        const isActive = active === id;
        return (
          <button key={i} onClick={()=>onSelect(id)} style={{background:isActive?NAVY:WHITE,color:isActive?WHITE:MID,border:`1px solid ${isActive?NAVY:"#E2E8F0"}`,borderRadius:20,padding:"6px 12px",fontSize:11,fontWeight:isActive?800:400,cursor:"pointer",fontFamily:"inherit",textTransform:"uppercase",letterSpacing:0.3,whiteSpace:"nowrap"}}>
            {label}
          </button>
        );
      })}
    </div>
  );
}

// ─── HOME ─────────────────────────────────────────────────────────────────────
function HomeModule({setTab}){
  const cards = [
    {id:"mindset",  icon:"🧠", title:"CV Mindset",        desc:"Why a CV exists, what it must do, and the tailoring principle"},
    {id:"sections", icon:"📋", title:"Sections Guide",    desc:"Every CV section — what to include and how to write it"},
    {id:"cohorts",  icon:"👤", title:"Cohort Strategies", desc:"School leaver, graduate, career changer — tailored advice"},
    {id:"sectors",  icon:"🏗️",  title:"Sector Tips",       desc:"Engineering, construction, IT, care, business and more"},
    {id:"examples", icon:"📄", title:"Full CV Examples",  desc:"Four complete annotated CVs — read, compare and copy"},
    {id:"builder",  icon:"✍️",  title:"Section Builder",  desc:"Draft each section with guided prompts and questions"},
    {id:"review",   icon:"🤖", title:"AI CV Review",      desc:"Paste your draft — get expert line-by-line feedback"},
  ];
  return (
    <div>
      <div style={{background:`linear-gradient(135deg, ${NAVY} 0%, #1A3060 100%)`,borderRadius:14,padding:"32px 20px 20px",display:"flex",flexDirection:"column",alignItems:"center",gap:12,marginBottom:20}}>
        <TASSLogo size="lg" theme="dark"/>
        <a href="https://theapprenticeshipsuccesssystem.co.uk"
          style={{display:"flex",alignItems:"center",gap:6,textDecoration:"none",background:"rgba(255,255,255,0.1)",border:"1px solid rgba(255,255,255,0.2)",borderRadius:99,padding:"5px 14px"}}>
          <span style={{fontSize:12}}>🏠</span>
          <span style={{color:"rgba(255,255,255,0.8)",fontSize:11,fontWeight:700,letterSpacing:"0.05em"}}>All Modules</span>
        </a>
      </div>
      <Card style={{borderLeft:`4px solid ${AMBER}`,background:"#FFFBEB"}}>
        <p style={{color:"#666",fontSize:11,fontWeight:700,textTransform:"uppercase",letterSpacing:0.5,margin:"0 0 4px"}}>CV Builder</p>
        <p style={{color:NAVY,fontSize:14,lineHeight:1.7,margin:0}}>Your CV is a <strong>marketing document</strong>, not a list of facts. Its only job is to win you an interview. This module walks you through every section, every cohort, every sector — then helps you build and review your own draft with AI feedback.</p>
      </Card>
      <Card style={{borderLeft:`4px solid ${TEAL}`,background:"#EFF6FF",marginBottom:20}}>
        <p style={{color:"#1A5276",fontWeight:700,fontSize:13,margin:"0 0 4px",textTransform:"uppercase",letterSpacing:0.5}}>How to use this module</p>
        <p style={{color:"#1A5276",fontSize:13,lineHeight:1.65,margin:0}}>Start with <strong>Mindset</strong>. Read <strong>Sections Guide</strong> for the full framework. Jump to your <strong>Cohort</strong> for specific advice. Use the <strong>Builder</strong> to draft each section. Paste into <strong>AI Review</strong> for personalised feedback.</p>
      </Card>
      <p style={{color:NAVY,fontWeight:800,fontSize:12,textTransform:"uppercase",letterSpacing:0.5,margin:"0 0 12px"}}>Choose a module</p>
      <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:10,marginBottom:24}}>
        {cards.map((c,i) => (
          <button key={i} onClick={()=>setTab(c.id)} style={{background:WHITE,border:"1px solid #E2E8F0",borderRadius:12,padding:"14px 12px",textAlign:"left",cursor:"pointer",fontFamily:"inherit",boxShadow:"0 1px 4px rgba(0,0,0,0.04)"}}
            onMouseEnter={e=>e.currentTarget.style.borderColor=AMBER}
            onMouseLeave={e=>e.currentTarget.style.borderColor="#E2E8F0"}>
            <div style={{fontSize:20,marginBottom:6}}>{c.icon}</div>
            <p style={{color:NAVY,fontWeight:700,fontSize:13,margin:"0 0 3px",lineHeight:1.3}}>{c.title}</p>
            <p style={{color:MID,fontSize:11,lineHeight:1.4,margin:0}}>{c.desc}</p>
          </button>
        ))}
      </div>
      <div style={{textAlign:"center",color:"#AAA",fontSize:11,paddingBottom:8}}>
        <strong style={{color:TEAL}}>The Apprenticeship Success System™</strong> · tass.scot
      </div>
    </div>
  );
}

// ─── MINDSET ──────────────────────────────────────────────────────────────────
function MindsetModule(){
  return (
    <div>
      <PageHeader icon="🧠" title="CV Mindset" subtitle="Before you write a single word, understand what a CV is actually for."/>
      <Card style={{borderLeft:`4px solid ${AMBER}`,background:"#FFFBEB"}}>
        <p style={{color:"#92400E",fontWeight:800,fontSize:15,margin:"0 0 6px"}}>The one rule that overrides everything else</p>
        <p style={{color:"#92400E",fontSize:14,lineHeight:1.7,margin:0}}>Your CV has exactly one job: <strong>to win an interview</strong>. Not to document your life. Not to be comprehensive. Every word that does not help you win an interview should be removed.</p>
      </Card>
      <Accordion accentColor={TEAL} items={[
        {title:"What a CV is — and is not", content:"A CV is a marketing document. You are the product. The employer is the buyer. The interview is the sale.\n\nIt is not a biography. It is not a record of everything you have ever done. It is a carefully selected, tailored argument that you are the right person for this specific role.\n\nThis means two things:\n• Relevance is everything. Irrelevant detail does not just fail to help — it actively dilutes your impact.\n• A generic CV sent to many employers is worth less than a tailored CV sent to one."},
        {title:"The tailoring principle", content:"Every application deserves its own version of your CV. That does not mean rewriting it from scratch — it means adjusting the profile, the skills section, and any bullets that can be made more relevant to the specific role.\n\nHow to tailor:\n1. Read the job description carefully. Highlight every skill, quality and responsibility mentioned.\n2. Check your CV against that list. Mirror the exact language where honest.\n3. Move the most relevant content to the top of each section.\n4. Remove or shrink anything unrelated.\n\nSending five well-crafted, tailored CVs will always outperform sending fifty generic ones."},
        {title:"Keywords and ATS screening", content:"Most large employers run CVs through an Applicant Tracking System (ATS) before a human reads them. The ATS scans for keywords from the job description.\n\nIf your CV does not contain those keywords, it may be filtered out before anyone sees it — no matter how good your experience is.\n\nWhat to do:\n• Take exact phrases from the job advert and use them verbatim in your CV.\n• Avoid fancy tables, columns or graphics if applying through a large portal — ATS systems often cannot read them.\n• Use a simple, clean layout for any application going through an online portal."},
        {title:"The living document principle", content:"Your CV should never be finished. It should be a living document that you:\n• Update after every new experience, job, course or achievement\n• Refine after every application based on what did and did not get responses\n• Trim and adjust for each specific application\n\nKeep a master CV that contains everything — every role, every skill, every achievement. Then create a trimmed, tailored version for each application by removing what is not relevant.\n\nThe master CV gives you a full inventory to draw from. The tailored version is what you actually send."},
        {title:"What employers really look for", content:"Regardless of sector, most apprenticeship employers are looking for the same core things:\n\n1. Reliability — will you turn up, on time, every day?\n2. Attitude — are you motivated to learn, not just looking for any job?\n3. Communication — can you express yourself clearly in writing and speech?\n4. Relevant potential — do you have the foundation to develop in this role?\n\nYour CV must provide evidence for all four — not just claim them. Anyone can write 'reliable and hardworking.' Show it instead: 'Attended 100% of shifts over 18 months at RetailCo, including covering additional shifts at short notice on six occasions.'"},
        {title:"The CAR formula for experience bullets", content:"Every bullet point in your experience section should follow this structure:\n\nContext — what was the situation?\nAction — what did YOU specifically do? (use 'I', not 'we')\nResult — what was the outcome? Quantify if possible.\n\nExamples:\n\nWeak: Helped with customer service.\n\nStrong: Resolved an average of 12 customer complaints per shift in a busy retail environment, reducing escalations to management by 30% through active listening and clear communication.\n\nWeak: Worked in a team on a project.\n\nStrong: Led a 4-person team through a 6-week school enterprise project, coordinating task allocation and managing a £100 budget — project shortlisted for regional competition."},
      ]}/>
      <InfoBox text="Top tip: Before writing your CV, answer this question: What can I offer this specific employer that makes me right for this specific role? Your CV should answer that question from the first line." type="tip"/>
    </div>
  );
}

// ─── SECTIONS ─────────────────────────────────────────────────────────────────
const SECTIONS_DATA = [
  {num:"1",title:"Personal Details",pill:"Header",
   what:"Name (as the main heading), phone number, professional email, town/city, LinkedIn or portfolio URL if relevant.",
   howTo:"Keep it clean and simple. Your name should be the largest text on the page. Do not include date of birth, photo, nationality or marital status — none of these are required and some can introduce unconscious bias.",
   tip:"Use a professional email — firstname.lastname@email.com. Never use a nickname, pet name or casual username. joe.smith@gmail.com is professional. joeyboy99@hotmail.com is not. Recruiters notice and it creates an immediate negative impression.",
   weak:null,strong:null},
  {num:"2",title:"Profile",pill:"Summary",
   what:"3–4 sentences (100–150 words) at the very top of your CV that answer: Who are you? What do you offer? What do you want?",
   howTo:"Write it last — after you have drafted everything else, you will know what to highlight. Use active language. Mirror specific words from the job advert. Avoid clichés like 'hardworking', 'team player' or 'good communicator' unless you immediately evidence them.\n\nStructure: [Who you are + your strongest relevant quality] + [specific evidence] + [what you want from this role or employer].",
   tip:"This is the first thing a recruiter reads. If it is generic, they will skim the rest. If it is specific and evidenced, they will read carefully.",
   weak:"I am a hardworking and motivated individual looking for an apprenticeship. I am a good team player and I enjoy learning new things. I believe I would be a great addition to your team.",
   strong:"Ambitious 17-year-old with a genuine passion for engineering, developed through two years of robotics club and a STEM summer school at Glasgow Caledonian University. Achieved A grades in National 5 Maths and Physics and have a basic understanding of CAD software through self-directed learning. Looking to apply my analytical approach and enthusiasm for problem-solving in a structured engineering apprenticeship with a company that invests in developing its people."},
  {num:"3",title:"Skills",pill:"Skills",
   what:"6–8 bullet points of skills directly relevant to the specific role — a mix of technical and soft skills.",
   howTo:"Start each bullet with the skill name, then give context or evidence in a short phrase.\n\nSource your skills from: the job advert, your education, hobbies, work experience, and voluntary roles.\n\nInclude both hard skills (software, tools, technical knowledge) and soft skills (communication, organisation, reliability).",
   tip:"This section is often scanned by ATS before a human reads it. Use exact phrases from the job description. If the advert says 'excellent customer service skills', use that exact phrase.",
   weak:"Good communication. Team player. Hard working. Fast learner. IT skills.",
   strong:"Customer service: handled 80+ transactions daily in a busy retail environment, resolving queries and complaints calmly and efficiently\nNumeracy: A grade in National 5 Mathematics; confident with measurement, percentages and basic data analysis\nCommunication: presented school enterprise project to a panel of 3 local business owners; received commendation for clarity\nIT: proficient in Microsoft Word, Excel and Google Workspace; basic HTML from online course (2024)\nOrganisation: managed weekly volunteering rota for 12 people at local food bank for 8 months\nReliability: 100% attendance record in Year 5 and 6; recognised in school report for punctuality"},
  {num:"4",title:"Education & Qualifications",pill:"Education",
   what:"Formal qualifications in reverse-chronological order. Include school, college, university, apprenticeships, short courses and certifications.",
   howTo:"Format: Institution name, dates, qualifications and grades.\n\nHighlight relevance — list subjects directly applicable to the role. If you have limited qualifications, emphasise ongoing learning, expected grades, or relevant modules.\n\nShort courses count — food hygiene, first aid, coding certificates. These show initiative.",
   tip:"If your grades are average, reframe rather than hide. 'Improved my Maths grade from C to B in S5 through extra evening classes' is far more compelling than simply listing a B.",
   weak:null,strong:null},
  {num:"5",title:"Work Experience",pill:"Experience",
   what:"Paid jobs, unpaid placements, internships, voluntary roles. Include dates, employer, job title, and bullet-pointed achievements.",
   howTo:"Use the CAR formula for each bullet:\n• Context — what was the situation?\n• Action — what did YOU specifically do? (use 'I', not 'we')\n• Result — what was the outcome? Quantify if possible.\n\nStart every bullet with a strong action verb: managed, delivered, developed, resolved, organised, trained, reduced, increased.\n\nTranslate unrelated roles — a retail job shows customer service, numeracy, reliability.",
   tip:"Dig deep. Young carers, sports captains, event organisers — all of these count as experience. Talk to parents, coaches or teachers about roles you might have forgotten.",
   weak:"I worked at Tesco. I served customers and helped with stock. I learned a lot from this experience.",
   strong:"Sales Assistant, Tesco Express — Glasgow (June 2023–present)\n• Served 60–80 customers per shift in a fast-paced convenience environment, resolving queries and handling complaints calmly\n• Trained two new colleagues in till operation and store procedures, reducing their onboarding time by an estimated 30%\n• Identified and reported a stock discrepancy that had been causing daily losses; issue was resolved within 48 hours\n• Maintained 100% attendance and never required cover for a shift across 14 months of employment"},
  {num:"6",title:"Achievements & Extras",pill:"Achievements",
   what:"Awards, competitions, projects, volunteering, community involvement, self-directed learning, DofE, Young Enterprise, sports captaincy.",
   howTo:"Frame every item as an achievement with a skill or outcome, not just a list of things you did.\n\nInclude: formal awards, sports leadership, community or charity work, competitions, personal projects, online courses, and any caring responsibilities that demonstrate maturity.",
   tip:"Even everyday activities can impress if framed correctly. 'Captain of school football team — led weekly training sessions for 16 players, coordinated fixtures with 4 other schools, managed kit budget of £200' is exceptional.",
   weak:null,strong:null},
  {num:"7",title:"Interests & Strengths",pill:"Interests",
   what:"2–4 interests that reinforce your skills or demonstrate relevant character traits. Not a list of generic hobbies.",
   howTo:"Every interest should answer: what does this tell the employer about me?\n\nBad: 'I enjoy reading and socialising.'\nGood: 'Founder of a 30-person book club at school — developed event organisation and discussion facilitation skills.'\n\nLink interests to evidence: team sports → teamwork; music → practice and precision; coding projects → technical curiosity.",
   tip:"Less is more. Two well-explained interests are worth ten generic ones. If an interest does not add value to your application, remove it.",
   weak:null,strong:null},
  {num:"8",title:"References",pill:"References",
   what:"Either 'References available on request' or two named referees (name, job title, employer, contact details).",
   howTo:"For most applications, 'References available on request' is sufficient and saves space for content that sells you.\n\nIf you do list referees, always ask their permission first and brief them on the role and what you would like them to highlight.\n\nGood referees: teachers, managers, coaches, community leaders who know your work ethic personally.",
   tip:"Brief your referees before you list them. Send them a copy of the job description and your CV. A prepared referee gives a far stronger reference than one who is contacted cold.",
   weak:null,strong:null},
];

function SectionsModule(){
  const [active,setActive] = useState(0);
  const s = SECTIONS_DATA[active];
  return (
    <div>
      <PageHeader icon="📋" title="Sections Guide" subtitle="Every section of a UK apprenticeship CV — what to include, how to write it, and what to avoid."/>
      <InfoBox text="A strong CV follows a clear structure. Read each section guide before drafting, then use the Builder tab to write your own version." type="info"/>
      <NavTabBar options={SECTIONS_DATA.map((sec,i)=>({id:i,label:`${sec.num}. ${sec.title.split(" ")[0]}`}))} active={active} onSelect={setActive}/>
      <Card>
        <div style={{display:"flex",alignItems:"center",gap:10,marginBottom:12}}>
          <div style={{background:NAVY,color:WHITE,width:28,height:28,borderRadius:6,display:"flex",alignItems:"center",justifyContent:"center",fontWeight:900,fontSize:14,flexShrink:0}}>{s.num}</div>
          <p style={{color:NAVY,fontWeight:800,fontSize:16,margin:0}}>{s.title}</p>
          <div style={{marginLeft:"auto"}}><Pill label={s.pill}/></div>
        </div>
        <div style={{borderTop:"1px solid #F0F4F8",paddingTop:14}}>
          <p style={{color:TEAL,fontSize:11,fontWeight:700,textTransform:"uppercase",letterSpacing:0.5,margin:"0 0 4px"}}>What to include</p>
          <p style={{color:"#444",fontSize:13,lineHeight:1.7,margin:"0 0 14px"}}>{s.what}</p>
          <p style={{color:TEAL,fontSize:11,fontWeight:700,textTransform:"uppercase",letterSpacing:0.5,margin:"0 0 4px"}}>How to write it</p>
          <p style={{color:"#444",fontSize:13,lineHeight:1.7,margin:"0 0 14px",whiteSpace:"pre-line"}}>{s.howTo}</p>
          <div style={{background:"#FFFBEB",borderLeft:`3px solid ${AMBER}`,borderRadius:8,padding:"9px 12px",marginBottom:s.weak?14:0}}>
            <p style={{color:"#92400E",fontSize:13,lineHeight:1.6,margin:0}}>💡 <strong>Top tip:</strong> {s.tip}</p>
          </div>
          {s.weak && <ExampleToggle weak={s.weak} strong={s.strong}/>}
        </div>
      </Card>
      <div style={{display:"flex",gap:10}}>
        {active > 0 && <button onClick={()=>setActive(a=>a-1)} style={{flex:1,padding:12,background:WHITE,border:"1px solid #E2E8F0",color:NAVY,borderRadius:8,fontWeight:700,cursor:"pointer",fontFamily:"inherit",fontSize:14}}>← Previous</button>}
        {active < SECTIONS_DATA.length-1 && <button onClick={()=>setActive(a=>a+1)} style={{flex:1,padding:12,background:AMBER,border:"none",color:NAVY,borderRadius:8,fontWeight:800,cursor:"pointer",fontFamily:"inherit",fontSize:14}}>Next section →</button>}
      </div>
    </div>
  );
}

// ─── COHORTS ──────────────────────────────────────────────────────────────────
const COHORTS = [
  {id:"school",label:"School Leaver",age:"16–18",icon:"🎒",
   challenge:"Little or no formal work history. Limited qualifications. Competing against others with similar backgrounds.",
   approach:"Sell potential, attitude and character. Fill experience gaps with extracurricular activities, group projects, responsibilities at home and voluntary work. Employers know you are 16 — they are hiring for trainability.",
   sections:[
     {title:"Personal Profile",content:"Lead with your eagerness and specific interest in the sector. Name one or two concrete things that show you have actually thought about the career.\n\nExample: 'Ambitious school-leaver with a genuine passion for construction, developed through two years of weekend volunteering on a family building project and a week of work experience at Robertson Construction in S5. Strong teamwork and problem-solving skills built through competitive football and a school enterprise project that raised £400 for a local charity. Seeking a carpentry apprenticeship to turn practical enthusiasm into a qualified trade.'"},
     {title:"Skills",content:"Emphasise adaptability, learning speed and digital literacy alongside any sector-relevant technical knowledge.\n\nFrame school skills professionally:\n• 'Numeracy: A grade National 5 Maths; confident with measurements, ratios and basic calculations'\n• 'Communication: presented to a panel of 5 teachers and 2 local employers at school enterprise showcase'\n• 'Teamwork: captained school football team for 2 years, coordinating 14 players and liaising with opposing clubs'"},
     {title:"Experience",content:"Include everything. Part-time jobs (babysitting, paper rounds), school placements, voluntary work, clubs and sports roles.\n\nFor each, use the CAR formula and start with an action verb:\n\n'Team Leader, School Enterprise Project (Oct–Dec 2023)\n• Coordinated a team of 6 students to develop and pitch a product concept to local businesses\n• Managed a £100 budget, keeping spending 15% under target\n• Presented to a panel of 4 employers; project shortlisted for regional competition'\n\nIf you have genuinely no experience, use a Skills and Responsibilities section. Frame responsibilities as if they were roles."},
     {title:"Education",content:"List expected or achieved grades. Highlight relevant subjects.\n\nIf grades are low, reframe rather than hide:\n• Show improvement: 'Improved Maths from C to B in S5 through additional evening study'\n• Show commitment: 'Currently studying Level 2 Construction at college alongside S6'\n• List relevant modules rather than just the overall grade"},
     {title:"Common mistakes",content:"• Leaving sections blank instead of filling with extracurricular content\n• Using 'we' instead of 'I' — you are being assessed as an individual\n• Listing activities without explaining what you did or learned\n• Sending a generic CV without tailoring the profile or skills\n• Not including voluntary or informal experience because it feels too casual"},
   ],
   weak:"I am 17 and I am applying for an apprenticeship. I don't have much experience but I am a hard worker and a quick learner. I enjoy working with people and I think I would be good at this job.",
   strong:"Motivated 17-year-old with a strong practical interest in electrical installation, developed through building my own PC, completing a free introductory electrics course on Skillshare, and shadowing a self-employed electrician for two days during S5 work experience week. Achieved A grades in National 5 Maths and Physics, providing a solid technical foundation. Demonstrated reliability through 14 months of Saturday morning work at a local hardware store — 100% attendance, frequently asked to train new colleagues. Looking to apply my technical curiosity and strong work ethic in a SELECT-registered electrical apprenticeship with an employer who values long-term development."},
  {id:"graduate",label:"Graduate / College",age:"18–24",icon:"🎓",
   challenge:"Strong academic background but less real-world context. Risk of listing qualifications without showing what you can actually do.",
   approach:"Translate academic work into workplace value. Treat major projects, dissertations and placements as proper experience entries. Lead with skills that connect your degree to the apprenticeship.",
   sections:[
     {title:"Personal Profile",content:"Lead with your strongest academic credential, then immediately connect it to the role. Name a specific project or placement that bridges the two.\n\nExample: 'Recent Civil Engineering HND graduate with a distinction average, seeking a site-based construction apprenticeship to develop practical competence alongside my technical foundation. Completed a 10-week placement with Balfour Beatty, working on drainage installation and site surveys. Strong analytical and communication skills developed through group project leadership and a final-year thesis on sustainable construction materials.'"},
     {title:"Education",content:"Your degree or diploma is your strongest asset — make it work harder.\n\n• List relevant modules, not just the overall qualification\n• Include your dissertation or final project as a separate entry with a title, timeframe and outcomes\n• Frame academic projects as work experience\n• Include any scholarships, Dean's List recognition or academic prizes"},
     {title:"Experience",content:"Combine part-time jobs with academic placements and projects. Treat each as a full work experience entry.\n\nBe specific about outcomes:\n• Not 'Helped with data entry' but 'Maintained a database of 400+ client records, reducing retrieval time by identifying and correcting 60 duplicate entries'\n• Not 'Worked in a team' but 'Led a 4-person group through a 12-week software development project, coordinating weekly sprints and presenting the final product to a client'"},
     {title:"Skills",content:"Combine academic skills with any part-time job skills. Include software or technical tools from your studies.\n\n• Research and analysis: methods learned in your degree\n• Specific software: Python, CAD, Excel, statistical packages\n• Leadership: group project or society roles\n• Communication: presentations, reports, client liaison\n• Technical skills specific to your field"},
     {title:"Common mistakes",content:"• Listing degree without explaining what you actually did\n• No quantification — every claim needs a number or specific outcome\n• Undervaluing academic projects — treat them as real work experience\n• Generic profile that does not connect your degree to the role\n• Too long — a graduate CV should still be 2 pages maximum"},
   ],
   weak:"I have recently graduated from college with an HNC in Business. During my studies I gained a variety of skills including communication and teamwork. I am now looking for an apprenticeship where I can use these skills.",
   strong:"Recent HNC Business distinction graduate with a specialism in project coordination and digital administration, seeking a business management apprenticeship to build on three years of development. Achieved a distinction average and led a 5-person team in a final-year live brief for a Glasgow-based SME, delivering a digital marketing strategy that the client implemented — reporting a 22% increase in social media engagement. Complemented academic work with 18 months of part-time office administration at a legal firm, developing proficiency in client management systems, diary management and professional correspondence. Motivated to progress towards a Level 4 qualification and long-term management career."},
  {id:"changer",label:"Career Changer",age:"25–29",icon:"🔄",
   challenge:"Years of experience in an unrelated field. Risk of employers thinking the past experience is irrelevant or questioning your commitment.",
   approach:"Reframe your entire work history through the lens of the target apprenticeship. Every bullet point should answer: how does this skill transfer? State your motivation clearly — employers are more suspicious of silence than of an honest explanation.",
   sections:[
     {title:"Personal Profile",content:"Directly address the career change in the opening line. State your goal, then immediately pivot to transferable skills and proactive steps taken towards the new career.\n\nExample: 'Experienced retail supervisor with 6 years of team leadership experience, now making a deliberate transition into construction. Completed a CITB Health and Safety introduction course (2024) and spent two weekends on a community renovation project to build practical site familiarity. Bring strong supervisory skills, proven reliability and a track record of managing people and processes under pressure — attributes directly relevant to a site-based apprenticeship.'"},
     {title:"Skills",content:"Pull transferable skills explicitly. Do not assume the employer will make the connection.\n\nFor each skill, name it, give the original context, then make the transfer explicit:\n\n• 'Supervision: managed a team of 8 retail staff including scheduling and performance reviews — directly transferable to site team coordination'\n• 'Health and safety: responsible for daily risk assessments and incident reporting in a food retail environment; CITB HS&E introduction certificate (2024)'\n• 'Attention to detail: managed stock accuracy for 2,000+ product lines, reducing shrinkage by 18% in 12 months'"},
     {title:"Experience",content:"Rewrite every bullet in your work history to emphasise transferable skills. You do not need to hide your previous career — you need to reframe it.\n\nBefore: 'Handled customer complaints'\nAfter: 'Resolved an average of 15 escalated customer complaints per week, reducing repeat contacts by 30% through improved first-contact resolution processes'\n\nAlso add any proactive steps towards the new career: short courses, shadowing, voluntary projects. This shows the employer you are serious."},
     {title:"Education",content:"Emphasise any upskilling relevant to the new field:\n• Short courses related to the target sector\n• First aid, health and safety, relevant certifications\n• Online courses or self-directed learning\n• Any formal return to study\n\nIf returning to formal learning, state it clearly: 'Currently enrolled in Level 2 Construction Studies (in progress).'"},
     {title:"Common mistakes",content:"• Not explaining the career change — this creates suspicion\n• Leaving old experience as-is without reframing it\n• Selling the old career so well the employer wonders why you want to leave\n• Omitting new learning — any course, shadow or project taken towards the new career must appear\n• Apologetic language: 'Although I have no direct experience...' — never apologise, always reframe"},
   ],
   weak:"I have been working in hospitality for the last 7 years but I am now looking for a change. I think I would be good at IT and I am willing to learn. I am hard working and reliable.",
   strong:"Experienced hospitality operations manager with 7 years of team leadership and systems management, now pursuing a digital and IT apprenticeship to formalise skills developed through 3 years of independently managing POS, booking and stock management systems for a 90-cover restaurant. Completed Google IT Support Professional Certificate (Coursera, 2024) and built a local business website using WordPress and basic CSS. Bring a proven track record of managing complex operations, solving technical problems under pressure and training non-technical colleagues on digital systems. Motivated by a long-term ambition to move into IT project management."},
  {id:"generic",label:"Generic / Unsure",age:"Any age",icon:"📝",
   challenge:"Not sure which category fits, or applying to a range of different apprenticeships at once.",
   approach:"Build a strong master CV that covers all bases, then trim and tailor for each specific application. Focus on the fundamentals: clear structure, evidenced claims, no clichés, professional tone.",
   sections:[
     {title:"The master CV approach",content:"Create one master CV that contains everything:\n• Every qualification with grades\n• Every job, placement and voluntary role with full bullet points\n• Every achievement, award and short course\n• Every skill you can evidence\n\nThis document is not for sending. It is your inventory. For each application, copy it and delete what is not relevant, adjusting the profile and skills sections to match the job description.\n\nThis approach means you never start from scratch — you just filter and adjust."},
     {title:"Universal CV principles",content:"These apply regardless of age, background or sector:\n\n1. Lead with your strongest asset — if that is education, put it first; if experience, lead with that\n2. Evidence every claim — never just state a skill; show it\n3. Use action verbs — every bullet starts with managed, delivered, resolved, developed, organised, trained\n4. Quantify — numbers always outperform words\n5. One or two pages — most apprenticeship CVs should be 1–2 pages; never pad to fill space\n6. Proofread twice — once for content, once for spelling and grammar; then ask someone else to read it"},
     {title:"Format and presentation",content:"Keep it clean and simple. Employers spend an average of 6 seconds on a first scan.\n\nDo:\n• Consistent font (size 10–12 for body, 14–16 for name)\n• Bold for section headings and job titles\n• Bullet points for experience entries\n• White space — a crowded page is harder to read\n• Simple ATS-friendly format for online portals\n\nDon't:\n• Use tables, columns or graphics unless applying for a creative role\n• Use more than two fonts\n• Use coloured text in the body\n• Include a photo unless specifically requested\n• Head it 'CV' or 'Curriculum Vitae' — your name is the heading"},
     {title:"Pre-send checklist",content:"Before sending any CV, check:\n\n☐ Profile is tailored to this specific role and employer\n☐ Skills section mirrors language from the job advert\n☐ Every claimed skill is evidenced somewhere in the CV\n☐ All experience bullets start with an action verb\n☐ At least 3 bullets include a number or measurable outcome\n☐ Education is accurate with correct grades\n☐ No spelling or grammar errors (read it aloud)\n☐ Consistent formatting throughout\n☐ Saved as PDF if emailing\n☐ File named professionally: Firstname_Lastname_CV.pdf"},
     {title:"Common mistakes (all cohorts)",content:"• Generic profile that does not mention the employer or role\n• Skills listed as single words with no evidence\n• Experience written in paragraphs instead of bullet points\n• Weak verbs: 'helped with', 'was involved in', 'assisted'\n• No quantification anywhere\n• Inconsistent formatting\n• Typos and grammar errors\n• Photo included when not requested\n• Sent as .docx instead of PDF"},
   ],
   weak:"I am looking for an apprenticeship. I have good communication skills and I work well in a team. I am reliable and hardworking. I am willing to learn and I think I would be a good fit for your company.",
   strong:"Organised and reliable 22-year-old with 3 years of customer-facing experience and a strong STEM background, seeking a technical apprenticeship to develop practical skills alongside existing analytical ability. Proven reliability — maintained 100% attendance over 3 years of part-time retail work while completing HNC Engineering with a B average. Demonstrated initiative by identifying a stockroom layout inefficiency at work that reduced pick time by 20% and was adopted as a permanent improvement. Looking for a structured apprenticeship with a company that values both technical development and the qualities I bring from outside the industry."},
];

function CohortsModule(){
  const [cohort,setCohort] = useState("school");
  const [section,setSection] = useState(0);
  const c = COHORTS.find(x=>x.id===cohort)||COHORTS[0];
  return (
    <div>
      <PageHeader icon="👤" title="Cohort Strategies" subtitle="Your stage of life changes how you write your CV. Pick your profile for tailored advice."/>
      <div style={{display:"flex",gap:8,marginBottom:16,flexWrap:"wrap"}}>
        {COHORTS.map(co => (
          <button key={co.id} onClick={()=>{setCohort(co.id);setSection(0);}} style={{background:cohort===co.id?NAVY:WHITE,color:cohort===co.id?WHITE:MID,border:`1px solid ${cohort===co.id?NAVY:"#E2E8F0"}`,borderRadius:10,padding:"10px 14px",textAlign:"left",cursor:"pointer",fontFamily:"inherit",flex:1,minWidth:100}}>
            <div style={{fontSize:18,marginBottom:4}}>{co.icon}</div>
            <div style={{fontWeight:700,fontSize:12,lineHeight:1.2}}>{co.label}</div>
            <div style={{color:cohort===co.id?"rgba(255,255,255,0.6)":"#999",fontSize:11,marginTop:2}}>{co.age}</div>
          </button>
        ))}
      </div>
      <Card style={{borderLeft:`4px solid ${AMBER}`,background:"#FFFBEB",marginBottom:12}}>
        <p style={{color:"#92400E",fontWeight:700,fontSize:12,margin:"0 0 4px",textTransform:"uppercase",letterSpacing:0.5}}>The challenge</p>
        <p style={{color:"#92400E",fontSize:13,lineHeight:1.6,margin:"0 0 10px"}}>{c.challenge}</p>
        <p style={{color:"#92400E",fontWeight:700,fontSize:12,margin:"0 0 4px",textTransform:"uppercase",letterSpacing:0.5}}>Your approach</p>
        <p style={{color:"#92400E",fontSize:13,lineHeight:1.6,margin:0}}>{c.approach}</p>
      </Card>
      <p style={{color:NAVY,fontWeight:800,fontSize:12,textTransform:"uppercase",letterSpacing:0.5,margin:"16px 0 10px"}}>Section-by-section guidance</p>
      <NavTabBar options={c.sections.map((s,i)=>({id:i,label:s.title.split(" ")[0]}))} active={section} onSelect={setSection}/>
      <Card>
        <p style={{color:TEAL,fontWeight:700,fontSize:13,margin:"0 0 10px",textTransform:"uppercase",letterSpacing:0.5}}>{c.sections[section].title}</p>
        <p style={{color:"#444",fontSize:13,lineHeight:1.75,margin:0,whiteSpace:"pre-line"}}>{c.sections[section].content}</p>
      </Card>
      <p style={{color:NAVY,fontWeight:800,fontSize:12,textTransform:"uppercase",letterSpacing:0.5,margin:"16px 0 10px"}}>Profile — weak vs strong</p>
      <ExampleToggle weak={c.weak} strong={c.strong} weakLabel="Weak profile" strongLabel="Strong profile"/>
    </div>
  );
}

// ─── SECTORS ──────────────────────────────────────────────────────────────────
const SECTORS = [
  {id:"engineering",label:"Engineering",icon:"⚙️",focus:"Technical aptitude, problem-solving, numeracy, attention to detail, safety awareness.",
   keySkills:["Mechanical or electrical aptitude","Numeracy and measurement","CAD or technical drawing","Health and safety awareness","Analytical problem-solving","Reliability and precision"],
   keywords:["Engineering","Technical","Problem-solving","Numeracy","CAD","Health and safety","Practical"],
   profileExample:"Motivated 18-year-old with a strong technical aptitude developed through National 5 and Higher Physics and two years of robotics club. Built and programmed a line-following robot as part of a STEM competition, demonstrating mechanical understanding and basic programming skills. Seeking an engineering apprenticeship with a company that values precision, continuous learning and practical development.",
   experienceExample:"STEM Club Coordinator, Riverside Academy (Sept 2022–June 2024)\n• Led a team of 8 students in designing and building a model wind turbine for a national competition\n• Managed project timeline across 6 weeks, ensuring all components were completed on schedule\n• Presented technical findings to a panel of 3 engineers from a local manufacturing company",
   tip:"List any technical subjects or self-directed learning — CAD software, electronics kits, coding, anything that shows you engage with technical content outside the classroom."},
  {id:"construction",label:"Construction & Trades",icon:"🏗️",focus:"Physical reliability, safety culture, practical skills, teamwork on site, following instruction.",
   keySkills:["Physical fitness and stamina","Health and safety awareness","Practical manual skills","Teamwork and following instruction","Reliability and punctuality","Basic numeracy and measurement"],
   keywords:["Construction","Trades","Health and safety","CITB","Site","Practical","Teamwork"],
   profileExample:"Practical and reliable 17-year-old with hands-on building experience gained through two summers of weekend work alongside a family friend's joinery business. Familiar with basic carpentry tools and site safety procedures. Achieved National 5 Maths (B) and Technical Studies (A). Completed an introductory CITB health and safety course online (2024). Looking for a carpentry apprenticeship with a company that takes safety seriously and invests in its apprentices from day one.",
   experienceExample:"Labourer/General Assistant, Clark Joinery (Summers 2022 and 2023)\n• Assisted with site preparation, material handling and end-of-day tidy-up on 4 residential projects\n• Learned to use basic hand tools safely under supervision\n• Observed and assisted with door frame installation, skirting board fitting and basic floor laying\n• Maintained site safety by keeping work areas clear and reporting hazards to the site supervisor",
   tip:"Any DIY, home renovation or informal building work counts — describe the specific tasks and tools involved, not just 'helped out'. Mention any safety awareness explicitly."},
  {id:"business",label:"Business & Admin",icon:"💼",focus:"Organisation, IT proficiency, communication, accuracy, customer or stakeholder management.",
   keySkills:["Microsoft Office proficiency","Written and verbal communication","Organisation and diary management","Data accuracy and attention to detail","Customer service","Adaptability and initiative"],
   keywords:["Administration","Business","Customer service","Communication","Microsoft Office","Organisation","Attention to detail"],
   profileExample:"Organised and detail-oriented HNC Business graduate seeking a business administration apprenticeship to develop professional skills in a structured environment. Achieved a distinction in Business Communication and advanced Excel skills through a data management module. Completed 10 weeks of work experience in a solicitor's office, managing client correspondence for a caseload of 40+ clients.",
   experienceExample:"Administrative Assistant (Work Placement), Henderson & Murray Solicitors (Jan–Mar 2024)\n• Managed incoming correspondence for 40+ active client files — all documents logged and filed within 24 hours\n• Drafted standard letters under supervision; proofread all outgoing correspondence\n• Coordinated meeting room bookings and maintained the diary for 3 fee-earners\n• Identified a filing inconsistency affecting 12 files; corrected and reported to office manager",
   tip:"Include specific software you are proficient in — Microsoft Word, Excel, Outlook, Teams, any CRM systems. Employers often screen CVs for these names specifically."},
  {id:"digital",label:"Digital & IT",icon:"💻",focus:"Technical curiosity, self-directed learning, specific software and coding knowledge, project portfolio.",
   keySkills:["Programming languages (specific)","Web or software development","Problem-solving and debugging","Networking fundamentals","Self-directed learning","Personal project portfolio"],
   keywords:["IT","Digital","Programming","Software","Development","Coding","Technical"],
   profileExample:"Self-taught web developer with 3 years of personal project experience, seeking an IT apprenticeship to formalise skills and develop into a professional software role. Built 4 personal websites using HTML, CSS and JavaScript; currently learning Python through CS50x. Completed Google IT Support Professional Certificate (2024). Bring a strong problem-solving mindset and genuine enthusiasm for technology.",
   experienceExample:"Personal Projects (ongoing)\n• Built a local business website using WordPress and custom CSS — live site, 200+ monthly visitors\n• Developed a personal budgeting app in JavaScript with local storage functionality; available on GitHub\n• Completed 12 modules of CS50x (Introduction to Computer Science, Harvard/edX); currently at 40%\n• Maintain a technical blog documenting learning progress and problem-solving approaches",
   tip:"Link to a GitHub profile, portfolio site or any live project. In digital and IT roles, evidence you can actually do the thing is worth more than any qualification claim."},
  {id:"care",label:"Health & Care",icon:"🏥",focus:"Empathy, communication, resilience, reliability, safeguarding awareness, working with vulnerable people.",
   keySkills:["Empathy and emotional intelligence","Communication with diverse groups","Resilience under emotional pressure","Safeguarding awareness","Reliability and commitment","Patience and adaptability"],
   keywords:["Care","Health","Support","Communication","Safeguarding","Compassionate","Empathy"],
   profileExample:"Compassionate and patient 18-year-old with 18 months of voluntary experience at a local care home, seeking a health and social care apprenticeship. Experienced in assisting elderly residents with daily activities, communicating with people living with dementia, and supporting the care team during busy periods. Hold a current first aid certificate (British Red Cross, 2024). Motivated by a genuine desire to make a positive difference.",
   experienceExample:"Care Volunteer, Oakwood Care Home, Glasgow (Sept 2022–present)\n• Assisted 6–8 residents daily with activities, meals and social engagement — including 3 residents with advanced dementia\n• Developed communication approaches tailored to each resident's needs\n• Supported care staff during a short-staffed period for 4 consecutive weekends — commended by home manager\n• Completed all mandatory safeguarding and moving and handling training",
   tip:"Young carer experience is highly relevant and often undersold. If you have caring responsibilities at home, describe them specifically — it demonstrates maturity and resilience that employers value enormously."},
  {id:"hospitality",label:"Hospitality",icon:"🍽️",focus:"Customer interaction, multitasking under pressure, team coordination, reliability.",
   keySkills:["Customer service and complaint handling","Multitasking under pressure","Team coordination","Cash handling and accuracy","Food hygiene knowledge","Punctuality and reliability"],
   keywords:["Customer service","Hospitality","Team","Communication","Multitasking","Reliable","Food hygiene"],
   profileExample:"Reliable and customer-focused 20-year-old with 2 years of front-of-house experience in a busy restaurant, seeking a hospitality management apprenticeship. Consistently commended for composure under pressure and high service standards during peak service. Hold a Level 2 Food Hygiene certificate (2023). Looking to progress from floor-level service into a management pathway.",
   experienceExample:"Front of House Team Member, La Piazza Restaurant (May 2022–present)\n• Managed a section of 8 tables during peak service (100+ covers), maintaining standards and resolving issues independently\n• Trained and mentored 3 new staff in service procedures and till operation\n• Suggested a revised reservation spacing system that reduced average wait time by 8 minutes\n• Maintained food hygiene standards in line with Level 2 certificate requirements",
   tip:"Hospitality experience is often undersold. The skills — composure under pressure, managing difficult customers, working as a team in a high-energy environment — are exactly what many employers want. Describe them specifically."},
];

function SectorsModule(){
  const [active,setActive] = useState("engineering");
  const [showEx,setShowEx] = useState(null);
  const s = SECTORS.find(x=>x.id===active)||SECTORS[0];
  return (
    <div>
      <PageHeader icon="🏗️" title="Sector Tips" subtitle="Different sectors look for different things. Tailor your CV to speak their language."/>
      <div style={{display:"flex",flexWrap:"wrap",gap:6,marginBottom:16}}>
        {SECTORS.map(sec => (
          <button key={sec.id} onClick={()=>{setActive(sec.id);setShowEx(null);}} style={{background:active===sec.id?NAVY:WHITE,color:active===sec.id?WHITE:MID,border:`1px solid ${active===sec.id?NAVY:"#E2E8F0"}`,borderRadius:20,padding:"7px 12px",fontSize:11,fontWeight:active===sec.id?700:400,cursor:"pointer",fontFamily:"inherit",textTransform:"uppercase",letterSpacing:0.3}}>
            {sec.icon} {sec.label.split(" ")[0]}
          </button>
        ))}
      </div>
      <Card>
        <p style={{color:NAVY,fontWeight:800,fontSize:15,margin:"0 0 4px"}}>{s.icon} {s.label}</p>
        <p style={{color:MID,fontSize:13,lineHeight:1.6,margin:"0 0 14px"}}>{s.focus}</p>
        <p style={{color:TEAL,fontSize:11,fontWeight:700,textTransform:"uppercase",letterSpacing:0.5,margin:"0 0 8px"}}>Key skills to highlight</p>
        <div style={{display:"flex",flexWrap:"wrap",gap:6,marginBottom:14}}>{s.keySkills.map((sk,i)=><Pill key={i} label={sk} color={TEAL}/>)}</div>
        <p style={{color:TEAL,fontSize:11,fontWeight:700,textTransform:"uppercase",letterSpacing:0.5,margin:"0 0 8px"}}>ATS keywords to include</p>
        <div style={{display:"flex",flexWrap:"wrap",gap:6,marginBottom:14}}>{s.keywords.map((kw,i)=><Pill key={i} label={kw} color={AMBER}/>)}</div>
        <div style={{background:"#FFFBEB",borderLeft:`3px solid ${AMBER}`,borderRadius:8,padding:"9px 12px"}}>
          <p style={{color:"#92400E",fontSize:13,lineHeight:1.6,margin:0}}>💡 {s.tip}</p>
        </div>
      </Card>
      <div style={{display:"flex",gap:8,marginBottom:10}}>
        <button onClick={()=>setShowEx(showEx==="profile"?null:"profile")} style={{flex:1,padding:"9px 8px",background:showEx==="profile"?NAVY:WHITE,border:`1px solid ${showEx==="profile"?NAVY:"#E2E8F0"}`,color:showEx==="profile"?WHITE:NAVY,borderRadius:8,fontWeight:700,fontSize:11,cursor:"pointer",fontFamily:"inherit",textTransform:"uppercase"}}>
          {showEx==="profile"?"Hide":"Profile example"}
        </button>
        <button onClick={()=>setShowEx(showEx==="exp"?null:"exp")} style={{flex:1,padding:"9px 8px",background:showEx==="exp"?TEAL:WHITE,border:`1px solid ${showEx==="exp"?TEAL:"#E2E8F0"}`,color:showEx==="exp"?WHITE:TEAL,borderRadius:8,fontWeight:700,fontSize:11,cursor:"pointer",fontFamily:"inherit",textTransform:"uppercase"}}>
          {showEx==="exp"?"Hide":"Experience example"}
        </button>
      </div>
      {showEx==="profile" && <Card style={{borderLeft:`3px solid ${NAVY}`,background:"#F8FAFF"}}><p style={{color:NAVY,fontWeight:700,fontSize:11,textTransform:"uppercase",margin:"0 0 8px"}}>Profile — {s.label}</p><p style={{color:"#333",fontSize:13,lineHeight:1.75,margin:0}}>{s.profileExample}</p></Card>}
      {showEx==="exp" && <Card style={{borderLeft:`3px solid ${TEAL}`,background:"#F0FDFA"}}><p style={{color:TEAL,fontWeight:700,fontSize:11,textTransform:"uppercase",margin:"0 0 8px"}}>Experience entry — {s.label}</p><pre style={{color:"#134E4A",fontSize:13,lineHeight:1.7,margin:0,whiteSpace:"pre-wrap",fontFamily:"inherit"}}>{s.experienceExample}</pre></Card>}
    </div>
  );
}

// ─── EXAMPLES ─────────────────────────────────────────────────────────────────
const FULL_CVS = [
  {label:"School Leaver — Engineering",cohort:"School Leaver",sector:"Engineering",icon:"🎒⚙️",
cv:`JAMIE MORRISON
07700 900123 | jamie.morrison@email.com | Glasgow

PERSONAL PROFILE
Ambitious 17-year-old with a genuine passion for engineering, developed through two years of after-school robotics club and a week of work experience at ScottishPower in S5. Achieved A grades in National 5 Maths and Physics. Completed a free introductory CAD course (Autodesk Tinkercad) and currently building a basic electronics kit. Looking for an engineering apprenticeship where I can develop practical skills alongside my technical interest, with a company that invests in its people for the long term.

KEY SKILLS
Numeracy: A grade National 5 Maths; confident with measurements, calculations and data analysis
Technical aptitude: 2 years of robotics club; basic CAD (Tinkercad); introductory electronics
Communication: presented school enterprise project to panel of 4 local business owners
Teamwork: co-led 4-person robotics team to regional STEM competition semi-final
IT: proficient in Microsoft Office; basic understanding of spreadsheet functions
Reliability: 100% attendance in S5 and S6; zero late arrivals noted in school report

EDUCATION
St Andrew's Academy, Glasgow | 2019–2025
National 5 Mathematics — A | National 5 Physics — A | National 5 English — B
National 5 Technical Studies — B | Higher Mathematics (ongoing, expected B)
Autodesk Tinkercad online course — Certificate of Completion (Jan 2024)

WORK EXPERIENCE
General Assistant, Clark Family Builders — Glasgow (Summers 2022 and 2023)
- Assisted on 3 residential renovation projects: site clearance, material handling, end-of-day tidy-up
- Learned correct use of basic hand tools under supervision; followed all site safety briefings
- Observed installation of electrical conduit, plumbing runs and structural timber framing

ADDITIONAL EXPERIENCE
Team Leader, Robotics Club (Sept 2022–June 2024)
- Co-led a 4-person team to design, build and program a line-following robot from scratch
- Coordinated task allocation and managed component procurement within a £50 budget
- Presented project to a panel of 3 engineers at regional STEM competition

School Enterprise Project (Oct–Dec 2023)
- Developed and pitched a product concept with a team of 5 to a panel of local business owners
- Responsible for financial modelling — projected revenue, costs and break-even point
- Shortlisted for regional Young Enterprise competition

INTERESTS
Football: team captain for Riverside FC under-18s — led weekly training, coordinated fixtures, managed kit budget.
Electronics: building a Raspberry Pi weather station from a kit; documenting progress online.

REFERENCES
Available on request`},
  {label:"Graduate — Business Admin",cohort:"Graduate",sector:"Business & Admin",icon:"🎓💼",
cv:`PRIYA SHARMA
07700 900456 | priya.sharma@email.com | Edinburgh

PERSONAL PROFILE
HNC Business distinction graduate with a specialism in digital administration and project coordination, seeking a business management apprenticeship. Achieved a distinction average and led a 5-person team in a final-year live brief for an Edinburgh-based SME, delivering a digital marketing strategy the client implemented — reporting a 22% increase in social media engagement. Complemented academic work with 18 months of part-time office administration at a legal firm. Motivated to progress towards a Level 4 qualification and a long-term management career.

KEY SKILLS
Administration: 18 months of professional office experience managing correspondence, files and diaries
Microsoft Office: advanced Excel (pivot tables, VLOOKUP); proficient Word, PowerPoint and Outlook
Project coordination: led 5-person team through 8-week live brief; managed timeline and deliverables
Data accuracy: maintained client file database of 50+ active cases with zero errors over placement
Customer service: handled client queries by phone and email in a professional legal environment
Communication: drafted professional correspondence; presented to client panel

EDUCATION
Edinburgh College | 2022–2024 | HNC Business — Distinction
Key modules: Business Communication (A), Digital Marketing (A), Project Management (A)

Final Year Project: Digital Marketing Strategy for Henderson Events (Jan–Apr 2024)
- Led a 5-person team; coordinated weekly sprints and managed client communication
- Strategy implemented by client; 22% increase in social media engagement in 3 months
- Awarded distinction; commended by module leader for professional quality

George Heriot's School, Edinburgh | 5 National 5s (A–B) including English (A) and Maths (B)
Higher English — B | Higher Business Management — A

WORK EXPERIENCE
Administrative Assistant (Part-time), Henderson Murray Solicitors (Sept 2022–present)
- Manage correspondence for 50+ active client files — all documents logged within 24 hours
- Draft standard letters under supervision; proofread all outgoing correspondence
- Coordinate meeting room bookings and maintain diary for 3 fee-earners
- Identified a filing inconsistency affecting 12 files; corrected and reported same day
- Trusted with confidential client information; completed GDPR awareness training (2023)

Retail Assistant, Marks & Spencer (June 2021–Aug 2022)
- Served 60+ customers daily; selected by manager for regional customer service review panel
- Trained 2 new colleagues in till procedures and customer service standards

ADDITIONAL EXPERIENCE
Secretary, College Business Society (2022–2024): managed communications for 45 members; organised 6 events per year including 2 employer panels.

INTERESTS
Personal finance: completed online financial planning course (Coursera, 2023); actively managing a small investment portfolio as a practical learning exercise.

REFERENCES
Available on request`},
  {label:"Career Changer — Construction",cohort:"Career Changer",sector:"Construction",icon:"🔄🏗️",
cv:`DAVID HENDERSON
07700 900789 | david.henderson@email.com | Dundee

PERSONAL PROFILE
Experienced retail operations supervisor with 6 years of team leadership and process management, now making a deliberate transition into construction and trades. Completed a CITB Health, Safety and Environment course (2024) and spent two weekends on a community renovation project to gain practical site familiarity. Bring a proven track record of managing people, following procedures under pressure and delivering against measurable targets — attributes directly applicable to site-based apprenticeship work. Committed to the full apprenticeship pathway and long-term career development as a qualified tradesperson.

KEY SKILLS
Team leadership: supervised and developed a team of 8 retail staff — scheduling, performance reviews, induction
Health and safety: responsible for daily H&S checks and incident reporting; CITB HS&E certificate (2024)
Numeracy: managed stock accuracy for 2,000+ product lines; confident with measurements and calculations
Reliability: 6 years unbroken employment; commended twice for attendance and commitment
Physical fitness: active lifestyle; comfortable with physical, outdoor and manual work

EDUCATION
CITB Health, Safety and Environment test — Pass (2024)
Manual Handling Operations e-learning (2023)
Morgan Academy, Dundee | National 5 Maths (B), English (B), Technical Studies (A)

WORK EXPERIENCE
Operations Supervisor, Lidl — Dundee (Mar 2021–present)
- Supervised a team of 8 in daily store operations — scheduling, briefings, performance monitoring
- Managed stock accuracy for 2,000+ SKUs; reduced shrinkage by 18% in 12 months
- Responsible for daily health and safety checks, incident reports and safe working practice
- Trained and inducted 12 new colleagues; reduced average onboarding time from 3 days to 1.5 days

Customer Team Member, Tesco — Dundee (Jan 2018–Feb 2021)
- Served 80+ customers daily; selected as buddy for 4 new colleagues
- Handled cash and electronic transactions with 100% accuracy across 3 years

ADDITIONAL EXPERIENCE
Community Renovation Volunteer (April–May 2024): participated in council-organised community centre refurbishment — rubble clearance, painting preparation and decorating under site supervision. Followed all safety briefings; wore full PPE throughout.

INTERESTS
DIY: completed a bathroom retile and kitchen splashback at home; currently researching plastering techniques. Motivated to formalise these practical interests through a trade qualification.

REFERENCES
Available on request`},
  {label:"Generic — Digital / IT",cohort:"Generic",sector:"Digital & IT",icon:"📝💻",
cv:`ALEX CAMPBELL
07700 900321 | alex.campbell@email.com | Aberdeen | github.com/alexcampbell

PERSONAL PROFILE
Self-motivated 22-year-old with 3 years of independent technical learning and a portfolio of personal projects, seeking a digital and IT apprenticeship. Built 4 live websites and a JavaScript budgeting app; completed Google IT Support Professional Certificate (2024) and currently 40% through Harvard's CS50x. Bring a genuine passion for technology, strong problem-solving approach and a track record of self-directed learning that goes well beyond any formal requirement.

KEY SKILLS
Web development: HTML, CSS, JavaScript (intermediate); WordPress (theme customisation)
Python: foundational knowledge via CS50x; can write basic scripts, loops and functions
IT support: Google IT Support Professional Certificate (2024); networking fundamentals, troubleshooting
Self-directed learning: completed 6 online courses across 3 years with no external requirement
Communication: technical blog (8 posts published); lightning talk at local tech meetup

EDUCATION
Google IT Support Professional Certificate (Coursera — 5 courses, 2024)
CS50x: Introduction to Computer Science (Harvard/edX — 40% complete, ongoing)
JavaScript Algorithms and Data Structures (freeCodeCamp — Certificate, 2023)
Harlaw Academy, Aberdeen | National 5 Maths (A), Computing (A), English (B) | Higher Computing (B)

WORK EXPERIENCE
Warehouse Operative, Amazon Fulfilment — Aberdeen (Sept 2022–present)
- Operate inventory management software for pick, pack and dispatch — 150+ items per shift
- Identified a recurring barcode scanning error affecting 12 products; reported to team leader
- Maintained 98.4% accuracy rate across 18 months — consistently above team average of 96%
- Selected for digital inventory pilot group: one of 8 trained on new WMS system before wider rollout

PERSONAL PROJECTS
Business Website, Campbell Plumbing Services (2023 — live): 5-page site using WordPress and custom CSS; 200+ monthly visitors.
Personal Budgeting App (2023 — GitHub): browser-based tool in vanilla JavaScript; transaction logging, category filtering, monthly summaries.

INTERESTS
Technical blog: 8 posts published; 150 average monthly readers.
Tech community: attended Aberdeen Tech meetup twice; delivered a 5-minute lightning talk on personal projects.

REFERENCES
Available on request`},
];

function ExamplesModule(){
  const [active,setActive] = useState(0);
  const [copied,setCopied] = useState(false);
  const ex = FULL_CVS[active];

  function copyCV(){
    navigator.clipboard.writeText(ex.cv).then(()=>{setCopied(true);setTimeout(()=>setCopied(false),2000);});
  }

  return (
    <div>
      <PageHeader icon="📄" title="Full CV Examples" subtitle="Four complete CVs — one for each profile. Use as a structure reference."/>
      <InfoBox text="These are realistic examples, not perfect ones. Use them as a reference and adapt the language to your own genuine experience. Never copy them directly." type="info"/>
      <div style={{display:"flex",flexDirection:"column",gap:8,marginBottom:16}}>
        {FULL_CVS.map((cv,i) => (
          <button key={i} onClick={()=>setActive(i)} style={{background:active===i?WHITE:"#F8FAFC",border:active===i?`1px solid ${AMBER}`:"1px solid #E2E8F0",borderRadius:10,padding:"11px 14px",textAlign:"left",cursor:"pointer",fontFamily:"inherit",boxShadow:active===i?"0 2px 8px rgba(0,0,0,0.06)":"none"}}>
            <div style={{display:"flex",justifyContent:"space-between",alignItems:"center"}}>
              <span style={{color:NAVY,fontWeight:700,fontSize:13}}>{cv.icon} {cv.label}</span>
              <span style={{color:MID,fontSize:11}}>{cv.cohort}</span>
            </div>
          </button>
        ))}
      </div>
      <div style={{display:"flex",gap:6,marginBottom:12}}>
        <Pill label={ex.cohort} color={NAVY}/>
        <Pill label={ex.sector} color={TEAL}/>
      </div>
      <div style={{background:WHITE,border:"1px solid #E2E8F0",borderRadius:12,padding:"20px 16px",marginBottom:12,boxShadow:"0 1px 4px rgba(0,0,0,0.04)"}}>
        <pre style={{color:"#1E293B",fontSize:13,lineHeight:1.9,margin:0,whiteSpace:"pre-wrap",fontFamily:"'Georgia', 'Times New Roman', serif",letterSpacing:"0.01em"}}>{ex.cv}</pre>
      </div>
      <button onClick={copyCV} style={{width:"100%",padding:12,background:copied?GREEN:TEAL,border:"none",color:WHITE,borderRadius:8,fontWeight:700,cursor:"pointer",fontFamily:"inherit",fontSize:14,textTransform:"uppercase",letterSpacing:0.5}}>
        {copied?"✓ Copied to clipboard":"Copy this CV"}
      </button>
    </div>
  );
}

// ─── BUILDER ──────────────────────────────────────────────────────────────────
const BUILDER_SECTIONS = [
  {id:"profile",label:"Personal Profile",icon:"👤",
   prompt:"Write 3–4 sentences (100–150 words):\n1. Who are you? (age, relevant background, strongest quality)\n2. What specific experience or skill shows you mean it?\n3. What do you want from this specific role or employer?",
   questions:["What is the job title and employer you are applying to?","What is your single strongest relevant quality or achievement?","What specific course, project or experience shows genuine interest in this field?"],
   tips:["Tailor to every employer — name them specifically","Mirror language from the job advert","Avoid: hardworking, team player, quick learner — unless evidenced immediately","Length: 100–150 words maximum","Your CV must never exceed 2 pages — if it does, cut ruthlessly"]},
  {id:"skills",label:"Skills",icon:"⚡",
   prompt:"List 6–8 skills. For each, add a short evidence phrase — not just the word.\n\nFormat: Skill name: brief evidence in one sentence.",
   questions:["What are the 3 skills most mentioned in the job advert?","What technical skills do you have (software, tools, qualifications)?","What soft skills can you evidence from real experience?"],
   tips:["Use exact phrases from the job description for ATS","Include both technical and soft skills","Every skill should be evidenced somewhere in your CV","Put the most job-relevant skills first"]},
  {id:"education",label:"Education",icon:"🎓",
   prompt:"List in reverse-chronological order:\nInstitution | Dates | Qualification — Grade\n\nThen list any short courses or certificates.",
   questions:["What are your most recent qualifications and grades?","Which subjects are most relevant to this application?","Have you completed any short courses, online certificates or vocational training?"],
   tips:["Most recent first","Highlight relevant subjects — do not just list the certificate name","If grades are average, show improvement or ongoing learning","Short courses and online certificates show initiative"]},
  {id:"experience",label:"Work Experience",icon:"💼",
   prompt:"For each role:\nJob Title, Employer — Location (Dates)\n• Action verb + what you did + measurable result\n\nUse the CAR formula: Context, Action, Result.",
   questions:["What jobs, placements or voluntary roles have you done?","For each: what is one specific thing you did that made a difference?","Can you put a number on any outcome?"],
   tips:["Start every bullet with a strong verb: managed, delivered, developed, resolved, trained","Include paid, unpaid, voluntary and informal experience","Translate unrelated jobs — what transferable skills did you use?","Quantify wherever possible: numbers beat vague descriptions every time"]},
  {id:"achievements",label:"Achievements & Extras",icon:"🏆",
   prompt:"List awards, projects, volunteering and additional experience.\n\nFor each include: what it was, what you specifically did, and the skill or outcome it demonstrates.",
   questions:["What awards, competitions or recognitions have you received?","What voluntary work, clubs or community activity have you been involved in?","What personal projects or self-directed learning could you include?"],
   tips:["Every item should demonstrate a transferable skill","Frame leadership roles specifically — what did you actually do?","Self-directed learning (online courses, projects) shows initiative","Young carer experience is highly relevant — describe it professionally"]},
  {id:"interests",label:"Interests",icon:"🎯",
   prompt:"List 2–4 interests that reinforce your skills or character.\n\nFor each: name the interest, what you do, and what skill it demonstrates.",
   questions:["What activities do you do outside school or work?","Which of these shows a skill relevant to the role?","Can you give any evidence of commitment or achievement?"],
   tips:["Less is more — 2 well-explained interests beat 6 generic ones","Link every interest to a professional quality","Avoid: socialising, watching TV, spending time with friends","If an interest adds no value to your application, remove it"]},
];

function BuilderModule(){
  const [active,setActive] = useState("profile");
  const [drafts,setDrafts] = useState({});
  const [saved,setSaved] = useState({});
  const sec = BUILDER_SECTIONS.find(s=>s.id===active)||BUILDER_SECTIONS[0];
  const drafted = Object.keys(drafts).filter(k=>drafts[k]&&drafts[k].trim().length>20).length;

  function save(){
    setSaved(p=>({...p,[active]:true}));
    setTimeout(()=>setSaved(p=>({...p,[active]:false})),2000);
  }

  return (
    <div>
      <PageHeader icon="✍️" title="Section Builder" subtitle="Draft each section with guided prompts. Work through them in order, then paste everything into AI Review."/>
      <InfoBox text="Your CV must never exceed 2 pages. If it does, cut ruthlessly — remove older, less relevant experience and shorten descriptions. A concise 2-page CV demonstrates better judgement than a padded 3-page one." type="warning"/>
      <InfoBox text="Contact email: always use a professional version — firstname.lastname@email.com or similar. Never use a nickname, pet name or casual username. Recruiters notice and it creates an immediate negative impression." type="tip"/>
      <Card style={{background:"#EFF6FF",borderLeft:`4px solid ${TEAL}`,marginBottom:16}}>
        <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:6}}>
          <p style={{color:"#1A5276",fontWeight:700,fontSize:12,margin:0,textTransform:"uppercase",letterSpacing:0.5}}>Progress</p>
          <span style={{color:TEAL,fontWeight:800,fontSize:13}}>{drafted}/{BUILDER_SECTIONS.length} drafted</span>
        </div>
        <Progress value={drafted} max={BUILDER_SECTIONS.length} color={TEAL}/>
      </Card>
      <div style={{display:"flex",gap:6,flexWrap:"wrap",marginBottom:16}}>
        {BUILDER_SECTIONS.map(s => {
          const isDrafted = drafts[s.id] && drafts[s.id].trim().length > 20;
          return (
            <button key={s.id} onClick={()=>setActive(s.id)} style={{background:active===s.id?NAVY:WHITE,color:active===s.id?WHITE:isDrafted?GREEN:MID,border:`1px solid ${active===s.id?NAVY:isDrafted?GREEN:"#E2E8F0"}`,borderRadius:20,padding:"6px 12px",fontSize:11,fontWeight:active===s.id?800:400,cursor:"pointer",fontFamily:"inherit",textTransform:"uppercase",letterSpacing:0.3}}>
              {isDrafted?"✓ ":""}{s.label.split(" ")[0]}
            </button>
          );
        })}
      </div>
      <Card>
        <div style={{display:"flex",alignItems:"center",gap:8,marginBottom:12}}>
          <span style={{fontSize:20}}>{sec.icon}</span>
          <p style={{color:NAVY,fontWeight:800,fontSize:15,margin:0}}>{sec.label}</p>
        </div>
        <div style={{background:"#F8FAFC",borderRadius:8,padding:12,marginBottom:14}}>
          <p style={{color:TEAL,fontSize:11,fontWeight:700,textTransform:"uppercase",letterSpacing:0.5,margin:"0 0 6px"}}>What to write</p>
          <p style={{color:"#444",fontSize:13,lineHeight:1.7,margin:0,whiteSpace:"pre-line"}}>{sec.prompt}</p>
        </div>
        <p style={{color:TEAL,fontSize:11,fontWeight:700,textTransform:"uppercase",letterSpacing:0.5,margin:"0 0 8px"}}>Answer these questions first</p>
        {sec.questions.map((q,i) => (
          <div key={i} style={{display:"flex",gap:10,marginBottom:8,alignItems:"flex-start"}}>
            <div style={{width:20,height:20,background:AMBER+"20",color:"#92400E",borderRadius:4,display:"flex",alignItems:"center",justifyContent:"center",fontSize:11,fontWeight:700,flexShrink:0,marginTop:1}}>{i+1}</div>
            <p style={{color:"#444",fontSize:13,lineHeight:1.5,margin:0}}>{q}</p>
          </div>
        ))}
        <div style={{borderTop:"1px solid #F0F4F8",paddingTop:12,marginTop:4,marginBottom:14}}>
          <p style={{color:TEAL,fontSize:11,fontWeight:700,textTransform:"uppercase",letterSpacing:0.5,margin:"0 0 8px"}}>Quick tips</p>
          {sec.tips.map((t,i) => <p key={i} style={{color:"#555",fontSize:12,lineHeight:1.5,margin:"0 0 4px"}}>• {t}</p>)}
        </div>
        <textarea
          value={drafts[active]||""}
          onChange={e=>setDrafts(p=>({...p,[active]:e.target.value}))}
          placeholder={`Draft your ${sec.label.toLowerCase()} here...`}
          rows={6}
          style={{width:"100%",background:WHITE,border:"1px solid #E2E8F0",borderRadius:8,padding:12,color:NAVY,fontSize:13,fontFamily:"inherit",resize:"vertical",boxSizing:"border-box",lineHeight:1.65,marginBottom:10}}
        />
        <button onClick={save} style={{width:"100%",padding:11,background:saved[active]?GREEN:TEAL,border:"none",color:WHITE,borderRadius:8,fontWeight:700,cursor:"pointer",fontFamily:"inherit",fontSize:13,textTransform:"uppercase",letterSpacing:0.5}}>
          {saved[active]?"✓ Saved":"Save draft"}
        </button>
      </Card>
      {drafted >= 3 && (
        <InfoBox text="You have drafted 3 or more sections. When ready, copy everything into the AI Review tab for personalised line-by-line feedback." type="success"/>
      )}
    </div>
  );
}

// ─── AI REVIEW ────────────────────────────────────────────────────────────────
function ReviewModule(){
  const [messages,setMessages] = useState([{role:"assistant",content:"I am your TASS CV Coach.\n\nPaste your CV draft — or any section — and I will give you specific, actionable feedback.\n\nI will look at:\n• Whether your profile is tailored and evidenced\n• Whether your skills mirror the job description\n• Whether your bullets use strong action verbs and quantified outcomes\n• Any clichés or weak language to remove\n• What is missing that would strengthen the application\n\nYou can also ask me to:\n• Rewrite a weak section in full\n• Help you tailor your CV for a specific job advert (paste it)\n• Check whether your CV would pass ATS screening\n• Suggest how to frame experience you are not sure how to present\n• Review a specific section for a specific sector\n\nPaste your CV or section below to get started."}]);
  const [input,setInput] = useState("");
  const [loading,setLoading] = useState(false);
  const bottomRef = useRef(null);
  useEffect(()=>{bottomRef.current?.scrollIntoView({behavior:"smooth"});},[messages]);

  const PROMPTS = [
    "Review my personal profile — be specific",
    "Is my skills section strong enough for ATS?",
    "Rewrite this experience bullet to be stronger",
    "How do I frame a career change on my CV?",
    "Check if this section is too vague",
    "Help me tailor my CV for this job advert",
  ];

  async function send(){
    if(!input.trim()||loading) return;
    const userMsg = input.trim();
    setInput("");
    const newMsgs = [...messages,{role:"user",content:userMsg}];
    setMessages(newMsgs);
    setLoading(true);
    try{
      const res = await fetch("/api/chat",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({
        model:"claude-sonnet-4-5-20250929",
        max_tokens:1000,
        system:`You are the TASS CV Coach — a direct, expert careers coach helping young people (16–29) in Scotland write and improve CVs for Modern Apprenticeship applications.

Your approach:
- Specific and direct — no vague encouragement. Tell them exactly what is weak and exactly what to write instead
- Evidence-focused — every claimed skill must be backed by a specific example. If it is not, flag it explicitly
- Action-verb driven — every experience bullet should start with a strong verb (managed, delivered, developed, resolved, organised, trained, reduced, increased)
- CAR formula — Context, Action, Result — for all experience bullets
- ATS awareness — CVs must use exact keywords from job descriptions
- Tailoring — generic CVs fail. Every application needs a tailored profile and skills section

When reviewing a CV or section:
1. Start with what is working (1-2 sentences maximum — do not over-praise)
2. List specific issues — be direct and precise, one per bullet
3. For each issue, show an improved version of the exact text
4. End with the single most important change to make first

When rewriting content:
- Use only the information the user has given — do not invent experience
- Use strong action verbs
- Include quantification wherever the user has given numbers
- Match the language to an apprenticeship context

Key principles:
- I not we — always
- Quantify — numbers beat vague descriptions every time
- No clichés: hardworking, team player, quick learner — only accepted if immediately evidenced
- Relevance — every line must serve the application
- Scottish context: National 5s and Highers (not GCSEs/A-levels), SCQF, SDS, Apprenticeships.Scot, MyJobScotland

Keep responses mobile-friendly. Use short paragraphs and bullet points. Be direct — this person needs honest, actionable feedback, not reassurance.`,
        messages:newMsgs.map(m=>({role:m.role,content:m.content}))
      })});
      const data = await res.json();
      const reply = data.content?.[0]?.text || "Connection issue — please try again.";
      setMessages([...newMsgs,{role:"assistant",content:reply}]);
    }catch{
      setMessages([...newMsgs,{role:"assistant",content:"Connection issue — please try again."}]);
    }
    setLoading(false);
  }

  return (
    <div style={{display:"flex",flexDirection:"column",height:"calc(100vh - 180px)",minHeight:480}}>
      <div style={{background:"#EFF6FF",borderLeft:`3px solid ${TEAL}`,borderRadius:8,padding:"9px 13px",marginBottom:10}}>
        <p style={{color:"#1A5276",fontSize:13,margin:0}}>💡 Paste your CV draft or any single section. The coach gives specific, line-by-line feedback and rewrites.</p>
      </div>
      <div style={{display:"flex",gap:6,marginBottom:10,overflowX:"auto",paddingBottom:4}}>
        {PROMPTS.map((p,i) => <button key={i} onClick={()=>setInput(p)} style={{background:TEAL+"15",border:`1px solid ${TEAL}40`,color:TEAL,borderRadius:99,padding:"5px 11px",whiteSpace:"nowrap",fontSize:11,fontWeight:600,cursor:"pointer",flexShrink:0,fontFamily:"inherit"}}>{p}</button>)}
      </div>
      <div style={{flex:1,overflowY:"auto",display:"flex",flexDirection:"column",gap:12,paddingRight:4,paddingBottom:8}}>
        {messages.map((m,i) => (
          <div key={i} style={{display:"flex",justifyContent:m.role==="user"?"flex-end":"flex-start"}}>
            <div style={{maxWidth:"88%",padding:"10px 14px",borderRadius:m.role==="user"?"14px 14px 4px 14px":"14px 14px 14px 4px",background:m.role==="user"?NAVY:WHITE,color:m.role==="user"?WHITE:NAVY,fontSize:13,lineHeight:1.7,whiteSpace:"pre-wrap",border:m.role==="assistant"?"1px solid #E2E8F0":"none",boxShadow:m.role==="assistant"?"0 1px 4px rgba(0,0,0,0.06)":"none"}}>
              {m.content}
            </div>
          </div>
        ))}
        {loading && (
          <div style={{display:"flex",justifyContent:"flex-start"}}>
            <div style={{background:WHITE,border:"1px solid #E2E8F0",borderRadius:"14px 14px 14px 4px",padding:"11px 15px",boxShadow:"0 1px 4px rgba(0,0,0,0.06)"}}>
              <div style={{display:"flex",gap:4}}>{[0,1,2].map(i=><div key={i} style={{width:6,height:6,background:TEAL,borderRadius:99,animation:`b 1.2s ${i*0.2}s infinite`}}/>)}</div>
            </div>
          </div>
        )}
        <div ref={bottomRef}/>
      </div>
      <div style={{display:"flex",gap:8,marginTop:10}}>
        <textarea value={input} onChange={e=>setInput(e.target.value)} onKeyDown={e=>{if(e.key==="Enter"&&!e.shiftKey){e.preventDefault();send();}}} placeholder="Paste your CV draft or section here, or ask a specific question..." rows={3} style={{flex:1,background:WHITE,border:"1px solid #E2E8F0",borderRadius:10,padding:"10px 13px",color:NAVY,fontSize:13,fontFamily:"inherit",resize:"none",minHeight:60,boxSizing:"border-box",lineHeight:1.65}}/>
        <button onClick={send} disabled={loading||!input.trim()} style={{background:input.trim()?TEAL:"#E2E8F0",border:"none",color:input.trim()?WHITE:"#999",borderRadius:10,padding:"0 16px",cursor:input.trim()?"pointer":"default",fontSize:20}}>↑</button>
      </div>
      <style>{`@keyframes b{0%,80%,100%{transform:translateY(0)}40%{transform:translateY(-6px)}}`}</style>
    </div>
  );
}

// ─── APP ──────────────────────────────────────────────────────────────────────
export default function TASSCVBuilder(){
  const [tab,setTab] = useState("home");
  const current = TABS.find(t=>t.id===tab);
  return (
    <div style={{fontFamily:"'Segoe UI', system-ui, sans-serif",background:GREY,minHeight:"100vh",color:NAVY}}>
      <style>{`* { box-sizing: border-box; } ::-webkit-scrollbar { width: 4px; } ::-webkit-scrollbar-track { background: ${GREY}; } ::-webkit-scrollbar-thumb { background: #CBD5E1; border-radius: 4px; } textarea:focus, button:focus { outline: 2px solid ${TEAL}; outline-offset: 2px; }`}</style>
      {tab !== "home" && (
        <div style={{background:`linear-gradient(135deg, ${NAVY} 0%, #1A3060 100%)`,padding:"12px 16px",display:"flex",alignItems:"center",gap:12,position:"sticky",top:0,zIndex:100,boxShadow:"0 2px 8px rgba(0,0,0,0.15)"}}>
          <TASSLogo size="sm" theme="dark"/>
          <div style={{width:1,height:32,background:"rgba(255,255,255,0.15)",margin:"0 4px"}}/>
          <div style={{flex:1}}>
            <div style={{color:"rgba(255,255,255,0.6)",fontWeight:700,fontSize:11,textTransform:"uppercase",letterSpacing:0.5}}>CV Builder</div>
            <div style={{color:WHITE,fontSize:13,fontWeight:700,marginTop:2}}>{current?.icon} {current?.label}</div>
          </div>
          <button onClick={()=>setTab("home")} style={{
            display:"flex",flexDirection:"column",alignItems:"center",gap:2,
            background:"rgba(255,255,255,0.1)",border:"1px solid rgba(255,255,255,0.2)",
            borderRadius:8,padding:"5px 10px",cursor:"pointer",flexShrink:0,fontFamily:"inherit",
          }}>
            <span style={{fontSize:14}}>⬅️</span>
            <span style={{color:"rgba(255,255,255,0.8)",fontSize:8,fontWeight:700,textTransform:"uppercase",letterSpacing:0.5,whiteSpace:"nowrap"}}>Module</span>
          </button>
          <a href="https://theapprenticeshipsuccesssystem.co.uk" style={{
            display:"flex",flexDirection:"column",alignItems:"center",gap:2,
            textDecoration:"none",background:"rgba(255,255,255,0.1)",
            border:"1px solid rgba(255,255,255,0.2)",borderRadius:8,padding:"5px 10px",flexShrink:0,
          }}>
            <span style={{fontSize:14}}>🏠</span>
            <span style={{color:"rgba(255,255,255,0.8)",fontSize:8,fontWeight:700,textTransform:"uppercase",letterSpacing:0.5,whiteSpace:"nowrap"}}>All Modules</span>
          </a>
        </div>
      )}
      <div style={{maxWidth:640,margin:"0 auto",padding:"20px 16px 110px"}}>
        {tab==="home"     && <HomeModule setTab={setTab}/>}
        {tab==="mindset"  && <MindsetModule/>}
        {tab==="sections" && <SectionsModule/>}
        {tab==="cohorts"  && <CohortsModule/>}
        {tab==="sectors"  && <SectorsModule/>}
        {tab==="examples" && <ExamplesModule/>}
        {tab==="builder"  && <BuilderModule/>}
        {tab==="review"   && <ReviewModule/>}
      </div>
      <div style={{position:"fixed",bottom:0,left:0,right:0,background:WHITE,borderTop:"1px solid #E2E8F0",display:"flex",justifyContent:"center",padding:"8px 2px 12px",zIndex:100,boxShadow:"0 -2px 12px rgba(0,0,0,0.06)"}}>
        {TABS.map(t => (
          <button key={t.id} onClick={()=>setTab(t.id)} style={{flex:1,maxWidth:60,background:"none",border:"none",cursor:"pointer",padding:"5px 2px",display:"flex",flexDirection:"column",alignItems:"center",gap:2}}>
            <div style={{fontSize:14,filter:tab===t.id?"none":"grayscale(1) opacity(0.35)"}}>{t.icon}</div>
            <div style={{fontSize:7,color:tab===t.id?TEAL:"#999",fontWeight:tab===t.id?800:400,textTransform:"uppercase",letterSpacing:"0.02em"}}>{t.label.substring(0,5)}</div>
            {tab===t.id && <div style={{width:14,height:2,background:TEAL,borderRadius:2}}/>}
          </button>
        ))}
      </div>
    </div>
  );
}
