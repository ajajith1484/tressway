import { useRef, useState } from 'react';
import { motion, useMotionValueEvent, useReducedMotion, useScroll, useTransform } from 'motion/react';
import { terms } from './content.js';

const SHADES = [['Copper', '#d9531e'], ['Rosewood', '#a3263f'], ['Plum', '#6d2a78'], ['Rose', '#f58aa5'], ['Honey', '#e2a23a']];

/* Hair settings for each term: half-width at the temple, half-width at the ends, length, wave, fringe depth. */
const LOOK = [
  { w: 128, e: 172, len: 640, wave: 20, fringe: 236 },
  { w: 134, e: 146, len: 452, wave: 2, fringe: 262 },
  { w: 136, e: 150, len: 452, wave: 4, fringe: 262 },
  { w: 150, e: 176, len: 480, wave: 30, fringe: 246 },
];
const mix = (a, b, t) => a + (b - a) * t;
function look(p) {
  const v = Math.min(2.999, Math.max(0, p * 3)), i = Math.floor(v);
  const f = v - i, t = f * f * (3 - 2 * f), a = LOOK[i], b = LOOK[i + 1];
  return Object.fromEntries(Object.keys(a).map((k) => [k, mix(a[k], b[k], t)]));
}
function side(l, k, dir) {
  // three curves from the temple to the ends at a fraction k of the width
  const y0 = 250, h = (l.len - y0) / 3;
  const x = (n) => 300 + dir * k * mix(l.w, l.e, n / 3);
  const b = (n) => dir * l.wave * (n % 2 ? -1 : 1);
  return [0, 1, 2].map((n) => [x(n) + b(n), y0 + h * (n + 0.35), x(n + 1) + b(n), y0 + h * (n + 0.65), x(n + 1), y0 + h * (n + 1)]);
}
const c = (s) => s.map((q) => `C${q.map((n) => n.toFixed(1)).join(' ')}`).join('');
function back(l) {
  const R = side(l, 1, 1), L = side(l, 1, -1), w = l.w;
  const up = [2, 1, 0].map((n) => [L[n][2], L[n][3], L[n][0], L[n][1], n ? L[n - 1][4] : 300 - w, n ? L[n - 1][5] : 250]);
  return `M300 96C${300 + w * 0.7} 96 ${300 + w} 160 ${300 + w} 250${c(R)}C${300 + l.e * 0.5} ${l.len + 22} ${300 - l.e * 0.5} ${l.len + 22} ${300 - l.e} ${l.len}${c(up)}C${300 - w} 160 ${300 - w * 0.7} 96 300 96Z`;
}
function front(l) {
  const w = l.w - 4, f = l.fringe;
  return `M${300 - w} 300C${300 - w - 4} 170 ${300 - w * 0.6} 100 300 98C${300 + w * 0.6} 100 ${300 + w + 4} 170 ${300 + w} 300C${300 + w - 22} ${f + 20} ${300 + 60} ${f - 6} 268 158C250 ${f - 34} ${300 - 80} ${f + 6} ${300 - w} 300Z`;
}
const line = (l, k) => `M${300 + k * l.w} 250${c(side(l, Math.abs(k), Math.sign(k)))}`;

const tools = [
  <g key="comb">{Array.from({ length: 12 }, (_, i) => <rect key={i} x="0" y={6 + i * 13} width="66" height="6" rx="3" fill="#3d0b20" />)}<rect x="56" y="0" width="38" height="164" rx="10" fill="#3d0b20" /></g>,
  <g key="shears" fill="none" strokeLinecap="round"><path d="M-10 60L110 92M-10 104L110 72" stroke="#dfe7ea" strokeWidth="13" /><circle cx="62" cy="82" r="6" fill="#3d0b20" /><circle cx="136" cy="56" r="24" stroke="#e23b2e" strokeWidth="11" /><circle cx="136" cy="110" r="24" stroke="#e23b2e" strokeWidth="11" /></g>,
  <g key="tint"><path d="M0 58h52v48H0c-8-14-8-34 0-48Z" fill="#f7e6d4" /><path d="M0 58h22v48H0c-8-14-8-34 0-48Z" fill="#e23b2e" /><rect x="50" y="62" width="24" height="40" fill="#8f9aa3" /><rect x="72" y="72" width="130" height="20" rx="10" fill="#3d0b20" /></g>,
  <g key="dryer"><path d="M84 96l34 92h36l-18-96Z" fill="#e07f95" /><path d="M0 46h44v56H0Z" fill="#3d0b20" /><path d="M40 40c50-16 134-20 134 34s-84 50-134 34Z" fill="#ffa9bb" /><path d="M56 48c30-8 70-12 92 0" stroke="#ffe3e9" strokeWidth="7" fill="none" strokeLinecap="round" /></g>,
];
const TOOL_Y = [380, 372, 200, 330];

export default function TermScene() {
  const ref = useRef(null);
  const still = useReducedMotion();
  const [step, setStep] = useState(0);
  const [shade, setShade] = useState(0);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end end'] });
  // hold on each look, move between them
  const p = useTransform(scrollYProgress, [0, 0.14, 0.32, 0.4, 0.55, 0.65, 0.82, 1], [0, 0, 1 / 3, 1 / 3, 2 / 3, 2 / 3, 1, 1]);
  useMotionValueEvent(scrollYProgress, 'change', (v) => setStep(v < 0.24 ? 0 : v < 0.48 ? 1 : v < 0.74 ? 2 : 3));
  const dBack = useTransform(p, (v) => back(look(v)));
  const dFront = useTransform(p, (v) => front(look(v)));
  const lines = [-0.86, -0.7, 0.7, 0.86];
  const l0 = useTransform(p, (v) => lines.map((k) => line(look(v), k)).join(''));
  const colour = step < 2 ? '#5a3a30' : SHADES[shade][1];
  const paint = { fill: colour, transition: 'fill .7s ease' };

  const go = (i) => {
    const r = ref.current.getBoundingClientRect();
    const to = window.scrollY + r.top + (r.height - window.innerHeight) * [0.05, 0.36, 0.6, 0.92][i];
    window.scrollTo({ top: to, behavior: still ? 'auto' : 'smooth' });
  };

  return (
    <section ref={ref} className="terms" aria-label="The hair foundation year, term by term">
      <div className="terms-pin">
        <div className="terms-copy">
          <h2>One training head, four terms</h2>
          <ol>
            {terms.map((t, i) => (
              <li key={t.name} className={i === step ? 'on' : ''}>
                <button type="button" onClick={() => go(i)} aria-current={i === step ? 'step' : undefined}>{t.name}</button>
                <div className="fold"><p>{t.text}</p></div>
              </li>
            ))}
          </ol>
          <div className={`shades ${step >= 2 ? 'on' : ''}`} inert={step < 2}>
            <span>Try a shade: {SHADES[shade][0]}</span>
            <div>{SHADES.map(([n, h], i) => <button key={n} type="button" aria-label={n} aria-pressed={i === shade} style={{ background: h }} onClick={() => setShade(i)} />)}</div>
          </div>
        </div>
        <svg className="head" viewBox="60 60 520 700" role="img" aria-label={`Training head, ${terms[step].name.toLowerCase()}`}>
          <motion.path d={dBack} style={paint} />
          <motion.path d={l0} fill="none" stroke="#3d0b20" strokeOpacity=".28" strokeWidth="6" strokeLinecap="round" />
          <path d="M252 420h96v110c0 22 40 26 52 44H200c12-18 52-22 52-44Z" fill="#d79a78" />
          <path d="M252 440c30 40 70 36 96 6v44c-36 22-76 4-96-50Z" fill="#b0735a" />
          <path d="M200 572h200v26H200Z" fill="#8f9aa3" /><path d="M284 598h32v130h-32Z" fill="#8f9aa3" /><path d="M304 598h12v130h-12Z" fill="#6b757d" />
          <path d="M190 726h220v40H190Z" fill="#3d0b20" />
          <path d="M196 262C194 150 406 150 404 262 404 350 390 460 300 464 210 460 196 350 196 262Z" fill="#e9b08d" />
          <path d="M404 262C404 350 390 460 300 464 350 440 372 360 368 230Z" fill="#d79a78" />
          <path d="M224 286c14-12 34-12 46-2M330 284c14-10 34-10 46 2" stroke="#6b4334" strokeWidth="7" fill="none" strokeLinecap="round" />
          <path d="M230 318c12 10 28 10 38 0M332 318c12 10 28 10 38 0" stroke="#3d0b20" strokeWidth="6" fill="none" strokeLinecap="round" />
          <path d="M302 318c-2 24-12 38-10 46 2 6 14 6 20 2" stroke="#b0735a" strokeWidth="5" fill="none" strokeLinecap="round" />
          <path d="M268 402c14-10 24-10 32-4 8-6 18-6 32 4-16 22-48 22-64 0Z" fill="#c43b45" />
          <path d="M268 402h64" stroke="#8d1723" strokeWidth="3" />
          <motion.path d={dFront} style={paint} />
          <path d="M268 158C300 210 350 238 396 262M262 160C250 196 224 226 204 254" stroke="#3d0b20" strokeOpacity=".28" strokeWidth="6" fill="none" strokeLinecap="round" />
          {tools.map((g, i) => (
            <motion.g key={i} initial={false} animate={{ x: i === step ? 412 : 640, y: TOOL_Y[i], opacity: i === step ? 1 : 0 }} transition={still ? { duration: 0 } : { type: 'spring', stiffness: 90, damping: 16 }}>{g}</motion.g>
          ))}
        </svg>
      </div>
    </section>
  );
}
