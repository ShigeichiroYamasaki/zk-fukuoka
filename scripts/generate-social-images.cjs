// Run with `node scripts/generate-social-images.cjs`; requires sharp.
// Optional SHARP_MODULE_PATH points to an existing sharp installation.
const fs = require('node:fs');
const path = require('node:path');
const sharp = require(process.env.SHARP_MODULE_PATH || 'sharp');
// Japan coastline simplified from public-domain Natural Earth-derived vectors in winterwang/japan-map.
// Source: https://github.com/winterwang/japan-map
const out = path.join(__dirname, '../docs/public/social');
fs.mkdirSync(out, { recursive: true });
async function build(en) {
 const title = en ? ['Become a', 'zero-knowledge engineer.'] : ['ゼロ知識証明', '技術者になろう'];
 const size=en?38:52;
 const svg=`<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="540" viewBox="0 0 1200 540">
 <defs><pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse"><path d="M40 0H0V40" fill="none" stroke="#6a92a4" stroke-opacity=".12"/></pattern></defs>
 <rect width="1200" height="540" fill="#101c30"/><rect x="760" width="440" height="540" fill="url(#grid)"/>
 <circle cx="966" cy="290" r="162" fill="none" stroke="#7ce6d0" stroke-opacity=".28"/>
 <ellipse cx="966" cy="290" rx="202" ry="90" transform="rotate(-32 966 290)" fill="none" stroke="#c6f56c" stroke-opacity=".45"/>
 <g transform="translate(1060 8) scale(1.05)" fill="none" stroke="#7ce6d0" stroke-width="1.25" stroke-linecap="round" stroke-linejoin="round" opacity=".82" aria-label="Outline map of Japan with Fukuoka marked">
  <path d="M74.4 28.7L74 27.7L74.9 26.8L75.9 26.5L76.2 24L76.7 24.3L77.4 24.2L77.7 26.1L78.3 26.4L78.7 25.9L80.1 26L80.5 24.4L80.1 23.9L78.3 24.7L78.9 22.5L80.5 23.5L81.4 23.3L81 24.6L81.2 27L83.1 29.8L83.9 32.5L83.7 33.1L84.2 33.6L83.6 34.6L83.4 36.1L82.2 36.9L81.7 38L81.4 40.7L80.8 40.1L79.7 40.3L79.1 41.4L78.9 43L79.4 45.9L79.1 48L78.1 49.4L77.3 52.1L77.6 53.6L78.6 55.2L76.9 56.2L76.1 58.6L75.3 58.6L74.3 59.9L73.6 59.6L74 59.3L73.9 57.2L75 55.9L74.4 55.5L73.2 56.9L73 57.7L73.4 58.2L72.9 58.6L72.6 57.6L70.7 58L70.5 59.4L70.7 60.1L69.3 61.6L68.9 60.9L69.1 58.6L68 58.8L66.3 61.6L63 61.2L61.5 61.7L62.4 60.7L60.2 60.4L59.7 59.2L59.3 59.4L58.7 61.1L60.2 62.3L60.5 62.9L57.7 64.1L57.5 65.2L56.7 65.6L55.8 67.7L55.2 67.9L53.7 67.5L53.1 66.3L52 65.6L52.1 64.6L52.5 64.2L52.1 63.3L53.2 62.6L53.6 61.1L51.9 61.5L50.3 60.6L48.5 61L46.8 62.4L45.7 62L44.5 62.3L44 63.1L43.6 62.6L43.3 63.3L41.7 63.2L40.9 63.9L40.5 63.8L40.2 63L39.7 62.9L38.9 63.6L38.9 65L38.4 65.8L36.7 64.7L35.9 65.1L35.1 64.8L34.6 65.4L33.5 64.7L33 65.3L32.7 63.4L33 63L33.6 62.6L35.2 62.6L36.1 61.3L37.3 61L41 57.5L40.8 56.9L43 56L44.3 56.8L45.2 56.3L48.2 56.3L49.5 55.5L51.3 55.7L52.7 55L53.1 55.4L52.5 56.2L55 56.6L54.9 56.2L55.6 56.1L56.1 55.2L56.7 55L56.1 53.8L59.8 48.8L59.4 46.9L59.7 46L62.2 45.1L61.9 46.4L60.9 47L60.5 46.8L60.4 47.4L61.1 48.3L60.9 49L62.4 49.4L62.8 48.5L66.6 47L68 45.9L69.4 43.4L72 41.4L72.6 39.3L73.6 37.8L74.9 33.9L74.8 32.1L74.1 31.7L73.6 31.9L73.3 31.1L73.8 31.3L74.6 30.4L74.8 29.1Z"/>
  <path d="M83.9 0.3L88.3 5.2L92 8L94 7.9L94.8 8.8L96.4 9L99.2 6.6L99.2 7.3L98 9.9L99.1 12.6L99.8 12.7L100 13.2L98.2 13.5L98.1 13.9L97.2 14.3L96.7 13.9L96.4 14.6L94.6 14.1L92.5 15.1L90 18L89.5 20.2L82.6 16.3L81.2 16.6L79.3 18L78 16.6L77.1 16.5L76.2 17.4L76 18.4L77.2 19.2L77.9 19.1L80.1 20.8L79.3 21.5L77.9 20.8L76.7 21.6L76.5 22.6L75.6 23.2L74.8 23L74.6 22.2L75.4 20.3L74.9 19.4L73.7 18.4L73.9 16.3L75.6 15.2L75.8 15.5L77.1 14.1L76.2 13L76.3 12.3L76.8 12.1L78.4 13.1L79.2 12.9L80.2 13.4L81.1 12.6L81.3 11.9L80.8 10.1L82.2 8.9L82.3 7L82.9 5.2L81.9 1.5L82.4 0.6L83.7 0Z"/>
  <path d="M30.7 70.8L30.6 70.1L29.8 69.6L29.4 70L29.8 71.3L30.3 71.5L30.4 72.4L29.6 72.9L29.5 71.8L28.5 72L28.2 72.5L27 70.8L27.4 70.2L28 71.5L28.5 70.6L27.6 70.3L26.7 69.4L26.8 68.5L27.9 68.8L28 67.6L28.9 68.1L29.8 66.9L30 67.4L30.5 67.2L30.8 66.1L32.3 65.3L33.3 65.6L33.8 67.1L35.2 67.3L35.7 66.8L36.4 66.9L36.7 67.5L36.5 68.3L35.7 69.1L37.3 69.5L37 69.9L37.7 70.3L37.5 70.7L37.8 71.8L36.4 73.3L34.9 79.7L33.6 79.4L33.4 79.9L33.8 80.1L33 81.3L32 81.7L32.4 80.1L31.9 78.8L32.4 78.5L32.3 77.9L31.7 77.9L31.1 79.3L31.7 80.4L31.6 80.9L29.7 80.5L29.6 80.2L30.3 78.4L29.5 77.5L29.5 75.8L30.3 75.4L31.8 72.6Z"/>
  <path d="M49.1 63.8L49.9 63.6L49.8 64.7L50.3 65.3L50.1 66.2L48.9 66.9L48 68.9L46.7 67.8L45.3 67.7L43.7 68.8L43.7 69.4L42.6 70.5L42.1 71.9L41.6 72.1L40.8 71.8L40.9 71.1L40.1 71L39.6 68L41 66.6L41.4 65L42.2 64.2L43.1 65.4L44.9 65.2L45.7 63.7L46.8 62.9L47.8 62.8Z"/>
  <path d="M21 106.2L19.2 107.6L18.5 108.9L18.6 109.4L17.9 109.7L18.3 107.7L19.2 107.2L19 106.7L19.4 106.2L19.6 106.6L21 105.6Z"/>
  <path d="M67.5 42L68.1 42L67.7 43L66.7 43.5L67 42.6L66.5 42.4L66.9 41.4L67.9 40.7Z"/>
  <path d="M51.3 63.1L51.5 63.5L50.4 63.9L50.1 63.4L51.6 61.6Z"/>
  <path d="M27.4 96.4L25.8 97.9L25.2 97.7L25.2 97.2L25.6 96.8Z"/>
  <path d="M29.6 73.3L29.7 74.3L29.3 74.8L28.8 74.6L28.9 73.4Z"/>
  <path d="M31 84.9L31.8 85.5L31.4 86.2L30.7 86.2L30.4 85.4Z"/>
  <path d="M33.5 84.4L33.1 85.5L32.6 85.5L33.5 82.8Z"/>
  <path d="M26.3 61L26 63L25.4 62.9L25.6 61.3Z"/>
  <path d="M23.4 72L22.9 72.9L22.3 72.8L22.7 72.1Z"/>
  <path d="M44.2 52.5L44 52.8L43.4 52.5L43.5 52L43.8 51.8Z"/>
  <path d="M23.9 100.6L23.6 99.5L24 99.5L24.2 100.2Z"/>
  <path d="M0.2 119.2L0.9 119.4L0.6 120L0 119.6Z"/>
  <path d="M30.6 67.3C28.4 64.5 26.8 62.3 26.8 59.4a3.8 3.8 0 1 1 7.6 0c0 2.9-1.6 5.1-3.8 7.9Z" fill="#c6f56c" stroke="#101c30" stroke-width="1.2"/>
  <circle cx="30.6" cy="59.3" r="1.25" fill="#101c30" stroke="none"/>
 </g>
 <g font-family="Hiragino Sans, Hiragino Kaku Gothic ProN, sans-serif">
 <circle cx="69" cy="73" r="6" fill="#c6f56c"/><text x="89" y="80" font-size="19" letter-spacing="3" fill="#c6f56c">FUKUOKA, JAPAN / ZK COMMUNITY</text>
 <text x="62" y="213" font-size="96" font-weight="800" letter-spacing="-3" fill="#c6f56c">ZK</text><text x="239" y="213" font-size="96" font-weight="800" letter-spacing="-3" fill="#ffffff">Fukuoka</text>
 <text x="66" y="309" font-size="${size}" font-weight="700" fill="#c6f56c">${title[0]}</text>
 <text x="66" y="383" font-size="${size}" font-weight="700" fill="#c6f56c">${title[1]}</text>
 <text x="68" y="456" font-size="22" fill="#d4e2ef">${en?'Learn the math. Write the code. Build together.':'数学を学び，コードを書き，仲間とつくる．'}</text>
 <text x="836" y="396" font-size="15" letter-spacing="2" fill="#d4e2ef">KEEP THE SECRET.</text><text x="836" y="420" font-size="15" letter-spacing="2" fill="#d4e2ef">SHARE THE PROOF.</text>
 <path d="M785 511H1142M807 511V474H840V511M855 511V452H891V511M908 511V472H936V511M974 511L988 435L1002 511M988 435V411M1021 511V461H1057V511M1070 511V478H1100V511M1110 511V455H1142V511" fill="none" stroke="#7ce6d0" stroke-width="2" opacity=".6"/>
 </g></svg>`;
 const base=path.join(out,`zk-fukuoka-${en?'en':'ja'}`);
 fs.writeFileSync(base+'.svg',svg);
 await sharp(Buffer.from(svg)).png().toFile(base+'.png');
}
Promise.all([build(false),build(true)]).catch(e=>{console.error(e);process.exitCode=1});
