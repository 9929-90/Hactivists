import React,{useRef,useState} from 'react';
import {Link} from 'react-router-dom';
import {SERVICES,industries,iconOf} from './data.js';
import {Icon,Tag} from './ui.jsx';
import {img,SERVICE_IMG,INDUSTRY_IMG} from './images.js';
const STD=['ISO 27001','SOC 2','ISO 42001','DPDP Act','HIPAA','PCI DSS','OWASP','MITRE ATT&CK'];
export const Strip=()=><div className="strip" aria-label="Standards we work with"><div>{[0,1].map(k=><ul key={k} aria-hidden={k===1||undefined}>{STD.map(s=><li key={s}>{s}</li>)}</ul>)}</div></div>;
export const Bento=()=><div className="bn">{SERVICES.slice(0,6).map((s,i)=><Link key={s.id} to={'/services/'+s.id} className="bn-c"><img src={img(SERVICE_IMG[i])} alt="" loading="lazy"/><h3>{s.title}</h3><p>{s.summary}</p></Link>)}</div>;
export function Industries(){const r=useRef();const by=d=>r.current.scrollBy({left:d*316,behavior:'smooth'});
return <section className="sec"><div className="wrap"><div className="iv-h"><div><h2>Industries we protect</h2><p>Security programs shaped around how each sector actually works.</p></div><div><button aria-label="Previous" onClick={()=>by(-1)}><Icon n="back" s={18}/></button><button aria-label="Next" onClick={()=>by(1)}><Icon n="arrow" s={18}/></button></div></div>
<div className="iv" ref={r}>{industries.map(([n,d],i)=><Link key={n} to="/contact" state={{note:n}} className={'iv-c k'+i%3}><img src={img(INDUSTRY_IMG[n],600)} alt="" loading="lazy"/><h3>{n}</h3><p>{d}</p><span className="iv-m">Explore more <Icon n="arrow" s={14}/></span></Link>)}</div></div></section>}
export const AboutBlock=()=><section className="sec ab"><div className="wrap"><p className="ab-big">We simplify cybersecurity and compliance, helping organizations build stronger, safer and more resilient businesses.</p></div><Strip/><div className="wrap ab-r"><div><p>We bridge the gap between regulatory requirements and practical implementation with tailored guidance, actionable recommendations and structured compliance roadmaps.</p><Link to="/about">About us ↗</Link></div></div></section>;
const ST=[['Scope & align','We learn your goals, systems and deadlines, then agree the scope in writing.','compass'],['Execute','Hands-on testing, audit or control building, with your team kept in the loop.','terminal'],['Report & prioritise','Findings ranked by business risk, with fixes your engineers can act on.','book'],['Support & retest','We help you close findings and verify the fixes.','shieldcheck']];
const FL=[['#00a0e9','M10 4a6 6 0 100 12 6 6 0 000-12zM14.5 14.5L20 20'],['#fbb416','M5 5h14v16H5zM8 3v4M16 3v4M8 11h8M8 14h8M8 17h5'],['#58595b','M3 5h18v12H3zM9 21h6M12 17v4'],['#d9d9db','M3 17l6-6 4 4 8-8M15 7h6v6']];
export function Process(){
return <section className="sec fl"><div className="wrap"><h2>How it works</h2><p className="fl-sub">Four steps from scope to verified fixes.</p>
<ol>{ST.map(([t,d],i)=><li key={t}><span className="fl-ic" style={{background:FL[i][0]}}><svg viewBox="0 0 24 24" aria-hidden="true"><path d={FL[i][1]}/></svg></span><small>Step {i+1}</small><h3>{t}</h3><p>{d}</p></li>)}</ol></div></section>}
