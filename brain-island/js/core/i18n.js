/* i18n: all interface text lives in languages/{zh,en,ms}.json (flat "dotted.keys"). t(key, vars) looks the key up in the
   current language, then English, then shows the key itself (so a missing translation is visible, never blank).
   {name} in a string is replaced from vars (escaped by the caller when put into HTML). The choice is kept in localStorage. */
const LANGS = [
  { id: 'zh', label: '中文', short: '中', html: 'zh-Hans' },
  { id: 'en', label: 'English', short: 'EN', html: 'en' },
  { id: 'ms', label: 'Bahasa Melayu', short: 'BM', html: 'ms' }
];
const I18N = { lang: 'zh', dict: {}, ready: false };
function langOk(l) { return LANGS.some(x => x.id === l); }
function detectLang() {
  const saved = lsGet('bi-lang'); if (langOk(saved)) return saved;
  const n = (navigator.language || '').toLowerCase();
  return n.startsWith('ms') || n.startsWith('id') ? 'ms' : n.startsWith('en') ? 'en' : 'zh';
}
async function loadLanguages() {
  const res = await Promise.all(LANGS.map(l => fetch('languages/' + l.id + '.json', { cache: 'no-cache' }).then(r => { if (!r.ok) throw new Error(l.id + '.json ' + r.status); return r.json(); })));
  LANGS.forEach((l, i) => { I18N.dict[l.id] = res[i]; });
  I18N.lang = detectLang(); I18N.ready = true; applyLangAttr();
}
function setLang(l) { if (!langOk(l)) return; I18N.lang = l; lsSet('bi-lang', l); applyLangAttr(); }
function applyLangAttr() { document.documentElement.lang = (LANGS.find(x => x.id === I18N.lang) || LANGS[0]).html; document.title = t('app.name'); }
function t(key, vars) {
  const d = I18N.dict[I18N.lang] || {}, en = I18N.dict.en || {};
  let s = own(d, key) ? d[key] : own(en, key) ? en[key] : key;
  if (vars) s = s.replace(/\{(\w+)\}/g, (m, k) => (own(vars, k) ? vars[k] : m));
  return s;
}
/* HTML-safe version for templates */
const T = (key, vars) => esc(t(key, vars));
