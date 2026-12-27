import { useId } from 'react';

/* Tool drawings. Light comes from the left: every form has a base, a light edge and a shaded right side. */
function Shaded({ d, fill, x = 100, w = 100 }) {
  const id = useId();
  return (
    <g>
      <clipPath id={id}><path d={d} /></clipPath>
      <path d={d} fill={fill} />
      <g clipPath={`url(#${id})`}>
        <rect x={x + w * 0.16} y="0" width={w} height="340" fill="#3d0b20" opacity=".2" />
        <rect x={x - w * 0.36} y="0" width={w * 0.09} height="340" fill="#fff" opacity=".55" />
      </g>
    </g>
  );
}

const art = {
  jar: (
    <>
      <g transform="rotate(-9 92 200)">
        <rect x="70" y="26" width="24" height="230" rx="5" fill="#3d0b20" />
        {Array.from({ length: 13 }, (_, i) => <rect key={i} x="92" y={34 + i * 9} width="17" height="4" fill="#3d0b20" />)}
      </g>
      <g transform="rotate(10 124 200)" fill="none" strokeLinecap="round">
        <path d="M124 250V118" stroke="#8f9aa3" strokeWidth="13" />
        <path d="M121 246V120" stroke="#e8eef1" strokeWidth="4" />
        <ellipse cx="108" cy="78" rx="17" ry="25" stroke="#e23b2e" strokeWidth="10" />
        <ellipse cx="146" cy="78" rx="17" ry="25" stroke="#e23b2e" strokeWidth="10" />
        <path d="M115 101l10 24 12-24" stroke="#e23b2e" strokeWidth="10" />
      </g>
      <path d="M52 146H148V318a12 12 0 0 1-12 12H64a12 12 0 0 1-12-12Z" fill="#fff" opacity=".45" />
      <path d="M52 188H148V318a12 12 0 0 1-12 12H64a12 12 0 0 1-12-12Z" fill="#1b8fc4" opacity=".72" />
      <path d="M118 146H148V318a12 12 0 0 1-12 12h-18Z" fill="#3d0b20" opacity=".16" />
      <rect x="62" y="156" width="8" height="160" rx="4" fill="#fff" opacity=".6" />
      <rect x="46" y="140" width="108" height="13" rx="6" fill="#dfe7ea" />
    </>
  ),
  tint: (
    <>
      <g transform="rotate(24 120 180)">
        <rect x="112" y="30" width="16" height="150" rx="8" fill="#3d0b20" />
        <rect x="104" y="168" width="32" height="22" fill="#8f9aa3" />
        <path d="M104 190h32l-4 56h-24Z" fill="#f7e6d4" />
        <path d="M106 222h28l-3 30h-22Z" fill="#e23b2e" />
      </g>
      <Shaded d="M22 226H178C176 292 148 330 100 330S24 292 22 226Z" fill="#0b7f7a" w={130} />
      <ellipse cx="100" cy="227" rx="78" ry="17" fill="#075f5b" />
      <path d="M34 230c30-14 100-16 132 0-28 14-104 14-132 0Z" fill="#e23b2e" />
      <path d="M58 229c20-7 48-8 66-4" stroke="#ff9a8f" strokeWidth="5" fill="none" strokeLinecap="round" />
    </>
  ),
  serum: (
    <>
      <Shaded d="M78 62c0-34 44-34 44 0v42H78Z" fill="#e23b2e" w={50} />
      <Shaded d="M70 100h60v34H70Z" fill="#f2ede6" w={60} />
      <Shaded d="M66 134h68c4 20 26 24 26 50v132a14 14 0 0 1-14 14H54a14 14 0 0 1-14-14V184c0-26 22-30 26-50Z" fill="#0b7f7a" w={120} />
      <path d="M60 206h80v78H60Z" fill="#fff" />
      <path d="M100 218c14 18 20 26 20 35a20 20 0 0 1-40 0c0-9 6-17 20-35Z" fill="#ffa9bb" />
    </>
  ),
  lipstick: (
    <>
      <Shaded d="M72 156V74c0-10 42-48 56-44V156Z" fill="#e23b2e" w={56} />
      <path d="M72 76c2-12 44-48 56-46-2 18-36 44-56 46Z" fill="#ff7466" />
      <Shaded d="M66 150h68v58H66Z" fill="#f0b64a" w={68} />
      <Shaded d="M54 204h92v116a10 10 0 0 1-10 10H64a10 10 0 0 1-10-10Z" fill="#3d0b20" w={92} />
      <rect x="54" y="218" width="92" height="6" fill="#f0b64a" />
    </>
  ),
  lacquer: (
    <>
      <Shaded d="M76 40c0-14 48-14 48 0l8 134H68Z" fill="#3d0b20" w={60} />
      <Shaded d="M72 170h56v24H72Z" fill="#d9c7e6" w={56} />
      <Shaded d="M64 192h72c30 10 38 38 38 72 0 44-22 66-74 66s-74-22-74-66c0-34 8-62 38-72Z" fill="#8c3fb0" w={148} />
      <path d="M46 262c0-22 6-38 20-46" stroke="#fff" strokeWidth="9" fill="none" strokeLinecap="round" opacity=".8" />
    </>
  ),
  brush: (
    <>
      <Shaded d="M54 40c20-20 72-20 92 0 10 40-8 76-18 112H72C62 116 44 80 54 40Z" fill="#f4e3cd" w={96} />
      <path d="M76 44c-2 40 4 74 10 106M100 34v116M124 44c2 40-4 74-10 106" stroke="#c9a884" strokeWidth="4" fill="none" />
      <Shaded d="M66 150h68v26H66Z" fill="#f0b64a" w={68} />
      <Shaded d="M70 176h60c-4 34 28 48 28 96 0 38-16 58-34 58H76c-18 0-34-20-34-58 0-48 32-62 28-96Z" fill="#164f7a" w={116} />
    </>
  ),
};

export function Tool({ name, label }) {
  return <svg className="tool" viewBox="0 0 200 340" role={label ? 'img' : undefined} aria-label={label} aria-hidden={label ? undefined : true}>{art[name]}</svg>;
}

export function Mark() {
  return (
    <svg className="mark" viewBox="0 0 32 32" aria-hidden="true">
      <g fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round">
        <path d="M3 7C14 7 16 25 29 25" /><path d="M3 16C12 16 16 7 29 7" /><path d="M3 25C11 25 15 16 29 16" />
      </g>
    </svg>
  );
}
