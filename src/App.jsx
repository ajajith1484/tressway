import { useEffect, useRef, useState } from 'react';
import { Link, NavLink, Route, Routes, useLocation, useParams, useSearchParams } from 'react-router-dom';
import { AnimatePresence, motion, useReducedMotion, useScroll, useSpring, useTransform } from 'motion/react';
import Lenis from 'lenis';
import { courses, day, faqs, school } from './content.js';
import { Mark, Tool } from './art.jsx';
import HeroHair from './HeroHair.jsx';
import TermScene from './TermScene.jsx';

const ease = [0.2, 0.7, 0.2, 1];

function useTitle(t) {
  useEffect(() => { document.title = t ? `${t} | Tressway` : 'Tressway School of Beauty'; }, [t]);
}

function Rise({ children, delay = 0, className }) {
  return (
    <motion.div className={className} initial={{ y: 36, opacity: 0 }} whileInView={{ y: 0, opacity: 1 }} viewport={{ once: true, margin: '0px 0px -8% 0px' }} transition={{ duration: 0.8, delay, ease }}>
      {children}
    </motion.div>
  );
}

function Header() {
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();
  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    if (!open) return;
    const esc = (e) => e.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', esc);
    return () => window.removeEventListener('keydown', esc);
  }, [open]);
  return (
    <header className="top">
      <Link to="/" className="logo"><Mark />Tressway</Link>
      <button type="button" className="menu" aria-expanded={open} aria-controls="nav" onClick={() => setOpen(!open)}>{open ? 'Close' : 'Menu'}</button>
      <nav id="nav" className={open ? 'open' : ''} aria-label="Main">
        <NavLink to="/courses">Courses</NavLink>
        <NavLink to="/school">The school</NavLink>
        <NavLink to="/visit">Visit</NavLink>
        <Link to="/apply" className="btn">Apply</Link>
      </nav>
    </header>
  );
}

function Shelf() {
  return (
    <ul className="shelf">
      {courses.map((c, i) => (
        <li key={c.slug} style={{ background: c.bg }}>
          <Link to={`/courses/${c.slug}`}>
            <motion.div className="stand" initial={{ y: -90, opacity: 0 }} whileInView={{ y: 0, opacity: 1 }} viewport={{ once: true, amount: 0.3 }} transition={{ type: 'spring', stiffness: 130, damping: 13, delay: (i % 3) * 0.1 }}>
              <Tool name={c.art} />
            </motion.div>
            <div className="plate"><h3>{c.name}</h3><p>{c.weeks} weeks, {c.days.toLowerCase()}</p></div>
          </Link>
        </li>
      ))}
    </ul>
  );
}

function Day() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 0.85', 'end 0.55'] });
  const scaleX = useSpring(scrollYProgress, { stiffness: 90, damping: 24 });
  const clock = (h) => `${Math.floor(h)}:${h % 1 ? '30' : '00'}`;
  return (
    <section className="band day" ref={ref}>
      <h2>Most of the day is spent with tools in your hands</h2>
      <div className="track" aria-hidden="true"><motion.i style={{ scaleX }} /></div>
      <ol>
        {day.map((d) => (
          <li key={d.name} style={{ '--h': d.to - d.from }}>
            <time>{clock(d.from)}</time><h3>{d.name}</h3><p>{d.text}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}

function Faq() {
  const [open, setOpen] = useState(0);
  return (
    <section className="band faq">
      <h2>Before you apply</h2>
      <div>
        {faqs.map(([q, a], i) => (
          <div key={q} className={`q ${open === i ? 'on' : ''}`}>
            <h3><button type="button" aria-expanded={open === i} aria-controls={`a${i}`} onClick={() => setOpen(open === i ? -1 : i)}>{q}<i aria-hidden="true" /></button></h3>
            <div className="fold" id={`a${i}`} inert={open !== i}><p>{a}</p></div>
          </div>
        ))}
      </div>
    </section>
  );
}

const LOCKS = ['#b3202a', '#e23b2e', '#c92a2c', '#f0573f', '#e23b2e', '#a31a2b'];
function Lock({ i, p }) {
  const d = useTransform(p, (v) => {
    const y = 40 + i * 26, k = 90 - v * 180;
    return `M-40 ${y}C260 ${y - k} 420 ${y + k + 40} 720 ${y}S1180 ${y - k} 1480 ${y + 20}`;
  });
  return <motion.path d={d} fill="none" stroke={LOCKS[i]} strokeWidth="29" />;
}
function Closing() {
  const ref = useRef(null);
  const still = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const p = useTransform(scrollYProgress, (v) => (still ? 0.4 : v));
  return (
    <section className="closing" ref={ref}>
      <svg viewBox="0 -50 1440 330" preserveAspectRatio="none" aria-hidden="true">{LOCKS.map((_, i) => <Lock key={i} i={i} p={p} />)}</svg>
      <div className="band">
        <h2>Come and watch a class first</h2>
        <p>A visit takes about an hour. You can see the studios, meet a tutor and ask anything.</p>
        <div className="row"><Link className="btn" to="/apply">Apply for a course</Link><Link className="btn line" to="/visit">Plan a visit</Link></div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="band foot">
      <Link to="/" className="logo"><Mark />Tressway</Link>
      <ul>{courses.map((c) => <li key={c.slug}><Link to={`/courses/${c.slug}`}>{c.name}</Link></li>)}</ul>
      <ul><li><Link to="/school">The school</Link></li><li><Link to="/visit">Visit</Link></li><li><Link to="/apply">Apply</Link></li><li><Link to="/privacy">Privacy</Link></li></ul>
      <address>{school.address}<br />{school.hours}<br />{school.phone}<br />{school.email}</address>
      <small>Tressway is a placeholder name, and the course details and contact details are samples.</small>
    </footer>
  );
}

function Home() {
  useTitle();
  return (
    <>
      <section className="hero">
        <div className="hero-copy">
          <h1>Learn beauty by hand</h1>
          <p>Practical courses in hair, skin, make-up and nails, taught in small groups with real tools from the first day.</p>
          <div className="row"><Link className="btn" to="/courses">See the courses</Link><Link className="btn line" to="/visit">Visit the school</Link></div>
        </div>
        <HeroHair />
      </section>
      <section className="band intro"><Rise><h2>Pick up the tool you want to master</h2></Rise></section>
      <Shelf />
      <TermScene />
      <Day />
      <Faq />
      <Closing />
    </>
  );
}

function Courses() {
  useTitle('Courses');
  const areas = ['All', ...new Set(courses.map((c) => c.area))];
  const [params, setParams] = useSearchParams();
  const area = areas.includes(params.get('area')) ? params.get('area') : 'All';
  const list = courses.filter((c) => area === 'All' || c.area === area);
  const longest = Math.max(...courses.map((c) => c.weeks));
  return (
    <>
      <section className="band page-head">
        <h1>Courses</h1>
        <div className="chips" role="group" aria-label="Filter by subject">
          {areas.map((a) => <button key={a} type="button" aria-pressed={a === area} onClick={() => setParams(a === 'All' ? {} : { area: a }, { replace: true, preventScrollReset: true })}>{a}</button>)}
        </div>
      </section>
      <ul className="list">
        <AnimatePresence mode="popLayout" initial={false}>
          {list.map((c) => (
            <motion.li key={c.slug} layout initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.4, ease }} style={{ background: c.bg }}>
              <Link to={`/courses/${c.slug}`}>
                <Tool name={c.art} />
                <div><h2>{c.name}</h2><p>{c.line}</p></div>
                <div className="len"><b>{c.weeks} weeks</b><i><em style={{ width: `${(c.weeks / longest) * 100}%` }} /></i><span>{c.days}</span></div>
              </Link>
            </motion.li>
          ))}
        </AnimatePresence>
      </ul>
      <Closing />
    </>
  );
}

function Course() {
  const { slug } = useParams();
  const i = courses.findIndex((x) => x.slug === slug);
  const c = courses[i];
  useTitle(c ? c.name : 'Page not found');
  const { scrollY } = useScroll();
  const rotate = useTransform(scrollY, [0, 700], [0, 9]);
  const y = useTransform(scrollY, [0, 700], [0, 70]);
  if (!c) return <Missing />;
  const next = courses[(i + 1) % courses.length];
  return (
    <>
      <section className="course-head" style={{ background: c.bg }}>
        <div>
          <h1>{c.name}</h1><p>{c.line}</p>
          <dl><div><dt>Length</dt><dd>{c.weeks} weeks</dd></div><div><dt>Timetable</dt><dd>{c.days}</dd></div><div><dt>Group size</dt><dd>Up to {c.group}</dd></div></dl>
          <Link className="btn" to={`/apply?course=${c.slug}`}>Apply for this course</Link>
        </div>
        <motion.div className="big" style={{ rotate, y }}><motion.div initial={{ y: -120, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ type: 'spring', stiffness: 90, damping: 13 }}><Tool name={c.art} /></motion.div></motion.div>
      </section>
      <section className="band plan">
        <h2>How the {c.weeks} weeks are spent</h2>
        <div className="blocks">
          {c.blocks.map(([n, w], k) => (
            <motion.div key={n} style={{ flexGrow: w }} initial={{ clipPath: 'inset(0 100% 0 0)' }} whileInView={{ clipPath: 'inset(0 0% 0 0)' }} viewport={{ once: true }} transition={{ duration: 0.7, delay: k * 0.15, ease }}><b>{w} weeks</b><span>{n}</span></motion.div>
          ))}
        </div>
      </section>
      <section className="band cols">
        <Rise><h2>You will learn</h2><ul>{c.learn.map((x) => <li key={x}>{x}</li>)}</ul></Rise>
        <Rise delay={0.1}><h2>Your kit</h2><ul>{c.kit.map((x) => <li key={x}>{x}</li>)}</ul></Rise>
        <Rise delay={0.2}><h2>Who it suits</h2><p>{c.who}</p></Rise>
      </section>
      <Link className="next" to={`/courses/${next.slug}`} style={{ background: next.bg }}><span>Next course</span><b>{next.name}</b><Tool name={next.art} /></Link>
    </>
  );
}

const rooms = [
  ['The cutting floor', 'Twelve stations facing north light, so you can see a line that is a millimetre out.', 'jar', '#ffd9e0'],
  ['The colour bar', 'One long bench for mixing, with every formula written down and kept.', 'tint', '#ffc7a8'],
  ['The quiet rooms', 'Low light, warm towels and closed doors for skin and massage practice.', 'serum', '#cfe9e4'],
];
function School() {
  useTitle('The school');
  return (
    <>
      <section className="band page-head wide"><h1>A school built around the chair</h1><p>You can read about a haircut for a year and still not be able to do one. So we keep talks short, groups small and tutors close enough to move your elbow.</p></section>
      {rooms.map(([n, t, a, bg], i) => (
        <section key={n} className={`room ${i % 2 ? 'flip' : ''}`} style={{ background: bg }}>
          <Rise><h2>{n}</h2><p>{t}</p></Rise>
          <motion.div className="trio" aria-hidden="true" initial="down" whileInView="up" viewport={{ once: true, amount: 0.15 }}>{[0, 1, 2].map((k) => <motion.div key={k} variants={{ down: { y: 160 }, up: { y: 0 } }} transition={{ type: 'spring', stiffness: 80, damping: 14, delay: k * 0.12 }}><Tool name={a} /></motion.div>)}</motion.div>
        </section>
      ))}
      <section className="band cols">
        <Rise><h2>We show, then you do</h2><p>Every technique is demonstrated once in full and once slowly before you try it.</p></Rise>
        <Rise delay={0.1}><h2>Every kind of hair and skin</h2><p>Coils, curls, waves and straight hair, and every skin tone, are part of each course and never an extra.</p></Rise>
        <Rise delay={0.2}><h2>Mistakes are on the timetable</h2><p>Training heads exist so you can get it wrong, look at why, and cut again.</p></Rise>
      </section>
      <Day />
      <Closing />
    </>
  );
}

function Form({ kind }) {
  const [params] = useSearchParams();
  const [errors, setErrors] = useState({});
  const [done, setDone] = useState(false);
  const apply = kind === 'apply';
  const submit = (e) => {
    e.preventDefault();
    const f = Object.fromEntries(new FormData(e.currentTarget)), er = {};
    if (!f.name.trim()) er.name = 'Enter your name.';
    if (!/^\S+@\S+\.\S+$/.test(f.email)) er.email = 'Enter an email address, such as name@example.com.';
    if (apply && !f.course) er.course = 'Choose a course.';
    setErrors(er);
    setDone(!Object.keys(er).length);
    const first = Object.keys(er)[0];
    if (first) e.currentTarget.elements[first].focus();
  };
  const field = (id) => ({ id, name: id, 'aria-invalid': !!errors[id], 'aria-describedby': errors[id] ? `${id}-e` : undefined });
  const err = (id) => errors[id] && <em id={`${id}-e`}>{errors[id]}</em>;
  return (
    <form className="form" noValidate onSubmit={submit} onChange={() => setDone(false)}>
      <label htmlFor="name">Name<input {...field('name')} autoComplete="name" />{err('name')}</label>
      <label htmlFor="email">Email<input {...field('email')} type="email" autoComplete="email" />{err('email')}</label>
      {apply
        ? <label htmlFor="course">Course<select {...field('course')} defaultValue={courses.some((c) => c.slug === params.get('course')) ? params.get('course') : ''}><option value="">Choose a course</option>{courses.map((c) => <option key={c.slug} value={c.slug}>{c.name}, {c.weeks} weeks</option>)}</select>{err('course')}</label>
        : <label htmlFor="when">Preferred day<select {...field('when')}>{['Any weekday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'].map((d) => <option key={d}>{d}</option>)}</select></label>}
      <label htmlFor="note">{apply ? 'Anything we should know' : 'What would you like to see?'}<textarea {...field('note')} rows="4" /></label>
      <button className="btn" type="submit">{apply ? 'Send application' : 'Request a visit'}</button>
      <p role="status">{done && `Your details look right, but this form isn't connected yet, so nothing was sent. Please email ${school.email}.`}</p>
    </form>
  );
}

function Contact({ kind }) {
  const apply = kind === 'apply';
  useTitle(apply ? 'Apply' : 'Visit');
  return (
    <section className={`contact ${kind}`}>
      <div className="side">
        <h1>{apply ? 'Apply for a course' : 'Visit the school'}</h1>
        <p>{apply ? 'Tell us which course you want. We will reply with the next start date, the fees and what to bring to a short, friendly interview.' : 'Pick a day and we will write back with a time. Wear something you can stand in, because we will probably hand you a comb.'}</p>
        <address>{school.address}<br />{school.hours}<br />{school.phone}<br />{school.email}</address>
        <Tool name={apply ? 'lipstick' : 'jar'} />
      </div>
      <Form key={kind} kind={kind} />
    </section>
  );
}

function Privacy() {
  useTitle('Privacy');
  return (
    <section className="band prose">
      <h1>Privacy</h1>
      <p>This is sample wording. Have it checked before the site goes live.</p>
      <h2>What we collect</h2><p>Only what you type into the application and visit forms: your name, your email address, your choice of course or day, and your note.</p>
      <h2>How we use it</h2><p>To answer you and to arrange a visit or an interview. We don't sell it or use it for advertising.</p>
      <h2>Your choices</h2><p>Write to {school.email} to see, correct or delete what we hold about you.</p>
    </section>
  );
}

function Missing() {
  useTitle('Page not found');
  return <section className="band missing"><Tool name="lacquer" /><div><h1>This page has been cut</h1><p>The address may be old or mistyped.</p><Link className="btn" to="/">Go to the home page</Link></div></section>;
}

export default function App() {
  const location = useLocation();
  const still = useReducedMotion();
  const lenis = useRef(null);
  useEffect(() => {
    if (still) return;
    const l = new Lenis({ autoRaf: true, lerp: 0.12 });
    lenis.current = l;
    return () => { l.destroy(); lenis.current = null; };
  }, [still]);
  useEffect(() => {
    window.scrollTo(0, 0);
    lenis.current?.scrollTo(0, { immediate: true, force: true });
  }, [location.pathname]);
  return (
    <>
      <a className="skip" href="#main">Skip to content</a>
      <Header />
      <motion.main id="main" key={location.pathname} initial={still ? false : { opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.45 }}>
        <Routes location={location}>
          <Route path="/" element={<Home />} />
          <Route path="/courses" element={<Courses />} />
          <Route path="/courses/:slug" element={<Course />} />
          <Route path="/school" element={<School />} />
          <Route path="/visit" element={<Contact kind="visit" />} />
          <Route path="/apply" element={<Contact kind="apply" />} />
          <Route path="/privacy" element={<Privacy />} />
          <Route path="*" element={<Missing />} />
        </Routes>
      </motion.main>
      <Footer />
    </>
  );
}
