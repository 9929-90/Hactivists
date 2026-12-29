import React from 'react';
import {Link} from 'react-router-dom';
import {SERVICES} from './data.js';
import {INFRA} from './data/infra.js';
import {MenuCol} from './MenuCol.jsx';
export default function ServicesMenu(){return <div className="pm">
<MenuCol title="IT InfoSec">{SERVICES.map(s=><Link key={s.id} to={'/services/'+s.id}>{s.title}</Link>)}</MenuCol>
<MenuCol title="IT Infra">{INFRA.map(a=><Link key={a.id} to={'/infrastructure#'+a.id}>{a.name}</Link>)}</MenuCol></div>}
