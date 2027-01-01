// A tiny per-pixel expression language, loosely modelled on Halide, used by the
// portrait on the home page. Source text is parsed into typed JavaScript built
// only from the grammar below, so visitors' input never reaches the JS engine
// as raw text.
//
//   in(x, y)            current channel at a pixel, 0 to 1 (edges are clamped)
//   blur(x, y)          the same, from a wide box blur
//   luma(x, y)          brightness at a pixel
//   noise(x, y)         repeatable random number, 0 to 1
//   select(cond, a, b)  a if cond, else b; chains like Halide's select
//   x, y, c, w, h       position, channel (0 red, 1 green, 2 blue), size
//
// As in Halide, dividing two integers rounds down: x / 8 * 8 snaps to a grid.

export type Kernel = (
  src: Float32Array,
  blurred: Float32Array,
  w: number,
  h: number,
  out: Uint8ClampedArray
) => void;

type Kind = "int" | "float" | "bool";
type Node = { js: string; kind: Kind };
type Token = { type: "num" | "name" | "op"; text: string };

export const VARIABLES = ["x", "y", "c", "w", "h"];

const SAMPLERS: Record<string, string> = {
  in: "S",
  blur: "B",
};

// name -> [argument count, JS callee]
const MATH: Record<string, [number, string]> = {
  abs: [1, "Math.abs"],
  sqrt: [1, "Math.sqrt"],
  sin: [1, "Math.sin"],
  cos: [1, "Math.cos"],
  floor: [1, "Math.floor"],
  exp: [1, "Math.exp"],
  pow: [2, "Math.pow"],
  hypot: [2, "Math.hypot"],
  min: [2, "Math.min"],
  max: [2, "Math.max"],
  noise: [2, "N"],
  luma: [2, "L"],
};

export const FUNCTIONS = [...Object.keys(SAMPLERS), ...Object.keys(MATH), "select", "clamp"];

const MAX_SOURCE = 600;

export function tokenize(source: string): Token[] {
  const tokens: Token[] = [];
  const re = /\s*(?:(\d+\.?\d*|\.\d+)|([A-Za-z_]\w*)|(<=|>=|==|!=|&&|\|\||[-+*/%<>(),!]))/y;
  let end = source.length;
  while (end > 0 && /\s/.test(source[end - 1])) end--;
  while (re.lastIndex < end) {
    const at = re.lastIndex;
    const m = re.exec(source);
    if (!m) {
      const bad = source.slice(at).trim()[0];
      throw new Error(`I can't read "${bad}" here.`);
    }
    if (m[1]) tokens.push({ type: "num", text: m[1] });
    else if (m[2]) tokens.push({ type: "name", text: m[2] });
    else tokens.push({ type: "op", text: m[3] });
  }
  return tokens;
}

function parse(source: string): Node {
  if (source.length > MAX_SOURCE) throw new Error("That's a long kernel. Keep it under 600 characters.");
  const tokens = tokenize(source);
  let i = 0;

  const peek = () => tokens[i]?.text;
  const eat = (text: string) => {
    if (peek() !== text) {
      throw new Error(peek() ? `Expected "${text}" before "${peek()}".` : `Missing "${text}" at the end.`);
    }
    i++;
  };

  const LEVELS = [["||"], ["&&"], ["==", "!=", "<", ">", "<=", ">="], ["+", "-"], ["*", "/", "%"]];

  function binary(level: number): Node {
    if (level === LEVELS.length) return unary();
    let left = binary(level + 1);
    while (tokens[i]?.type === "op" && LEVELS[level].includes(tokens[i].text)) {
      const op = tokens[i++].text;
      left = combine(op, left, binary(level + 1));
    }
    return left;
  }

  function combine(op: string, a: Node, b: Node): Node {
    const int = a.kind !== "float" && b.kind !== "float";
    if (level2(op)) return { js: `(${a.js}${op}${b.js})`, kind: "bool" };
    if (op === "/" && int) return { js: `Math.floor(${a.js}/${b.js})`, kind: "int" };
    if (op === "%") return { js: `M(${a.js},${b.js})`, kind: int ? "int" : "float" };
    return { js: `(${a.js}${op}${b.js})`, kind: int ? "int" : "float" };
  }

  function level2(op: string) {
    return LEVELS[0].includes(op) || LEVELS[1].includes(op) || LEVELS[2].includes(op);
  }

  function unary(): Node {
    const op = peek();
    if (op === "-" || op === "!") {
      i++;
      const v = unary();
      return { js: `(${op}${v.js})`, kind: op === "!" ? "bool" : v.kind };
    }
    return primary();
  }

  function args(): Node[] {
    eat("(");
    const list: Node[] = [];
    if (peek() !== ")") {
      list.push(binary(0));
      while (peek() === ",") {
        i++;
        list.push(binary(0));
      }
    }
    eat(")");
    return list;
  }

  function primary(): Node {
    const t = tokens[i];
    if (!t) throw new Error("The kernel stops halfway. Finish the expression.");
    if (t.text === "(") {
      i++;
      const inner = binary(0);
      eat(")");
      return { js: `(${inner.js})`, kind: inner.kind };
    }
    if (t.type === "num") {
      i++;
      return { js: String(Number(t.text)), kind: t.text.includes(".") ? "float" : "int" };
    }
    if (t.type !== "name") throw new Error(`Unexpected "${t.text}".`);
    i++;
    const name = t.text;
    if (VARIABLES.includes(name)) return { js: name, kind: "int" };
    if (!FUNCTIONS.includes(name)) {
      throw new Error(`I don't know "${name}". Try in, blur, luma, noise, select, sin or sqrt.`);
    }
    if (peek() !== "(") throw new Error(`"${name}" is a function, so it needs (…).`);
    const list = args();

    if (name === "select") {
      if (list.length < 3 || list.length % 2 === 0) {
        throw new Error("select needs (condition, value, otherwise).");
      }
      let js = list[list.length - 1].js;
      for (let k = list.length - 3; k >= 0; k -= 2) js = `(${list[k].js}?${list[k + 1].js}:${js})`;
      const values = list.filter((_, k) => k % 2 === 1 || k === list.length - 1);
      return { js, kind: values.some((v) => v.kind === "float") ? "float" : "int" };
    }
    if (name === "clamp") {
      if (list.length !== 3) throw new Error("clamp needs (value, low, high).");
      return { js: `Math.min(Math.max(${list[0].js},${list[1].js}),${list[2].js})`, kind: "float" };
    }
    if (name in SAMPLERS) {
      if (list.length !== 2 && list.length !== 3) throw new Error(`${name} needs (x, y).`);
      return { js: `P(${SAMPLERS[name]},${list[0].js},${list[1].js},${list[2]?.js ?? "c"})`, kind: "float" };
    }
    const [arity, callee] = MATH[name];
    if (list.length !== arity) {
      throw new Error(`${name} needs ${arity} value${arity > 1 ? "s" : ""}, not ${list.length}.`);
    }
    return { js: `${callee}(${list.map((a) => a.js).join(",")})`, kind: name === "floor" ? "int" : "float" };
  }

  if (!tokens.length) throw new Error("Write an expression, for example in(x, y).");
  const result = binary(0);
  if (i < tokens.length) throw new Error(`Unexpected "${peek()}".`);
  return result;
}

export function compile(source: string): Kernel {
  const { js } = parse(source);
  return new Function(
    "S",
    "B",
    "w",
    "h",
    "O",
    `"use strict";
    const X=(v)=>v<0?0:v>=w?w-1:Math.floor(v), Y=(v)=>v<0?0:v>=h?h-1:Math.floor(v);
    const P=(A,x,y,c)=>A[(Y(y)*w+X(x))*3+(c<1?0:c<2?1:2)];
    const L=(x,y)=>{const i=(Y(y)*w+X(x))*3;return .2126*S[i]+.7152*S[i+1]+.0722*S[i+2]};
    const N=(x,y)=>{let n=Math.imul(Math.floor(x),374761393)+Math.imul(Math.floor(y),668265263)|0;n=Math.imul(n^n>>>13,1274126177);return((n^n>>>16)>>>0)/4294967296};
    const M=(a,b)=>{const r=a%b;return r<0?r+Math.abs(b):r};
    for(let y=0,o=0;y<h;y++)for(let x=0;x<w;x++,o++){for(let c=0;c<3;c++)O[o++]=(${js})*255;O[o]=255}`
  ) as Kernel;
}

/** Three passes of a sliding box blur, close to a Gaussian. Used for blur(). */
export function boxBlur(src: Float32Array, w: number, h: number, radius: number): Float32Array {
  let a = Float32Array.from(src);
  let b = new Float32Array(src.length);
  const size = radius * 2 + 1;
  const pass = (n: number, lines: number, step: number, stride: number) => {
    for (let l = 0; l < lines; l++) {
      for (let ch = 0; ch < 3; ch++) {
        const base = l * stride + ch;
        const at = (k: number) => a[base + Math.min(n - 1, Math.max(0, k)) * step];
        let sum = 0;
        for (let k = -radius; k <= radius; k++) sum += at(k);
        for (let k = 0; k < n; k++) {
          b[base + k * step] = sum / size;
          sum += at(k + radius + 1) - at(k - radius);
        }
      }
    }
    [a, b] = [b, a];
  };
  for (let i = 0; i < 3; i++) {
    pass(w, h, 3, w * 3);
    pass(h, w, w * 3, 3);
  }
  return a;
}
