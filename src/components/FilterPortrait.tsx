"use client";

import Image from "next/image";
import { useEffect, useRef, useState, type PointerEvent } from "react";
import { boxBlur, compile, FUNCTIONS, VARIABLES, type Kernel } from "@/lib/kernel";

const SIZE = 640; // working resolution
const TILE = 64; // filters are revealed tile by tile, the way Halide schedules them
const SWEEP_MS = 420;

const PRESETS = [
  { name: "Original", code: "in(x, y)" },
  { name: "Clarity", code: "in(x, y) + 1.4 * (in(x, y) - blur(x, y))" },
  { name: "Grain", code: "in(x, y) + 0.45 * (noise(x, y) - 0.5)" },
  { name: "Temperature", code: "in(x, y) * select(c == 0, 1.15, c == 2, 0.6, 1.0)" },
  {
    name: "Halftone",
    code: "select(hypot(x % 6 - 2.5, y % 6 - 2.5) < 3.4 * in(x / 6 * 6 + 3, y / 6 * 6 + 3), 1, 0)",
  },
  {
    name: "Edges",
    code: "3 * abs(in(x + 1, y) - in(x - 1, y)) + 3 * abs(in(x, y + 1) - in(x, y - 1))",
  },
];

type Pixels = { src: Float32Array; blurred: Float32Array; raw: ImageData };

function highlight(code: string) {
  return code.split(/([A-Za-z_]\w*|\d+\.?\d*|\.\d+)/).map((part, i) => {
    const kind = FUNCTIONS.includes(part)
      ? "fn"
      : VARIABLES.includes(part)
        ? "var"
        : /^[\d.]+$/.test(part)
          ? "num"
          : undefined;
    return kind ? (
      <span key={i} className={`k-${kind}`}>
        {part}
      </span>
    ) : (
      part
    );
  });
}

export default function FilterPortrait() {
  const imgRef = useRef<HTMLImageElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const pixelsRef = useRef<Pixels | null>(null);
  const shownRef = useRef<ImageData | null>(null);
  const frameRef = useRef(0);

  const [code, setCode] = useState(PRESETS[0].code);
  const [error, setError] = useState<string | null>(null);
  const [ms, setMs] = useState<number | null>(null);
  const [probe, setProbe] = useState<{ x: number; y: number; rgb: number[] } | null>(null);

  // Decode the portrait into floats once, the first time it's needed.
  function pixels(): Pixels | null {
    if (pixelsRef.current) return pixelsRef.current;
    const img = imgRef.current;
    if (!img?.complete || !img.naturalWidth) return null;
    const scratch = document.createElement("canvas");
    scratch.width = scratch.height = SIZE;
    const ctx = scratch.getContext("2d", { willReadFrequently: true });
    if (!ctx) return null;
    ctx.imageSmoothingQuality = "high";
    ctx.drawImage(img, 0, 0, SIZE, SIZE);
    const raw = ctx.getImageData(0, 0, SIZE, SIZE);
    const src = new Float32Array(SIZE * SIZE * 3);
    for (let i = 0, j = 0; i < raw.data.length; i += 4) {
      src[j++] = raw.data[i] / 255;
      src[j++] = raw.data[i + 1] / 255;
      src[j++] = raw.data[i + 2] / 255;
    }
    pixelsRef.current = { src, blurred: boxBlur(src, SIZE, SIZE, 14), raw };
    return pixelsRef.current;
  }

  function execute(kernel: Kernel, p: Pixels) {
    const out = new ImageData(SIZE, SIZE);
    const start = performance.now();
    kernel(p.src, p.blurred, SIZE, SIZE, out.data);
    return { out, took: performance.now() - start };
  }

  // Paint `out` over the canvas in a diagonal wave of tiles.
  function reveal(out: ImageData, animate: boolean) {
    const ctx = canvasRef.current?.getContext("2d");
    if (!ctx) return;
    cancelAnimationFrame(frameRef.current);
    shownRef.current = out;
    if (!animate || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      ctx.putImageData(out, 0, 0);
      return;
    }
    const n = SIZE / TILE;
    const tiles = Array.from({ length: n * n }, (_, i) => {
      const tx = i % n;
      const ty = Math.floor(i / n);
      return { tx, ty, at: ((tx + ty) / (2 * n - 2)) * 0.75 + Math.random() * 0.25 };
    }).sort((a, b) => a.at - b.at);
    const start = performance.now();
    let next = 0;
    const step = (now: number) => {
      const t = (now - start) / SWEEP_MS;
      while (next < tiles.length && tiles[next].at <= t) {
        const { tx, ty } = tiles[next++];
        ctx.putImageData(out, 0, 0, tx * TILE, ty * TILE, TILE, TILE);
      }
      if (next < tiles.length) frameRef.current = requestAnimationFrame(step);
    };
    frameRef.current = requestAnimationFrame(step);
  }

  function run(source: string, animate: boolean) {
    setCode(source);
    try {
      const kernel = compile(source);
      const p = pixels();
      if (!p) {
        // The picture is still loading, so try again when it arrives.
        imgRef.current?.addEventListener("load", () => run(source, animate), { once: true });
        return;
      }
      const canvas = canvasRef.current;
      if (canvas && !shownRef.current) canvas.getContext("2d")?.putImageData(p.raw, 0, 0);
      const { out, took } = execute(kernel, p);
      setMs(took);
      setError(null);
      reveal(out, animate);
    } catch (e) {
      setError(e instanceof Error ? e.message : "That kernel doesn't compile.");
    }
  }

  // One halftone pass over the portrait on load, settling back on the original.
  useEffect(() => {
    const img = imgRef.current;
    if (!img || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let settle = 0;
    const intro = () => {
      if (shownRef.current) return;
      const p = pixels();
      const ctx = canvasRef.current?.getContext("2d");
      if (!p || !ctx) return;
      ctx.putImageData(p.raw, 0, 0);
      reveal(execute(compile(PRESETS[4].code), p).out, true);
      const halftone = shownRef.current;
      settle = window.setTimeout(() => {
        if (shownRef.current === halftone) reveal(p.raw, true);
      }, SWEEP_MS + 500);
    };
    const begin = window.setTimeout(() => {
      if (img.complete) intro();
      else img.addEventListener("load", intro, { once: true });
    }, 500);
    return () => {
      clearTimeout(begin);
      clearTimeout(settle);
      cancelAnimationFrame(frameRef.current);
      img.removeEventListener("load", intro);
    };
    // Runs once on mount; the helpers only touch refs.
  }, []);

  function inspect(e: PointerEvent<HTMLDivElement>) {
    const p = pixels();
    if (!p) return;
    const box = e.currentTarget.getBoundingClientRect();
    const x = Math.min(SIZE - 1, Math.max(0, Math.floor(((e.clientX - box.left) / box.width) * SIZE)));
    const y = Math.min(SIZE - 1, Math.max(0, Math.floor(((e.clientY - box.top) / box.height) * SIZE)));
    const data = (shownRef.current ?? p.raw).data;
    const i = (y * SIZE + x) * 4;
    setProbe({ x, y, rgb: [data[i], data[i + 1], data[i + 2]] });
  }

  const isOriginal = code.trim() === PRESETS[0].code && !error;

  return (
    <>
      <div
        className="portrait"
        onPointerMove={inspect}
        onPointerDown={inspect}
        onPointerLeave={() => setProbe(null)}
      >
        <Image
          ref={imgRef}
          src="/images/subhash.jpg"
          alt="Illustrated portrait of Subhash Jha at a desk, in a crimson T-shirt, with a code editor and a poster reading Build, Learn, Ship, Repeat"
          width={1200}
          height={1200}
          sizes="(max-width: 860px) 100vw, 520px"
          priority
        />
        <canvas ref={canvasRef} width={SIZE} height={SIZE} aria-hidden="true" />
      </div>

      <div className="lab">
        <div className="lab-presets" role="group" aria-label="Portrait filters">
          {PRESETS.map((p) => (
            <button
              key={p.name}
              type="button"
              aria-pressed={code === p.code}
              onClick={() => run(p.code, true)}
            >
              {p.name}
            </button>
          ))}
        </div>

        <div className="lab-editor">
          <label htmlFor="kernel">
            out(x, y) =<span className="sr-only"> filter kernel, editable</span>
          </label>
          <div className="lab-code">
            <pre aria-hidden="true">
              {highlight(code)}
              {"\n"}
            </pre>
            <textarea
              id="kernel"
              value={code}
              onChange={(e) => run(e.target.value.replace(/\n/g, " "), false)}
              spellCheck={false}
              autoCapitalize="off"
              autoCorrect="off"
              autoComplete="off"
              maxLength={600}
              aria-invalid={Boolean(error)}
              aria-describedby="kernel-status"
            />
          </div>
          <p id="kernel-status" className="lab-status" data-error={Boolean(error)} aria-live="polite">
            {error ? (
              error
            ) : probe ? (
              <>
                <i style={{ background: `rgb(${probe.rgb.join()})` }} />({probe.x}, {probe.y}) is rgb(
                {probe.rgb.join(", ")})
              </>
            ) : ms !== null && !isOriginal ? (
              `Ran on ${(SIZE * SIZE).toLocaleString("en-US")} pixels in ${ms.toFixed(1)} ms`
            ) : (
              "Pick a filter, or edit the code"
            )}
          </p>
        </div>

        <p className="lab-note">
          I built Clarity, Dehaze, Grain and Temperature for Photoshop in Halide. These are toy versions that run in your
          browser.
        </p>
      </div>
    </>
  );
}
