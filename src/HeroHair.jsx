import { useMemo, useRef } from 'react';
import { motion, useReducedMotion, useScroll, useSpring, useTransform } from 'motion/react';

const TONES = ['#b3202a', '#e23b2e', '#c92a2c', '#f0573f', '#a31a2b', '#e23b2e'];
const N = 34;

/* One strand: leaves the scalp at t (0 crown, 1 nape) and runs off the left edge. s is the sway. */
function strand(t, s) {
  const a = -1.75 - t * 2.0;
  const x0 = 1130 + Math.cos(a) * 150, y0 = 292 + Math.sin(a) * 172;
  const lift = Math.sin(t * 5 + s * 3) * 16;
  const x1 = 930 - t * 40, y1 = 170 + t * 330 - s * 26;
  const x2 = 620, y2 = 700 - (1 - t) * 330 + s * 60 + lift;
  const x3 = 330, y3 = 470 + t * 170 - s * 70 + lift;
  const ye = 330 + t * 330 + s * 50;
  return `M${x0} ${y0}C${x0 - 90} ${y0 - 30 + t * 60} ${x1 + 60} ${y1 - 40} ${x1} ${y1}S${x2 + 110} ${y2 - 10} ${x2} ${y2 - 40}S${x3 + 60} ${y3 - 60} ${x3} ${y3}S40 ${ye} -80 ${ye}H-1600`;
}

function Strand({ t, i, sway, still }) {
  const d = useTransform(sway, (s) => strand(t, s));
  return (
    <motion.path
      d={d} fill="none" stroke={TONES[i % TONES.length]} strokeWidth={i % 3 ? 19 : 25} strokeLinecap="round"
      initial={still ? false : { pathLength: 0 }} animate={{ pathLength: 1 }}
      transition={{ duration: 1.5, delay: 0.1 + (i % 7) * 0.05, ease: [0.3, 0.7, 0.2, 1] }}
    />
  );
}

export default function HeroHair() {
  const ref = useRef(null);
  const still = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });
  const smooth = useSpring(scrollYProgress, { stiffness: 70, damping: 20 });
  const sway = useTransform(smooth, (v) => (still ? 0 : v * 2.4));
  const combX = useTransform(smooth, [0, 1], still ? [0, 0] : [0, -620]);
  const combY = useTransform(smooth, [0, 0.4, 1], still ? [0, 0, 0] : [0, 90, 10]);
  const list = useMemo(() => Array.from({ length: N }, (_, i) => ((i * 13) % N) / (N - 1)), []);

  return (
    <svg ref={ref} className="hero-art" viewBox="0 0 1440 760" preserveAspectRatio="xMaxYMax slice" role="img" aria-label="Drawing of a person in profile with long red hair streaming across the page and a comb running through it">
      {/* neck and shoulders */}
      <path d="M1082 420C1090 540 1060 600 960 640 900 664 880 720 876 770H1360C1350 690 1300 650 1240 626 1206 612 1200 570 1204 520Z" fill="#a8583f" />
      <path d="M1130 480C1160 540 1196 540 1206 512L1204 560C1170 580 1130 550 1130 480Z" fill="#7f3a2b" />
      <path d="M940 648C1010 700 1160 712 1262 634 1320 658 1352 700 1362 770H872C880 720 896 668 940 648Z" fill="#0b7f7a" />
      <path d="M1262 634C1320 658 1352 700 1362 770H1270C1280 720 1280 670 1262 634Z" fill="#075f5b" />
      {/* face, looking right */}
      <path d="M1090 150C1180 110 1262 150 1272 226 1275 252 1268 266 1272 284 1280 312 1306 338 1308 354 1309 366 1290 370 1282 374 1280 384 1294 390 1295 400 1295 408 1284 411 1282 415 1284 420 1292 426 1289 436 1286 446 1274 448 1274 460 1276 486 1262 512 1226 516 1180 520 1130 500 1096 452Z" fill="#c4714f" />
      <path d="M1096 452C1130 500 1180 520 1226 516 1262 512 1276 486 1274 460 1240 486 1160 470 1120 400Z" fill="#a8583f" />
      <path d="M1282 390C1290 392 1295 396 1295 401 1294 409 1284 411 1282 415 1284 420 1291 427 1289 436 1284 446 1266 442 1250 417 1262 402 1272 392 1282 390Z" fill="#a31a2b" />
      <path d="M1250 417L1282 414" stroke="#6b0f1f" strokeWidth="3" strokeLinecap="round" />
      <path d="M1212 292C1226 306 1246 308 1260 298" stroke="#3d0b20" strokeWidth="6" fill="none" strokeLinecap="round" />
      <path d="M1258 300l13 7M1248 305l9 11M1236 306l4 12" stroke="#3d0b20" strokeWidth="4" strokeLinecap="round" />
      <path d="M1204 254C1222 234 1246 234 1264 244" stroke="#8d1723" strokeWidth="9" fill="none" strokeLinecap="round" />
      <path d="M1286 356c-6-6-12-4-14 2" stroke="#7f3a2b" strokeWidth="4" fill="none" strokeLinecap="round" />
      <ellipse cx="1216" cy="372" rx="30" ry="18" fill="#e2776a" opacity=".6" />
      {/* hair */}
      <path d="M1262 196C1240 96 1120 80 1040 130 960 180 960 330 1010 420 1040 470 1080 470 1104 440 1100 400 1120 390 1128 350 1140 280 1200 250 1262 196Z" fill="#c92a2c" />
      <g>{list.map((t, i) => <Strand key={i} t={t} i={i} sway={sway} still={still} />)}</g>
      <path d="M1262 196C1200 190 1110 210 1060 300M1250 168C1180 150 1090 170 1030 250M1200 226C1150 250 1110 300 1096 380" stroke="#f0573f" strokeWidth="9" fill="none" strokeLinecap="round" />
      <path d="M1112 330C1134 316 1158 334 1152 362 1148 384 1130 400 1118 392 1104 384 1100 344 1112 330Z" fill="#c4714f" />
      <path d="M1120 344c12-6 20 4 16 18" stroke="#7f3a2b" strokeWidth="4" fill="none" strokeLinecap="round" />
      <circle cx="1122" cy="408" r="11" fill="#ffd34d" />
      {/* comb */}
      <motion.g style={{ x: combX, y: combY }}>
        <g transform="translate(790 330) rotate(14)">
          {Array.from({ length: 15 }, (_, i) => <rect key={i} x={6 + i * 13} y="34" width="6" height="96" rx="3" fill="#3d0b20" />)}
          <rect x="0" y="0" width="200" height="44" rx="12" fill="#3d0b20" />
          <rect x="12" y="9" width="176" height="6" rx="3" fill="#8b4a63" />
        </g>
      </motion.g>
    </svg>
  );
}
