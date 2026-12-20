const fs = require('fs');
const path = require('path');
const html = fs.readFileSync(path.join(__dirname, '..', 'index.html'), 'utf8');
const start = html.indexOf('const DEFAULT_QUESTIONS = [');
const end = html.indexOf('\n      ];', start);
if (start < 0 || end < 0) throw new Error('DEFAULT_QUESTIONS not found');
const src = html.slice(start, end + 10).replace('const DEFAULT_QUESTIONS', 'globalThis.Q');
eval(src);
const Q = globalThis.Q;
let errors = 0;
const allowedTypes = ['single','multiple','input','matching','case'];
for (const q of Q) {
  const errs = [];
  if (!q.question || !q.question.trim()) errs.push('пустой текст');
  if (!allowedTypes.includes(q.type)) errs.push('тип ' + q.type);
  if (!(q.points > 0)) errs.push('баллы');
  for (const forbidden of ['correct','correctValues','explanation','correctText','pairs']) {
    if (q[forbidden] !== undefined) errs.push('ключи в HTML: ' + forbidden);
  }
  if (['single','multiple','case'].includes(q.type)) {
    if (!Array.isArray(q.options) || q.options.length < 2) errs.push('варианты');
    else if (new Set(q.options).size !== q.options.length) errs.push('дубли вариантов');
  }
  if (q.type === 'input' && (!q.hint || !q.placeholder)) errs.push('подсказка/placeholder');
  if (q.type === 'matching') {
    if (!Array.isArray(q.lefts) || q.lefts.length < 2) errs.push('левые части');
    if (!Array.isArray(q.rights) || q.rights.length !== q.lefts.length) errs.push('правые части');
    else if (new Set(q.rights).size !== q.rights.length) errs.push('дубли правых значений');
  }
  if (q.type === 'case' && !q.documentHtml) errs.push('нет макета документа');
  if (errs.length) { errors++; console.log('ID', q.id, '→', errs.join(', ')); }
}
console.log('questions in DEFAULT_QUESTIONS:', Q.length);
console.log('questions with problems:', errors);
const total = Q.reduce((s, q) => s + q.points, 0);
console.log('total points:', total);
console.log('by type:', Q.reduce((a, q) => (a[q.type] = (a[q.type] || 0) + 1, a), {}));
