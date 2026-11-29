const normalize = value => value.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'')
  .replace(/r\$\s*(\d{1,3}(?:\.\d{3})+)(?!\d)/g,(_,n)=>n.replace(/\./g,''))
  .replace(/\b\d{1,3}(?:\.\d{3})+(?=,\d)/g,s=>s.replace(/\./g,''))
  .replace(/(\d),(?=\d)/g,'$1.').replace(/[−–]/g,'-').replace(/[×·]/g,'*')
  .replace(/÷/g,'/').replace(/[⁻⁰¹²³⁴⁵⁶⁷⁸⁹]+/g, s => '^' + [...s].map(c => '-0123456789'['⁻⁰¹²³⁴⁵⁶⁷⁸⁹'.indexOf(c)]).join(''));
const add = (a,b,sign = 1) => Array.from({length:Math.max(a.length,b.length)}, (_,i)=>(a[i] || 0) + sign * (b[i] || 0));
function multiply(a,b) {
  if (a.length + b.length > 33) throw Error();
  const result = Array(a.length+b.length-1).fill(0);
  a.forEach((n,i)=>b.forEach((m,j)=>{result[i+j] += n*m;}));
  return result;
}
export function polynomial(input) {
  const source = normalize(input).replace(/\s/g,'').replace(/r\$/g,'');
  const tokens = source.match(/\d+(?:\.\d+)?|[x()+*/^%\-]/g) || [];
  if (!source || tokens.join('') !== source || tokens.length > 110) throw Error();
  let i = 0;
  function atom() {
    const token = tokens[i++];
    let value;
    if (token === '(') {
      value = sum();
      if (tokens[i++] !== ')') throw Error();
    } else if (token === 'x') value = [0,1];
    else if (token && /^\d/.test(token)) value = [Number(token)];
    else throw Error();
    if (tokens[i] === '%') { i++; value = value.map(n=>n/100); }
    if (tokens[i] === '^') {
      i++;
      const exponent = unary();
      const power = exponent[0];
      if (exponent.length !== 1 || !Number.isInteger(power) || Math.abs(power) > 24) throw Error();
      if (value.length === 1) return [value[0] ** power];
      if (power < 0) throw Error();
      const base = value;
      value = [1];
      for(let n=0;n<power;n++) value = multiply(value,base);
    }
    return value;
  }
  function unary() {
    if (tokens[i] === '+') { i++; return unary(); }
    if (tokens[i] === '-') { i++; return unary().map(n=>-n); }
    return atom();
  }
  function product() {
    let value = unary();
    while (i < tokens.length && /^[*/(x\d]/.test(tokens[i])) {
      const op = tokens[i];
      if (op === '*' || op === '/') i++;
      const rhs = unary();
      if (op === '/') {
        if (rhs.length !== 1 || !rhs[0]) throw Error();
        value = value.map(n=>n/rhs[0]);
      } else value = multiply(value,rhs);
    }
    return value;
  }
  function sum() {
    let value = product();
    while (tokens[i] === '+' || tokens[i] === '-') {
      const sign = tokens[i++] === '+' ? 1 : -1;
      value = add(value,product(),sign);
    }
    return value;
  }
  const result = sum();
  if (i !== tokens.length || !result.every(Number.isFinite)) throw Error();
  return result;
}
function equivalent(input, expected, tolerance = 0) {
  try {
    return add(polynomial(input),polynomial(expected),-1).every(n => Math.abs(n) <= Math.max(1e-10,tolerance));
  } catch { return false; }
}
const clean = s => normalize(s).replace(/[.!?]+$/,'').trim();
export function grade(raw, question) {
  const {answer,choices,tolerance,reason} = question;
  const parts = raw.trim().split(/[=\n]/).filter(s=>s.trim());
  const last = (parts.at(-1) || '').trim();
  let correct;
  if (choices) {
    const match = choices.filter(choice => new RegExp('(?:^|\\b)' + clean(choice) + '(?:$|\\b)').test(clean(last)));
    correct = match.length === 1 && match[0] === answer;
  } else {
    const candidate = last.replace(/\s*(?:reais|segundos|peças|anos|unidades)\s*\.?$/i,'').replace(/%\s*$/,'');
    const numeric = normalize(candidate).match(/(?:^|\s)(-?\d+(?:\.\d+)?)\s*[.!]?$/);
    correct = equivalent(candidate,answer,tolerance) ||
      (/^[a-zà-ú]/i.test(candidate) && !/[*×÷/^]/.test(candidate) && numeric && equivalent(numeric[1],answer,tolerance));
  }
  let reasoning = null;
  let adjustment = 'Volte à primeira operação. ' + question.steps[0];
  if (reason === 'discount') {
    const [future, factor, periods] = question.inputs;
    const computation = parts.map(p => normalize(p).replace(/r\$/g,'').replace(/\s/g,''));
    const denominator = String(factor ** periods);
    const validDivision = computation.some(p => {
      const slash = p.indexOf('/');
      return slash>0 && equivalent(p.slice(0,slash),String(future)) && equivalent(p.slice(slash+1),denominator);
    });
    const words = clean(raw);
    const naturalDivision = /divid/.test(words) && words.includes(String(future)) &&
      (words.includes(String(Number(denominator).toFixed(2))) || (words.includes(String(factor)) && /quadrado|dois|\^2/.test(words)));
    reasoning = Boolean(validDivision || naturalDivision) && !computation.some(p => p.includes('*') && equivalent(p,String(future * factor ** periods)));
    adjustment = reasoning ? 'A divisão está montada corretamente. Recalcule o denominador e o quociente.' : 'Para trazer do ano ' + periods + ' ao ano 0, divida pelo fator (1 + taxa) elevado a ' + periods + '.';
  } else if (reason === 'factor') {
    reasoning = Boolean(correct && /\(.*\)(?:\^2|²|\s*[*×·]?\s*\()/s.test(last));
    adjustment = correct ? 'A expressão é equivalente. Escreva-a como produto ou potência.' : (question.focus || question.steps[0]);
  }
  return { correct:Boolean(correct), reasoning, passed:Boolean(correct && reasoning !== false), adjustment };
}
