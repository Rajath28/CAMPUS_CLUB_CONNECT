import { useEffect, useMemo, useState } from 'react';
import { getClubs, getEvents, createEvent, sendCollaboration } from './api';

export default function App() {
  const [clubs, setClubs] = useState([]);
  const [events, setEvents] = useState([]);
  const [query, setQuery] = useState('');
  const [notice, setNotice] = useState('');
  const [eventForm, setEventForm] = useState({ title:'', club:'', date:'', location:'', description:'' });
  const [collabForm, setCollabForm] = useState({ clubName:'', college:'', partnerClub:'', message:'', contactEmail:'' });

  async function refresh() {
    try { const [c,e] = await Promise.all([getClubs(), getEvents()]); setClubs(c); setEvents(e); }
    catch (err) { setNotice(`API error: ${err.message}. Ensure backend and MongoDB are running.`); }
  }
  useEffect(() => { refresh(); }, []);
  const filtered = useMemo(() => clubs.filter(c => `${c.name} ${c.college} ${c.category}`.toLowerCase().includes(query.toLowerCase())), [clubs, query]);

  async function submitEvent(e) {
    e.preventDefault();
    try { await createEvent(eventForm); setEventForm({ title:'', club:'', date:'', location:'', description:'' }); setNotice('Event created!'); refresh(); }
    catch (err) { setNotice(err.message); }
  }
  async function submitCollab(e) {
    e.preventDefault();
    try { await sendCollaboration(collabForm); setCollabForm({ clubName:'', college:'', partnerClub:'', message:'', contactEmail:'' }); setNotice('Collaboration request sent!'); }
    catch (err) { setNotice(err.message); }
  }

  return <main className="shell">
    <header className="hero"><div className="eyebrow">CAMPUS • COMMUNITY • COLLABORATION</div><h1>CampusClub<span>Connect</span></h1>
      <p>Discover clubs, meet communities from other colleges, and create events together.</p>
      <div className="stats"><div><b>{clubs.length}</b><small>Clubs</small></div><div><b>{events.length}</b><small>Events</small></div><div><b>One</b><small>Campus network</small></div></div>
    </header>
    {notice && <div className="notice">{notice}<button onClick={() => setNotice('')}>×</button></div>}
    <section><div className="section-heading"><div><label>EXPLORE</label><h2>Find your community</h2></div><input className="search" placeholder="Search clubs, colleges, categories…" value={query} onChange={e=>setQuery(e.target.value)}/></div>
      <div className="cards">{filtered.map(club=><article className="club card" key={club._id}><span className="tag">{club.category}</span><h3>{club.name}</h3><p className="muted">{club.college}</p><p>{club.description}</p></article>)}
      {!filtered.length && <p className="muted">No clubs found. Run the seed command to add sample clubs.</p>}</div>
    </section>
    <section><div className="section-heading"><div><label>WHAT'S HAPPENING</label><h2>Upcoming events</h2></div></div>
      <div className="cards">{events.map(ev=><article className="card event" key={ev._id}><span className="tag">{ev.date}</span><h3>{ev.title}</h3><p className="muted">{ev.club} · {ev.college}</p><p>{ev.location}</p><p>{ev.description}</p></article>)}</div>
    </section>
    <section className="forms"><article className="card"><label>HOST AN EVENT</label><h2>Create an event</h2><form onSubmit={submitEvent}>
      <input required placeholder="Event title" value={eventForm.title} onChange={e=>setEventForm({...eventForm,title:e.target.value})}/>
      <input required placeholder="Club name" value={eventForm.club} onChange={e=>setEventForm({...eventForm,club:e.target.value})}/>
      <input required type="date" value={eventForm.date} onChange={e=>setEventForm({...eventForm,date:e.target.value})}/>
      <input placeholder="Location" value={eventForm.location} onChange={e=>setEventForm({...eventForm,location:e.target.value})}/>
      <textarea placeholder="Description" value={eventForm.description} onChange={e=>setEventForm({...eventForm,description:e.target.value})}/>
      <button>Create event</button></form></article>
      <article className="card"><label>WORK TOGETHER</label><h2>Request collaboration</h2><form onSubmit={submitCollab}>
      <input required placeholder="Your club name" value={collabForm.clubName} onChange={e=>setCollabForm({...collabForm,clubName:e.target.value})}/>
      <input required placeholder="Your college" value={collabForm.college} onChange={e=>setCollabForm({...collabForm,college:e.target.value})}/>
      <input placeholder="Partner club (optional)" value={collabForm.partnerClub} onChange={e=>setCollabForm({...collabForm,partnerClub:e.target.value})}/>
      <input required type="email" placeholder="Contact email" value={collabForm.contactEmail} onChange={e=>setCollabForm({...collabForm,contactEmail:e.target.value})}/>
      <textarea required placeholder="Tell them about your idea" value={collabForm.message} onChange={e=>setCollabForm({...collabForm,message:e.target.value})}/>
      <button>Send request</button></form></article></section>
    <footer>CampusClubConnect · A college collaboration project</footer>
  </main>;
}
