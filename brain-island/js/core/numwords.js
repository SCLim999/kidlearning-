/* Numbers written as words in the three languages (0–99 999), for Number Quest's "read the number" questions. */
function numWords(n, lang) {
  n = Math.floor(n);
  if (lang === 'zh') return zhNum(n);
  if (lang === 'ms') return msNum(n);
  return enNum(n);
}
function zhNum(n) {
  const D = '零一二三四五六七八九', U = ['', '十', '百', '千', '万'];
  if (n === 0) return '零'; if (n < 0) return '负' + zhNum(-n);
  if (n >= 10 && n < 20) return '十' + (n % 10 ? D[n % 10] : '');
  const s = String(n); let out = '', zero = false;
  for (let i = 0; i < s.length; i++) { const d = +s[i], u = s.length - 1 - i;
    if (d === 0) { zero = true; continue; } if (zero && out) out += '零'; zero = false; out += D[d] + U[u]; }
  return out;
}
function enNum(n) {
  const O = ['zero', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten', 'eleven', 'twelve', 'thirteen', 'fourteen', 'fifteen', 'sixteen', 'seventeen', 'eighteen', 'nineteen'];
  const Tn = ['', '', 'twenty', 'thirty', 'forty', 'fifty', 'sixty', 'seventy', 'eighty', 'ninety'];
  if (n < 0) return 'minus ' + enNum(-n); if (n < 20) return O[n];
  if (n < 100) return Tn[Math.floor(n / 10)] + (n % 10 ? '-' + O[n % 10] : '');
  if (n < 1000) return O[Math.floor(n / 100)] + ' hundred' + (n % 100 ? ' and ' + enNum(n % 100) : '');
  return enNum(Math.floor(n / 1000)) + ' thousand' + (n % 1000 ? (n % 1000 < 100 ? ' and ' : ' ') + enNum(n % 1000) : '');
}
function msNum(n) {
  const O = ['kosong', 'satu', 'dua', 'tiga', 'empat', 'lima', 'enam', 'tujuh', 'lapan', 'sembilan'];
  if (n < 0) return 'negatif ' + msNum(-n); if (n < 10) return O[n];
  if (n === 10) return 'sepuluh'; if (n === 11) return 'sebelas'; if (n < 20) return O[n - 10] + ' belas';
  if (n < 100) return O[Math.floor(n / 10)] + ' puluh' + (n % 10 ? ' ' + O[n % 10] : '');
  if (n < 1000) return (n < 200 ? 'seratus' : O[Math.floor(n / 100)] + ' ratus') + (n % 100 ? ' ' + msNum(n % 100) : '');
  return (n < 2000 ? 'seribu' : msNum(Math.floor(n / 1000)) + ' ribu') + (n % 1000 ? ' ' + msNum(n % 1000) : '');
}
