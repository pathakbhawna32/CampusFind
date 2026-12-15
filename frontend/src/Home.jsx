import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Search, ShieldCheck, Users, ClipboardPlus, Handshake, Smartphone, BookOpen, Gem, Shirt, FileText, Package, ChevronDown } from 'lucide-react';
import './home.css';

const features = [[Search,'Smart matching','Discover potential matches between lost and found reports.'],[ShieldCheck,'Secure claims','Submit private ownership proof for administrator review.'],[Users,'Campus community','Help fellow students recover their belongings.']];
const steps = [[ClipboardPlus,'Report an item','Sign in and share the item details, date and location.'],[Search,'Discover matches','Explore reports and potential matches in your dashboard.'],[Handshake,'Recover securely','Submit a claim and coordinate verified handover.']];
const categories = [[Smartphone,'Electronics'],[BookOpen,'Books'],[Gem,'Accessories'],[Shirt,'Clothing'],[FileText,'Documents'],[Package,'Other']];
const faqs = [['How do I report an item?','Create an account or sign in, then choose Report lost or Report found in your student dashboard.'],['How does matching work?','CampusFind compares report details to suggest possible matches. A match is not proof of ownership.'],['How do I claim an item?','Open a found item and submit private ownership proof for administrator review.'],['Can I track my reports?','Yes. Your student dashboard includes My reports, My claims and Notifications.']];
export default function HomePage({user}) {
 const destination = user ? '/dashboard' : '/signin';
 return <div className="cf-home">
  <section className="cf-hero">
   <div className="cf-orb cf-orb-one" aria-hidden="true"/><div className="cf-orb cf-orb-two" aria-hidden="true"/>
   <div className="cf-hero-content">
    <span className="cf-pill"><span/> Your smart campus companion</span>
    <h1>Lost something on campus?<br/><span>Let's find it together.</span></h1>
    <p>CampusFind connects students who lose and find things within their college — fast, smart, and secure.</p>
    <div className="cf-actions"><Link className="cf-primary" to={destination}>{user?'Open Dashboard':'Get Started'} <ArrowRight size={20}/></Link><a className="cf-secondary" href="#cf-how">How It Works</a></div>
    <a className="cf-scroll" href="#cf-how" aria-label="Scroll to how it works"><ChevronDown/></a>
   </div>
  </section>
  <section className="cf-feature-grid" aria-label="Platform features">{features.map(([Icon,title,description])=><article className="cf-card" key={title}><Icon/><h3>{title}</h3><p>{description}</p></article>)}</section>
  <section className="cf-section" id="cf-how"><span className="cf-kicker">SIMPLE AND SECURE</span><h2>Find. Connect. Recover.</h2><p>Three simple steps to recover your belongings.</p><div className="cf-feature-grid">{steps.map(([Icon,title,description],i)=><article className="cf-card" key={title}><span className="cf-step">0{i+1}</span><Icon/><h3>{title}</h3><p>{description}</p></article>)}</div></section>
  <section className="cf-section"><span className="cf-kicker">WHAT YOU CAN REPORT</span><h2>Every belonging matters.</h2><div className="cf-category-grid">{categories.map(([Icon,title])=><Link to={user?'/dashboard':'/signin'} className="cf-card cf-category" key={title}><Icon/><span>{title}</span></Link>)}</div></section>
  <section className="cf-section cf-faq"><span className="cf-kicker">NEED HELP?</span><h2>Frequently asked questions</h2>{faqs.map(([q,a])=><details key={q}><summary>{q}</summary><p>{a}</p></details>)}</section>
  <section className="cf-cta"><h2>Together, we make finding easier.</h2><p>Be part of a more connected campus.</p><Link className="cf-primary" to={user?'/dashboard':'/signup'}>{user?'Open Dashboard':'Join CampusFind'} <ArrowRight size={20}/></Link></section>
 </div>;
}
