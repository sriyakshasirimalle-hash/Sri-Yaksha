import {useEffect,useRef,useState} from 'react';
import {ArrowDown,ArrowUpRight,Pause,Play} from 'lucide-react';
import {Link} from 'react-router-dom';

const VIDEO=import.meta.env.VITE_HERO_VIDEO_URL?.trim();

export function CinematicHero(){
 const video=useRef<HTMLVideoElement>(null);
 const hero=useRef<HTMLElement>(null);
 const [reduced,setReduced]=useState(()=>window.matchMedia('(prefers-reduced-motion: reduce)').matches);
 const [paused,setPaused]=useState(false);
 const [failed,setFailed]=useState(false);
 const [visible,setVisible]=useState(true);
 useEffect(()=>{
  const mq=window.matchMedia('(prefers-reduced-motion: reduce)');
  const change=()=>setReduced(mq.matches);
  mq.addEventListener('change',change);
  const io=new IntersectionObserver(entries=>setVisible(entries[0]?.isIntersecting??true),{threshold:.05});
  if(hero.current)io.observe(hero.current);
  return()=>{mq.removeEventListener('change',change);io.disconnect();};
 },[]);
 useEffect(()=>{
  const element=video.current;
  if(!element)return;
  if(reduced||paused||!visible||failed){element.pause();return;}
  void element.play().catch(()=>{setPaused(true);});
 },[reduced,paused,visible,failed]);
 return <section ref={hero} className="cinematic-hero relative min-h-screen overflow-hidden" aria-labelledby="main-title">
  <div className="cinematic-media absolute inset-0" aria-hidden="true">
   <img src="/images/studio-poster.jpg" alt="" className="absolute inset-0 w-full h-full object-cover" fetchPriority="high"/>
   {!reduced&&!failed&&<video ref={video} className="absolute inset-0 w-full h-full object-cover" poster="/images/studio-poster.jpg" autoPlay muted loop playsInline preload="metadata" onError={()=>setFailed(true)}>{VIDEO?<source src={VIDEO}/>:<><source src="/images/studio-motion.webm" type="video/webm"/><source src="/images/studio-motion.mp4" type="video/mp4"/></>}</video>}
  </div>
  <div className="cinematic-shade absolute inset-0" aria-hidden="true"/>
  <div className="cinematic-content relative z-10 flex flex-col justify-end min-h-screen">
   <div className="cinematic-copy">
    <Link to="/about" className="cinematic-kicker group">Software development &amp; IT services <ArrowUpRight size={14} className="transition-transform duration-200 group-hover:translate-x-0.5"/></Link>
    <h1 id="main-title">Creating technology.<br/><span>Building tomorrow.</span></h1>
    <p>We build thoughtful websites, software and digital experiences for businesses ready to move forward.</p>
    <Link to="/contact" className="cinematic-cta group">Start a project <ArrowUpRight size={17} className="transition-transform duration-200 group-hover:translate-x-0.5"/></Link>
   </div>
   <div className="cinematic-bottom">
    <a href="#discover" className="cinematic-scroll">Discover our work <ArrowDown size={16}/></a>
    {!reduced&&!failed&&<button type="button" className="cinematic-play" onClick={()=>setPaused(p=>!p)} aria-label={paused?'Play background motion':'Pause background motion'}>{paused?<Play size={16}/>:<Pause size={16}/>}</button>}
   </div>
  </div>
 </section>
}
