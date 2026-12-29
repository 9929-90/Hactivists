import React from 'react';
import {Link} from 'react-router-dom';
import {SERVICES,TRAININGS,company,NUM1,NUM2,tel,industries,FAQ} from './data.js';
import {HowWeWork} from './Extra.jsx';
import {Icon,Count,Words,Tag,useReveal,FaqSection} from './ui.jsx';
import {SvcCard,TCard} from './cards.jsx';
import {openConsult} from './bus.js';
import {Strip,Bento,Industries,Process} from './sections.jsx';

export default function Home(){useReveal();
return <>
<section className="hero bs sx"><div className="wrap">
<div>
<h1 className="brand"><span>Hacktivists <svg className="sx-shield" viewBox="0 0 48 54" aria-hidden="true"><path d="M24 3l20 8v15c0 13-8 21-20 25C12 47 4 39 4 26V11z"/><circle cx="24" cy="23" r="5"/><path d="M22 27h4l2 11h-8z"/></svg></span><span>Security</span></h1>
<h2 className="tagline">Cybersecurity Confidence. Compliance Simplified.</h2>
</div>
<div className="sx-side">
<p className="lead">Expert-led ISO 27001, SOC 2 and DPDP compliance, from risk assessment to audit readiness.</p>
<div className="sx-stats"><p><b>350+</b><span>audits</span></p><p><b>150+</b><span>SOC 2 attestations</span></p></div>
<div className="row"><button className="btn btn-primary" onClick={openConsult}>Book a Free Consultation</button><Link className="btn btn-ghost" to="/services">View Services</Link></div>
</div></div>
<div className="sx-horizon"><Strip/></div></section>

<section className="sec"><div className="wrap"><div className="sh"><Tag>OUR CAPABILITIES</Tag><h2 data-w><Words parts={[['Cybersecurity & Compliance Services']]}/></h2><p data-r>Turnkey consulting, penetration testing, and fractional leadership delivered by certified lead auditors.</p></div>
<Bento/><div className="row c" data-r><Link className="btn btn-ghost" to="/services">View All Services<Icon n="right" s={18}/></Link></div></div></section>

<section className="sec alt"><div className="wrap"><div className="sh"><Tag red>THE HACKTIVISTS ACADEMY</Tag><h2 data-w><Words parts={[['IT Security Training According to Industry Requirements']]}/></h2><p data-r>Over 40 offensive security and penetration testing courses taught live by practicing hackers with 24/7 dedicated cyber range access.</p></div>
<div className="tg">{TRAININGS.slice(0,8).map((t,i)=><TCard key={t.id} t={t} i={i}/>)}</div>
<div className="row c" data-r><Link className="btn btn-primary" to="/training">Explore All 40+ Certifications<Icon n="right" s={18}/></Link></div></div></section>

<Industries/>


<Process/>
<FaqSection items={FAQ.home}/>

</>}
