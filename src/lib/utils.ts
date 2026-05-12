export function cn(...args: Array<string | false | null | undefined>) {
  return args.filter(Boolean).join(' ');
}

export function normalize(s: string) {
  return String(s).toLowerCase()
    .normalize('NFD').replace(/[̀-ͯ]/g, '')
    .replace(/ß/g, 'ss');
}

export function shuffle<T>(arr: T[], rng: () => number = Math.random): T[] {
  const out = arr.slice();
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    [out[i], out[j]] = [out[j], out[i]];
  }
  return out;
}

export function seededRandom(seed: number) {
  let s = seed >>> 0;
  return function () {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 0x100000000;
  };
}

export function pickSeeded<T>(arr: T[], seed: number): T | null {
  if (!arr.length) return null;
  const r = seededRandom(seed);
  return arr[Math.floor(r() * arr.length)];
}

export function getDailySeed() {
  const d = new Date();
  return d.getFullYear() * 1000 + (d.getMonth() + 1) * 50 + d.getDate();
}

export function speak(text: string, lang = 'de-DE'): boolean {
  try {
    if (!('speechSynthesis' in window)) return false;
    window.speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(text);
    u.lang = lang;
    u.rate = 0.95;
    u.pitch = 1;
    window.speechSynthesis.speak(u);
    return true;
  } catch {
    return false;
  }
}

export function debounce<T extends (...args: any[]) => any>(fn: T, wait = 250): (...args: Parameters<T>) => void {
  let t: ReturnType<typeof setTimeout>;
  return (...args: Parameters<T>) => {
    clearTimeout(t);
    t = setTimeout(() => fn(...args), wait);
  };
}
