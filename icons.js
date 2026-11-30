// 24x24 line icons. e = earth stroke (ochre gold), f = fire stroke (vermilion).
export const EARTH = '#e6bb6a';
export const FIRE = '#ff5a2a';
const C9 = 'M12 3a9 9 0 1 0 0 18a9 9 0 1 0 0-18';
export const ICONS = {
  bazi: {e: C9, f: 'M12 3a4.5 4.5 0 0 1 0 9a4.5 4.5 0 0 0 0 9M12 7.5v.01M12 16.5v.01'},
  ziwei: {e: C9, f: 'M12 5.5l1.7 4.3 4.6.3-3.6 2.9 1.2 4.5L12 15l-3.9 2.5 1.2-4.5-3.6-2.9 4.6-.3z'},
  horoscope: {e: 'M15 4a8.5 8.5 0 1 0 5 12.5A7.5 7.5 0 0 1 15 4z', f: 'M17.5 6.5l.8 2 2 .8-2 .8-.8 2-.8-2-2-.8 2-.8z'},
  'bone-weight': {e: 'M12 4v16M7 20h10M5 7h14', f: 'M5 7l-2.5 6a2.7 2.7 0 0 0 5 0zM19 7l-2.5 6a2.7 2.7 0 0 0 5 0z'},
  number: {e: 'M4 4h16v16H4zM4 9.3h16M4 14.7h16M9.3 4v16M14.7 4v16', f: 'M12 12v.01M6.7 6.7v.01M17.3 17.3v.01M17.3 6.7v.01M6.7 17.3v.01'},
  tarot: {e: 'M7 3h10a1.5 1.5 0 0 1 1.5 1.5v15A1.5 1.5 0 0 1 17 21H7a1.5 1.5 0 0 1-1.5-1.5v-15A1.5 1.5 0 0 1 7 3z', f: 'M12 9.5a2.5 2.5 0 1 0 0 5a2.5 2.5 0 1 0 0-5M12 6.3v1.2M12 16.5v1.2M7.8 12H9M15 12h1.2'},
  iching: {e: 'M5 4.5h14M5 7.5h5.5M13.5 7.5H19M5 10.5h14', f: 'M5 13.5h5.5M13.5 13.5H19M5 16.5h14M5 19.5h5.5M13.5 19.5H19'},
  dream: {e: 'M7 18a4 4 0 0 1-.5-7.97A5.5 5.5 0 0 1 17.2 10.6 3.8 3.8 0 0 1 17 18z', f: 'M10 11.5h3.5L10 15h3.5'},
  career: {e: 'M4 8h16v11H4zM9 8V5.5h6V8', f: 'M4 13h16M12 11.8v2.4'},
  datepick: {e: 'M4 6h16v14H4zM4 10h16M8 4v4M16 4v4', f: 'M9 15l2 2 4-4'},
  matchmaking: {e: 'M9 6.5a5.5 5.5 0 1 0 0 11a5.5 5.5 0 1 0 0-11', f: 'M15 6.5a5.5 5.5 0 1 0 0 11a5.5 5.5 0 1 0 0-11'},
  naming: {e: 'M12 21v-9M8 21h8', f: 'M12 12c0-4-3-6-7-6c0 4 3 6 7 6zM12 14c0-3 2.5-5 6.5-5c0 3-2.5 5-6.5 5z'},
  fengshui: {e: 'M4 11l8-7 8 7M6 10v10h12V10', f: 'M10 20v-5a2 2 0 0 1 4 0v5'},
  company_name: {e: 'M5 5h14v14H5z', f: 'M9 9h6M9 12h6M9 15h6M12 9v6'},
  office: {e: 'M6 21V4h9v17M15 9h4v12M3 21h18', f: 'M9 8h3M9 12h3M9 16h3'},
  face: {e: 'M12 3.5a6.5 8 0 1 0 0 16a6.5 8 0 1 0 0-16', f: 'M9 10h1.5M13.5 10H15M12 11v3M10 16.5c1.2.8 2.8.8 4 0'},
  palm: {e: 'M8 13V6.5a1.2 1.2 0 0 1 2.4 0V11M10.4 11V4.7a1.2 1.2 0 0 1 2.4 0V11M12.8 11V5.7a1.2 1.2 0 0 1 2.4 0V12M15.2 12V8.2a1.2 1.2 0 0 1 2.4 0V15a6 6 0 0 1-6 6h-.6a5 5 0 0 1-4.2-2.3L5 15a1.3 1.3 0 0 1 2.2-1.4L8 14.8', f: 'M10 15.5c1.5-1.2 3.5-1.2 5 0M10.5 18c1.2-.7 2.6-.7 3.8 0'},
  mbti: {e: C9 + 'M12 3v18M3 12h18', f: 'M8 8.3h.01M16 8.3h.01M8 15.7h.01M16 15.7h.01'},
  qimen: {e: 'M8.3 3h7.4L21 8.3v7.4L15.7 21H8.3L3 15.7V8.3z', f: 'M9 9h6v6H9zM12 3v6M12 15v6M3 12h6M15 12h6'},
  liuyao: {e: 'M8 4.5a3.5 3.5 0 1 0 0 7a3.5 3.5 0 1 0 0-7M16 4.5a3.5 3.5 0 1 0 0 7a3.5 3.5 0 1 0 0-7M12 12.5a3.5 3.5 0 1 0 0 7a3.5 3.5 0 1 0 0-7', f: 'M7 7h2v2H7zM15 7h2v2h-2zM11 15h2v2h-2z'},
};
export const IDS = Object.keys(ICONS);
export function drawIcon(g, id, cx, cy, size) {
  const ic = ICONS[id]; if (!ic) return;
  g.save(); g.translate(cx - size / 2, cy - size / 2); g.scale(size / 24, size / 24);
  g.lineWidth = 1.5; g.lineCap = 'round'; g.lineJoin = 'round';
  g.strokeStyle = EARTH; g.stroke(new Path2D(ic.e));
  g.shadowColor = 'rgba(255,90,30,.9)'; g.shadowBlur = 10;
  g.strokeStyle = FIRE; g.lineWidth = 1.7; g.stroke(new Path2D(ic.f));
  g.restore();
}
