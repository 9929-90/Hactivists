import React from 'react';
import {INFRA} from './data/infra.js';
import {Icon,useReveal,PageHero} from './ui.jsx';
import {openConsult} from './bus.js';
export default function Infra(){useReveal();return <>
<PageHero tag="IT INFRA" title="IT Infrastructure Services" lead="Design, management and support for your networks, cloud, applications, servers, devices and offices."><nav className="inf-nav" aria-label="Infrastructure areas">{INFRA.map(a=><a key={a.id} href={'#'+a.id}>{a.name}</a>)}</nav></PageHero>
<section className="sec tight"><div className="wrap">{INFRA.map(a=><div className="inf" id={a.id} key={a.id} data-r><h2><Icon n={a.icon} s={22}/>{a.title}</h2><dl>{a.items.map(([t,d])=><div key={t}><dt>{t}</dt><dd>{d}</dd></div>)}</dl></div>)}
<div className="row c"><button className="btn btn-primary" onClick={openConsult}>Book a Free Consultation</button></div></div></section></>}
