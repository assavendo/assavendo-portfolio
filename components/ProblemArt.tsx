import type { ReactNode } from "react";
import { artNumbers, problemArtKind, problemArtSeed } from "@/lib/problem-art";

type Props = { slug: string; title: string };

const BLUE = "#43b8ff";
const CYAN = "#77ddff";
const YELLOW = "#f5c400";
const DEEP = "#071a2c";
const INK = "#102f49";
const WHITE = "#e9f7ff";

function Shell({ slug, title, children }: Props & { children: ReactNode }) {
  const seed = problemArtSeed(slug);
  const n = artNumbers(seed);
  const id = seed.toString(16);
  const glowX = 95 + n.a * 3.8;
  const glowY = 70 + n.b * 1.8;
  const tilt = (n.c % 17) - 8;
  return (
    <svg className="problem-art" viewBox="0 0 480 300" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false">
      <title>{title}</title>
      <defs>
        <linearGradient id={`bg-${id}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#06203a" />
          <stop offset=".55" stopColor="#0b3151" />
          <stop offset="1" stopColor="#071523" />
        </linearGradient>
        <radialGradient id={`glow-${id}`} cx={glowX} cy={glowY} r="80">
          <stop offset="0" stopColor="#2e9ee6" stopOpacity=".42" />
          <stop offset="1" stopColor="#2e9ee6" stopOpacity="0" />
        </radialGradient>
        <pattern id={`grid-${id}`} width="24" height="24" patternUnits="userSpaceOnUse">
          <path d="M24 0H0V24" fill="none" stroke="#fff" strokeOpacity=".055" />
        </pattern>
        <filter id={`shadow-${id}`} x="-30%" y="-30%" width="160%" height="160%">
          <feDropShadow dx="0" dy="8" stdDeviation="8" floodColor="#000" floodOpacity=".34" />
        </filter>
      </defs>
      <rect width="480" height="300" fill={`url(#bg-${id})`} />
      <rect width="480" height="300" fill={`url(#grid-${id})`} />
      <circle cx={glowX} cy={glowY} r="115" fill={`url(#glow-${id})`} />
      <path d={`M24 246 C120 ${212 + n.d} 190 ${268 - n.a / 5} 270 238 S400 ${194 + n.b / 4} 456 218`} fill="none" stroke="#1c6b9d" strokeWidth="2" opacity=".55" />
      <g transform={`rotate(${tilt} 240 150)`} filter={`url(#shadow-${id})`}>
        {children}
      </g>
      <circle cx={54 + n.a} cy={44 + (n.c % 40)} r="4" fill={YELLOW} opacity=".8" />
      <circle cx={412 - n.b} cy={210 - (n.d % 34)} r="3" fill={CYAN} opacity=".75" />
      <path d={`M34 ${248 - n.c % 14} H116`} stroke={YELLOW} strokeWidth="4" strokeLinecap="round" />
    </svg>
  );
}

function SearchScene({ slug, title }: Props) {
  const n = artNumbers(problemArtSeed(slug));
  const bars = [0, 1, 2, 3].map((i) => 36 + ((n.a + i * 11) % 48));
  return (
    <Shell slug={slug} title={title}>
      <rect x="72" y="54" width="264" height="166" rx="14" fill={INK} stroke={BLUE} strokeWidth="4" />
      <path d="M72 88H336" stroke={CYAN} strokeWidth="3" opacity=".7" />
      <rect x="94" y="108" width="150" height="18" rx="9" fill={WHITE} opacity=".95" />
      <circle cx="265" cy="117" r="20" fill="#0a2137" stroke={YELLOW} strokeWidth="5" />
      <path d="M277 131L294 148" stroke={YELLOW} strokeWidth="6" strokeLinecap="round" />
      <g transform="translate(92 145)">
        {bars.map((h, i) => <rect key={i} x={i * 38} y={70 - h / 2} width="22" height={h / 2} rx="4" fill={i === 3 ? YELLOW : BLUE} opacity={i === 3 ? 1 : .8} />)}
      </g>
      <path d="M330 197c30-14 42-38 51-62" stroke={YELLOW} strokeWidth="7" fill="none" strokeLinecap="round" />
      <path d="M372 126l10 10-16 2" fill={YELLOW} />
    </Shell>
  );
}

function ShieldScene({ slug, title }: Props) {
  const n = artNumbers(problemArtSeed(slug));
  return (
    <Shell slug={slug} title={title}>
      <path d="M240 45L316 72v62c0 48-32 86-76 104-44-18-76-56-76-104V72z" fill={INK} stroke={BLUE} strokeWidth="5" />
      <path d="M240 73l52 19v43c0 31-20 56-52 71-32-15-52-40-52-71V92z" fill="none" stroke={CYAN} strokeWidth="3" opacity=".7" />
      <rect x={220 + n.a % 8} y="112" width="40" height="42" rx="7" fill={YELLOW} />
      <path d="M232 112v-10c0-16 16-26 32-26s32 10 32 26v10" transform="translate(-24 0)" fill="none" stroke={YELLOW} strokeWidth="9" strokeLinecap="round" />
      <circle cx="240" cy="132" r="7" fill={DEEP} />
      <path d="M240 139v12" stroke={DEEP} strokeWidth="6" strokeLinecap="round" />
      {[0,1,2].map((i) => <circle key={i} cx={104 + i * 272} cy={66 + ((n.b + i * 13) % 34)} r="11" fill={BLUE} opacity=".35" stroke={CYAN} strokeWidth="2" />)}
      <path d={`M80 ${212 - n.c % 18}H150M330 ${204 + n.d % 14}H400`} stroke={CYAN} strokeWidth="3" strokeDasharray="8 8" opacity=".55" />
    </Shell>
  );
}

function MailScene({ slug, title }: Props) {
  const n = artNumbers(problemArtSeed(slug));
  return (
    <Shell slug={slug} title={title}>
      <rect x="78" y="76" width="270" height="150" rx="14" fill={INK} stroke={BLUE} strokeWidth="4" />
      <path d="M80 88l134 88L346 88" fill="none" stroke={CYAN} strokeWidth="6" strokeLinejoin="round" />
      <path d="M80 216l94-76M346 216l-92-76" fill="none" stroke={BLUE} strokeWidth="4" opacity=".8" />
      <circle cx={380 - n.a % 26} cy={92 + n.b % 50} r="26" fill={YELLOW} />
      <path d="M365 92l11 12 22-26" stroke={DEEP} strokeWidth="7" fill="none" strokeLinecap="round" strokeLinejoin="round" />
      <path d={`M118 ${242 - n.c % 16}h124`} stroke={WHITE} strokeWidth="4" strokeLinecap="round" opacity=".35" />
    </Shell>
  );
}

function PaymentScene({ slug, title }: Props) {
  const n = artNumbers(problemArtSeed(slug));
  return (
    <Shell slug={slug} title={title}>
      <g transform={`translate(${(n.a % 14) - 7} ${(n.b % 12) - 6}) rotate(-7 200 146)`}>
        <rect x="72" y="74" width="230" height="128" rx="14" fill={INK} stroke={BLUE} strokeWidth="4" />
        <rect x="72" y="102" width="230" height="30" fill={BLUE} opacity=".33" />
        <rect x="98" y="156" width="46" height="12" rx="6" fill={YELLOW} />
        <rect x="160" y="156" width="86" height="10" rx="5" fill={WHITE} opacity=".35" />
        <rect x="98" y="176" width="74" height="8" rx="4" fill={WHITE} opacity=".2" />
      </g>
      <circle cx="342" cy="163" r="54" fill="#09223a" stroke={YELLOW} strokeWidth="5" />
      <circle cx="342" cy="163" r="24" fill={YELLOW} />
      <path d="M330 165l9 10 22-28" stroke={DEEP} strokeWidth="8" fill="none" strokeLinecap="round" strokeLinejoin="round" />
    </Shell>
  );
}

function CommerceScene({ slug, title }: Props) {
  const n = artNumbers(problemArtSeed(slug));
  return (
    <Shell slug={slug} title={title}>
      <path d="M80 84h34l22 105h124l32-86H132" fill="none" stroke={CYAN} strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="158" cy="214" r="13" fill={YELLOW} /><circle cx="244" cy="214" r="13" fill={YELLOW} />
      <g transform={`translate(${n.a % 18} ${n.b % 12}) rotate(-6 340 102)`}>
        <rect x="286" y="56" width="96" height="64" rx="10" fill={INK} stroke={BLUE} strokeWidth="4" />
        <rect x="286" y="70" width="96" height="14" fill={YELLOW} />
        <rect x="302" y="96" width="32" height="9" rx="4" fill={WHITE} opacity=".45" />
      </g>
      <path d="M326 168c22-22 45-22 62 0" stroke={YELLOW} strokeWidth="7" fill="none" strokeLinecap="round" />
      <circle cx="357" cy="184" r="21" fill={YELLOW} />
      <path d="M348 184l7 7 14-16" stroke={DEEP} strokeWidth="6" fill="none" strokeLinecap="round" strokeLinejoin="round" />
    </Shell>
  );
}

function AnalyticsScene({ slug, title }: Props) {
  const n = artNumbers(problemArtSeed(slug));
  const heights = [44, 62, 52, 82, 66].map((v, i) => v + ((n.a + i * 5) % 15));
  return (
    <Shell slug={slug} title={title}>
      <g transform={`translate(34 24) rotate(${(n.c % 7) - 3} 210 122)`}>
        <rect x="48" y="46" width="300" height="160" rx="16" fill={INK} stroke={BLUE} strokeWidth="4" />
        <rect x="72" y="70" width="154" height="86" rx="9" fill="#0b2740" stroke={CYAN} strokeWidth="2" />
        <polyline points="84,136 112,114 138,126 164,98 194,108 218,84" fill="none" stroke={YELLOW} strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
        <g transform="translate(246 80)">
          {heights.map((h, i) => <rect key={i} x={i * 18} y={74 - h / 2} width="12" height={h / 2} rx="3" fill={i === 4 ? YELLOW : BLUE} opacity=".9" />)}
        </g>
      </g>
      <circle cx={386 + (n.a % 12)} cy={198} r="35" fill="#0b2b45" stroke={YELLOW} strokeWidth="5" />
      <path d={`M386 198 L386 168 A30 30 0 0 1 ${386 + 26 - n.b % 8} ${194 + n.c % 6} Z`} fill={YELLOW} />
      <path d="M386 198h30" stroke={WHITE} strokeWidth="4" opacity=".4" />
    </Shell>
  );
}

function ExperimentScene({ slug, title }: Props) {
  const n = artNumbers(problemArtSeed(slug));
  const left = 90 + (n.a % 16);
  const right = 282 + (n.b % 18);
  return (
    <Shell slug={slug} title={title}>
      <rect x={left} y="76" width="112" height="122" rx="14" fill={INK} stroke={BLUE} strokeWidth="4" />
      <rect x={right} y="58" width="118" height="140" rx="14" fill={INK} stroke={YELLOW} strokeWidth="5" />
      <path d={`M${left + 22} 108h68M${left + 22} 136h54M${right + 22} 92h72M${right + 22} 120h38`} stroke={WHITE} strokeWidth="5" strokeLinecap="round" opacity=".4" />
      <circle cx={left + 56} cy="166" r="14" fill={BLUE} /><circle cx={right + 58} cy="158" r="18" fill={YELLOW} />
      <path d={`M210 218 C230 192 258 184 290 178`} stroke={CYAN} strokeWidth="5" fill="none" strokeDasharray="9 8" />
      <path d="M286 176l13 4-9 9" fill={CYAN} />
    </Shell>
  );
}

function PerformanceScene({ slug, title }: Props) {
  const n = artNumbers(problemArtSeed(slug));
  const angle = 35 + (n.a % 48);
  return (
    <Shell slug={slug} title={title}>
      <circle cx="208" cy="146" r="82" fill={INK} stroke={BLUE} strokeWidth="5" />
      <path d="M150 165 A60 60 0 0 1 268 165" fill="none" stroke={CYAN} strokeWidth="13" strokeLinecap="round" />
      <path d={`M150 165 A60 60 0 0 1 ${150 + Math.cos(angle * Math.PI/180) * 60} ${165 - Math.sin(angle * Math.PI/180) * 60}`} fill="none" stroke={YELLOW} strokeWidth="13" strokeLinecap="round" />
      <path d={`M90 ${210 + n.b % 10}H328`} stroke={WHITE} strokeWidth="4" opacity=".22" />
      {[0,1,2].map(i => <rect key={i} x={318 + i * 28} y={96 + i * 18} width={20} height={42 - i*6} rx="5" fill={i===2?YELLOW:BLUE} opacity=".8" />)}
    </Shell>
  );
}

function CalendarScene({ slug, title }: Props) {
  const n = artNumbers(problemArtSeed(slug));
  return (
    <Shell slug={slug} title={title}>
      <rect x="76" y="56" width="278" height="180" rx="15" fill={INK} stroke={BLUE} strokeWidth="4" />
      <rect x="76" y="56" width="278" height="40" rx="15" fill={BLUE} opacity=".35" />
      {[0,1,2,3,4,5,6].map(c => [0,1,2,3].map(r => {
        const x=96+c*34, y=114+r*26;
        return <rect key={`${c}-${r}`} x={x} y={y} width="22" height="16" rx="3" fill={(c===((n.a%7)) && r===((n.b%4))) ? YELLOW : WHITE} opacity={(c===((n.a%7)) && r===((n.b%4))) ? 1 : .18}/>;
      }))}
      <circle cx="380" cy="94" r="24" fill={YELLOW} />
      <path d="M380 83v14l10 6" stroke={DEEP} strokeWidth="5" fill="none" strokeLinecap="round" />
    </Shell>
  );
}

function DataScene({ slug, title }: Props) {
  const n = artNumbers(problemArtSeed(slug));
  return (
    <Shell slug={slug} title={title}>
      <g transform={`rotate(${(n.a%7)-3} 205 146)`}>
        <ellipse cx="205" cy="78" rx="96" ry="22" fill={INK} stroke={BLUE} strokeWidth="4" />
        <path d="M109 78v112c0 12 43 22 96 22s96-10 96-22V78" fill={INK} stroke={BLUE} strokeWidth="4" />
        <ellipse cx="205" cy="190" rx="96" ry="22" fill={INK} stroke={CYAN} strokeWidth="4" />
        <path d="M109 130c0 12 43 22 96 22s96-10 96-22" fill="none" stroke={CYAN} strokeWidth="3" opacity=".7" />
      </g>
      <path d={`M322 ${116 + n.b % 48}l28 28 48-64`} stroke={YELLOW} strokeWidth="11" fill="none" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx={348 + n.c % 8} cy={172 - n.d % 16} r="9" fill={YELLOW} />
    </Shell>
  );
}

function WorkflowScene({ slug, title }: Props) {
  const n = artNumbers(problemArtSeed(slug));
  const xs = [104, 218, 332];
  return (
    <Shell slug={slug} title={title}>
      {xs.map((x, i) => (
        <g key={x}>
          <rect x={x - 42} y={94 + (i % 2) * 24} width="84" height="66" rx="12" fill={INK} stroke={i === 1 ? YELLOW : BLUE} strokeWidth="4" />
          <circle cx={x - 18} cy={126 + (i % 2) * 24} r="8" fill={i === 1 ? YELLOW : CYAN} />
          <rect x={x - 2} y={117 + (i % 2) * 24} width="30" height="8" rx="4" fill={WHITE} opacity=".35" />
          <rect x={x - 2} y={133 + (i % 2) * 24} width="22" height="7" rx="3.5" fill={WHITE} opacity=".2" />
        </g>
      ))}
      <path d={`M146 ${126 + n.a % 12}H182M260 ${150 + n.b % 10}H296`} stroke={YELLOW} strokeWidth="6" strokeDasharray="8 8" />
      <path d="M174 126l10 6-10 6M288 150l10 6-10 6" fill={YELLOW} />
    </Shell>
  );
}

function DocumentScene({ slug, title }: Props) {
  const n = artNumbers(problemArtSeed(slug));
  return (
    <Shell slug={slug} title={title}>
      <rect x="108" y="50" width="190" height="196" rx="12" fill={INK} stroke={BLUE} strokeWidth="4" />
      <path d="M246 50v52h52" fill="#0b2740" stroke={BLUE} strokeWidth="4" />
      <path d={`M140 128h124M140 154h94M140 180h112`} stroke={WHITE} strokeWidth="6" strokeLinecap="round" opacity=".36" />
      <circle cx="340" cy={132 + n.a % 30} r="34" fill="#0a2137" stroke={YELLOW} strokeWidth="5" />
      <path d="M326 132h28M340 118v28" stroke={YELLOW} strokeWidth="6" strokeLinecap="round" />
    </Shell>
  );
}

function MediaScene({ slug, title }: Props) {
  const n = artNumbers(problemArtSeed(slug));
  return (
    <Shell slug={slug} title={title}>
      <rect x="82" y="54" width="274" height="158" rx="14" fill={INK} stroke={BLUE} strokeWidth="4" />
      <path d="M194 92v76l68-38z" fill={YELLOW} />
      <path d={`M98 230H362`} stroke={WHITE} strokeWidth="4" opacity=".25" />
      <circle cx={102 + n.a % 40} cy="230" r="8" fill={YELLOW} />
      <path d={`M110 ${178 - n.b % 14} C156 ${136 + n.c} 184 ${200 - n.a/3} 220 164 S286 ${132 + n.d} 338 174`} fill="none" stroke={CYAN} strokeWidth="4" strokeDasharray="2 9" strokeLinecap="round" />
    </Shell>
  );
}

function LanguageScene({ slug, title }: Props) {
  const n = artNumbers(problemArtSeed(slug));
  return (
    <Shell slug={slug} title={title}>
      <circle cx="202" cy="146" r="78" fill={INK} stroke={BLUE} strokeWidth="5" />
      <ellipse cx="202" cy="146" rx="34" ry="78" fill="none" stroke={CYAN} strokeWidth="3" />
      <path d="M124 146h156M138 110h128M138 182h128" stroke={CYAN} strokeWidth="3" opacity=".65" />
      <rect x={304 + n.a % 18} y={88 + n.b % 20} width="90" height="72" rx="12" fill={INK} stroke={YELLOW} strokeWidth="4" />
      <path d={`M322 ${108 + n.c % 8}h52M322 ${128 + n.d % 8}h36`} stroke={WHITE} strokeWidth="5" strokeLinecap="round" opacity=".36" />
      <circle cx={348 + n.a % 12} cy="190" r="12" fill={YELLOW} />
    </Shell>
  );
}

function AccessibilityScene({ slug, title }: Props) {
  const n = artNumbers(problemArtSeed(slug));
  return (
    <Shell slug={slug} title={title}>
      <circle cx="208" cy="74" r="20" fill={YELLOW} />
      <circle cx="208" cy="74" r="8" fill={DEEP} />
      <path d="M208 100v74M168 124h80M208 174l-42 66M208 174l42 66" stroke={YELLOW} strokeWidth="10" fill="none" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="208" cy="154" r={70 + n.a % 10} fill="none" stroke={CYAN} strokeWidth="3" strokeDasharray="10 10" opacity=".6" />
      <rect x="308" y="86" width="78" height="112" rx="12" fill={INK} stroke={BLUE} strokeWidth="4" />
      <path d={`M326 112h42M326 138h42M326 164h30`} stroke={WHITE} strokeWidth="5" strokeLinecap="round" opacity=".34" />
    </Shell>
  );
}

function LearningScene({ slug, title }: Props) {
  const n = artNumbers(problemArtSeed(slug));
  return (
    <Shell slug={slug} title={title}>
      <path d="M78 86c38-24 76-24 114 0v124c-38-24-76-24-114 0zM270 86c-38-24-76-24-114 0v124c38-24 76-24 114 0z" fill={INK} stroke={BLUE} strokeWidth="4" />
      <path d="M174 96v114" stroke={CYAN} strokeWidth="3" />
      {[0,1,2,3].map(i => <path key={i} d={`M96 ${114+i*22}h66M252 ${114+i*22}h-66`} stroke={WHITE} strokeWidth="5" strokeLinecap="round" opacity=".26" />)}
      <path d={`M314 108v56m-18-18 18 18 18-18`} stroke={YELLOW} strokeWidth="8" fill="none" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx={314 + n.a % 18} cy={190 + n.b % 10} r="8" fill={YELLOW} />
    </Shell>
  );
}

function PeopleScene({ slug, title }: Props) {
  const n = artNumbers(problemArtSeed(slug));
  return (
    <Shell slug={slug} title={title}>
      <circle cx="162" cy="96" r="28" fill={YELLOW} />
      <path d="M116 184c6-62 86-62 92 0" fill={INK} stroke={BLUE} strokeWidth="5" />
      <circle cx="302" cy="118" r="22" fill={BLUE} />
      <path d="M266 190c5-48 69-48 76 0" fill="none" stroke={CYAN} strokeWidth="5" strokeLinecap="round" />
      <path d={`M202 ${130 + n.a % 10}h48M222 ${108 + n.b % 12}v44`} stroke={YELLOW} strokeWidth="5" strokeLinecap="round" opacity=".85" />
    </Shell>
  );
}

function ServerScene({ slug, title }: Props) {
  const n = artNumbers(problemArtSeed(slug));
  return (
    <Shell slug={slug} title={title}>
      {[0,1,2].map(i => (
        <g key={i}>
          <rect x="104" y={62 + i*62} width="238" height="48" rx="8" fill={INK} stroke={i===1 ? YELLOW : BLUE} strokeWidth="4" />
          <circle cx="128" cy={86 + i*62} r="7" fill={i===1 ? YELLOW : CYAN} />
          <rect x="152" y={80 + i*62} width={112 + (n.a + i*13)%34} height="8" rx="4" fill={WHITE} opacity=".3" />
        </g>
      ))}
      <path d="M360 76v160M376 76v160" stroke={CYAN} strokeWidth="3" opacity=".5" strokeDasharray="6 8" />
      <circle cx={386 - n.b % 10} cy={154 + n.d % 22} r="10" fill={YELLOW} />
    </Shell>
  );
}

function LegalScene({ slug, title }: Props) {
  const n = artNumbers(problemArtSeed(slug));
  return (
    <Shell slug={slug} title={title}>
      <path d="M196 54l-88 26v88c0 34 36 58 88 76 52-18 88-42 88-76V80z" fill={INK} stroke={BLUE} strokeWidth="5" />
      <path d="M196 92v96M150 134h92" stroke={CYAN} strokeWidth="5" strokeLinecap="round" />
      <path d={`M196 106l${24 + n.a % 12} 20-12 26`} stroke={YELLOW} strokeWidth="8" fill="none" strokeLinecap="round" strokeLinejoin="round" />
      <rect x="316" y="92" width="66" height="92" rx="10" fill={INK} stroke={YELLOW} strokeWidth="4" />
      <path d="M332 118h34M332 142h34M332 166h24" stroke={WHITE} strokeWidth="5" strokeLinecap="round" opacity=".32" />
    </Shell>
  );
}

function LogisticsScene({ slug, title }: Props) {
  const n = artNumbers(problemArtSeed(slug));
  return (
    <Shell slug={slug} title={title}>
      <rect x="94" y="94" width="196" height="112" rx="14" fill={INK} stroke={BLUE} strokeWidth="4" />
      <path d="M290 126h54l34 48v32h-88z" fill={INK} stroke={CYAN} strokeWidth="4" strokeLinejoin="round" />
      <circle cx="146" cy="220" r="18" fill={YELLOW} /><circle cx="324" cy="220" r="18" fill={YELLOW} />
      <path d={`M132 ${126 + n.a % 20}h118`} stroke={WHITE} strokeWidth="7" strokeLinecap="round" opacity=".28" />
      <path d="M92 78h88" stroke={YELLOW} strokeWidth="5" strokeLinecap="round" />
    </Shell>
  );
}

function NetworkScene({ slug, title }: Props) {
  const n = artNumbers(problemArtSeed(slug));
  const nodes = [
    [124, 118], [240, 74], [354, 124], [188, 196], [312, 204],
  ];
  return (
    <Shell slug={slug} title={title}>
      {nodes.slice(1).map(([x,y],i)=><path key={i} d={`M${nodes[i][0]} ${nodes[i][1]}L${x} ${y}`} stroke={CYAN} strokeWidth="4" opacity=".65" />)}
      {nodes.map(([x,y],i)=><g key={i}><circle cx={x} cy={y} r={i===1?28:20} fill={INK} stroke={i===1?YELLOW:BLUE} strokeWidth="4" /><circle cx={x} cy={y} r="6" fill={i===1?YELLOW:CYAN} /></g>)}
      <path d={`M116 ${242-n.a%12}h82M288 ${242-n.b%16}h76`} stroke={WHITE} strokeWidth="4" opacity=".23" />
    </Shell>
  );
}

export function ProblemArt({ slug, title }: Props) {
  const kind = problemArtKind(slug, title);
  switch (kind) {
    case "search": return <SearchScene slug={slug} title={title} />;
    case "shield": return <ShieldScene slug={slug} title={title} />;
    case "mail": return <MailScene slug={slug} title={title} />;
    case "payment": return <PaymentScene slug={slug} title={title} />;
    case "commerce": return <CommerceScene slug={slug} title={title} />;
    case "analytics": return <AnalyticsScene slug={slug} title={title} />;
    case "experiment": return <ExperimentScene slug={slug} title={title} />;
    case "performance": return <PerformanceScene slug={slug} title={title} />;
    case "calendar": return <CalendarScene slug={slug} title={title} />;
    case "data": return <DataScene slug={slug} title={title} />;
    case "workflow": return <WorkflowScene slug={slug} title={title} />;
    case "document": return <DocumentScene slug={slug} title={title} />;
    case "media": return <MediaScene slug={slug} title={title} />;
    case "language": return <LanguageScene slug={slug} title={title} />;
    case "accessibility": return <AccessibilityScene slug={slug} title={title} />;
    case "learning": return <LearningScene slug={slug} title={title} />;
    case "people": return <PeopleScene slug={slug} title={title} />;
    case "server": return <ServerScene slug={slug} title={title} />;
    case "legal": return <LegalScene slug={slug} title={title} />;
    case "logistics": return <LogisticsScene slug={slug} title={title} />;
    case "network": return <NetworkScene slug={slug} title={title} />;
  }
}
