import {useEffect,useRef,useState,type FormEvent,type PointerEvent} from 'react';
import {Link,NavLink,Outlet,useLocation,useSearchParams} from 'react-router-dom';
import {useData} from '../hooks/useData';
import {useTitle} from '../hooks/useTitle';
import {api,errorText} from '../services/api';
import type {CatalogItem,Page} from '../types';
const links=[['/','Home'],['/about','About'],['/services','Services'],['/portfolio','Portfolio']];
const WA='https://wa.me/919390052377?text='+encodeURIComponent('Hello Sri Yaksha Technologies, I would like to discuss a project.');
const Wa=({cls,children}:{cls:string;children:string})=><a className={cls} href={WA} target="_blank" rel="noopener noreferrer">{children}</a>;
const Logo=()=><Link to="/" className="pill logo"><img src="/images/syt-logo.png" alt="Sri Yaksha Technologies"/></Link>;

export function SiteLayout(){
 const {pathname}=useLocation();const [open,setOpen]=useState(false);
 useEffect(()=>{setOpen(false);scrollTo(0,0);},[pathname]);
 return <div className="syt">
  <header><Logo/><button className="pill burger" aria-expanded={open} onClick={()=>setOpen(!open)}>Menu</button>
   <nav className={open?'pill open':'pill'}>{links.map(([to,l])=><NavLink key={to} to={to} end>{l}</NavLink>)}</nav>
   <Link to="/contact" className="btn">Contact us</Link></header>
  <main><Outlet/></main>
  <footer><Logo/><p>Creating technology. Building tomorrow. Telangana, India.</p><p><a href="tel:+919390052377">Call +91 93900 52377</a></p>
   <nav>{[...links,['/contact','Contact'],['/privacy-policy','Privacy'],['/terms-and-conditions','Terms']].map(([to,l])=><Link key={to} to={to}>{l}</Link>)}</nav></footer>
 <Wa cls="wa">WhatsApp</Wa>
 </div>;
}

/* 3D scene: follows the pointer, and can be dragged to spin */
function Scene(){
 const ref=useRef<HTMLDivElement>(null),drag=useRef({x:0,spin:0,on:false});
 const move=(e:PointerEvent)=>{const el=ref.current!,r=el.getBoundingClientRect(),d=drag.current;
  if(d.on){d.spin+=(e.clientX-d.x)*.4;d.x=e.clientX;}
  el.style.setProperty('--ry',((e.clientX-r.left)/r.width-.5)*24+d.spin+'deg');
  el.style.setProperty('--rx',-((e.clientY-r.top)/r.height-.5)*14+'deg');};
 return <div ref={ref} className="scene" aria-hidden="true" onPointerMove={move}
   onPointerDown={e=>{drag.current.on=true;drag.current.x=e.clientX;e.currentTarget.setPointerCapture(e.pointerId);}}
   onPointerUp={()=>{drag.current.on=false;}} onPointerCancel={()=>{drag.current.on=false;}}>
  <div className="world">
   <div className="laptop"><div className="lid"><img src="/images/dash.jpg" alt="" draggable={false}/></div><div className="base"/></div>
   <div className="phone"><img src="/images/phone.jpg" alt="" draggable={false}/></div>
   <div className="mouse"/><i className="ring"/><i className="orb"/><i className="orb small"/><i className="cube"/>
  </div></div>;
}

const offers=[['Websites','Fast, responsive sites that win customers.','code','website-development'],
 ['Mobile apps','Apps your users enjoy opening every day.','phone','mobile-app-development'],
 ['Business software','Automation and dashboards that save hours.','desk','custom-software-development']];
const steps=[['Discover','We learn your goals and users.'],['Design','We plan screens and architecture.'],['Develop','We build and test.'],['Deliver','We launch and hand over.']];

export function Home(){
 useTitle('Creating Technology. Building Tomorrow.');
 return <>
  <section className="hero">
   <div className="copy"><h1>Ideas built into software that works.</h1>
    <p>Websites, mobile apps and automation for businesses ready to grow.</p>
    <Link to="/contact" className="btn">Start your project</Link> <Link to="/services" className="btn ghost">Explore services</Link></div>
   <Scene/>
   <div className="side">{offers.map(([t,,img,slug])=><Link key={t} to={'/services#'+slug}><b>{t}</b><img src={`/images/${img}.jpg`} alt=""/></Link>)}</div>
   <div className="bar"><span>Your digital transformation partner</span><a href="#work">Explore more</a></div>
  </section>
  <section className="block" id="work"><h2>What we build for you</h2>
   <div className="cards">{offers.map(([t,d,img,slug])=><Link className="card" key={t} to={'/services#'+slug}><img src={`/images/${img}.jpg`} alt="" loading="lazy"/><h3>{t}</h3><p>{d}</p></Link>)}</div></section>
  <section className="block"><h2>From first call to launch</h2>
   <ol className="steps">{steps.map(([t,d])=><li key={t}><h3>{t}</h3><p>{d}</p></li>)}</ol></section>
  <section className="block cta"><h2>Have an idea? Let’s build it.</h2><Link to="/contact" className="btn">Talk to us</Link></section>
 </>;
}

export function Contact(){
 useTitle('Contact');const [params]=useSearchParams();
 const {data}=useData<Page<CatalogItem>>('/services?limit=100');
 const [service,setService]=useState(params.get('service')||''),[budget,setBudget]=useState('');
 const [busy,setBusy]=useState(false),[note,setNote]=useState(''),[ok,setOk]=useState(false);
 async function submit(e:FormEvent<HTMLFormElement>){
  e.preventDefault();const form=e.currentTarget,f=Object.fromEntries(new FormData(form));setBusy(true);setNote('');
  try{await api.post('/inquiries',{...f,budget,serviceId:service||undefined});setOk(true);form.reset();setBudget('');setService('');}
  catch(err){setOk(false);setNote(errorText(err));}finally{setBusy(false);}
 }
 const field=(name:string,label:string,type='text',required=true,max=120)=><label>{label}<input name={name} type={type} required={required} maxLength={max} minLength={name==='name'?2:undefined}/></label>;
 return <section className="contact">
  <div><h1>Let’s build something great together.</h1><p>Tell us what you need. Your message goes straight to our team.</p><p><a href="tel:+919390052377"><b>+91 93900 52377</b></a></p><Wa cls="btn green">Chat on WhatsApp</Wa><Scene/></div>
  {ok?<div className="sent" role="status"><span aria-hidden="true">✓</span><h2>Message sent.</h2><p>We have received your inquiry.</p><Wa cls="btn green">Chat on WhatsApp</Wa><button className="btn" onClick={()=>{setOk(false);setNote('');}}>Send another message</button></div>:
  <form onSubmit={submit}>
   <div className="two">{field('name','Full name')}{field('email','Email','email',true,254)}{field('phone','Phone','tel',true,25)}{field('company','Company (optional)','text',false,160)}</div>
   <label>Service<select value={service} onChange={e=>setService(e.target.value)}><option value="">Other / not sure</option>{data?.items.map(s=><option key={s.id} value={s.id}>{s.title}</option>)}</select></label>
   <fieldset><legend>Budget (optional)</legend>{['Under ₹50,000','₹50,000 – ₹1 lakh','₹1 – ₹5 lakh','Above ₹5 lakh','Need guidance'].map(b=><button type="button" key={b} aria-pressed={budget===b} onClick={()=>setBudget(budget===b?'':b)}>{b}</button>)}</fieldset>
   <label>Project details<textarea name="message" required minLength={10} maxLength={4000} rows={5}/></label>
   <input className="trap" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true"/>
   <button className="btn" disabled={busy}>{busy?'Sending…':'Send message'}</button>
   {note&&<p role="alert" className="bad">{note}</p>}
   <small>By sending, you accept our <Link to="/privacy-policy">Privacy Policy</Link>.</small>
  </form>}
 </section>;
}
