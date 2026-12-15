
import { pickLoaderVariant } from "./loaders";

const WORDS: readonly string[] = [
  "궁리하는 중", "굽는 중", "끓이는 중", "빚는 중", "달이는 중", "우려내는 중",
  "계산하는 중", "생각하는 중", "고민하는 중", "조물조물", "주무르는 중", "반죽하는 중",
  "소환하는 중", "꿈꾸는 중", "그리는 중", "엮는 중", "짓는 중", "만드는 중",
  "빚어내는 중", "뚝딱이는 중", "요리하는 중", "연산하는 중", "숙성하는 중", "발효하는 중",
  "조립하는 중", "매만지는 중", "다듬는 중", "엿보는 중", "뚫어보는 중", "탐구하는 중",
  "헤아리는 중", "두드리는 중", "부화시키는 중", "휘젓는 중", "빙글빙글", "꼬물꼬물",
  "영차영차", "모으는 중", "자아내는 중", "풀어내는 중", "짜내는 중", "만지작거리는 중",
  "뒹굴뒹굴", "흥얼거리는 중", "부리는 중", "마법 거는 중", "뜸 들이는 중", "굴리는 중",
];

const SCRAMBLE_CHARS = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz";
const SCRAMBLE_MS = 480;
const HOLD_MIN_MS = 2400;
const HOLD_JITTER_MS = 1400;

function randomChar(): string {
  return SCRAMBLE_CHARS[Math.floor(Math.random() * SCRAMBLE_CHARS.length)]!;
}

function pickWord(exclude: string | null): string {
  let pick = WORDS[Math.floor(Math.random() * WORDS.length)]!;
  if (exclude && pick === exclude) {
    pick = WORDS[(WORDS.indexOf(pick) + 1) % WORDS.length]!;
  }
  return pick;
}

export interface LoadingHandle {
  destroy(): void;
}

export function mountLoading(parent: HTMLElement): LoadingHandle {
  const wrap = document.createElement("div");
  wrap.className = "la-thinking";
  wrap.setAttribute("role", "status");
  wrap.setAttribute("aria-label", "Working");
  const spinner = document.createElement("span");
  spinner.className = `la-ld ${pickLoaderVariant()}`;
  const word = document.createElement("span");
  word.className = "la-thinking-word";
  const dots = document.createElement("span");
  dots.className = "la-thinking-dots";
  dots.innerHTML = "<span>.</span><span>.</span><span>.</span>";
  for (const child of [spinner, word, dots]) child.setAttribute("aria-hidden", "true");
  wrap.append(spinner, word, dots);
  parent.appendChild(wrap);

  let active = true;
  let current = pickWord(null);
  word.textContent = current;

  let rafHandle: number | null = null;
  let timeoutHandle: ReturnType<typeof setTimeout> | null = null;

  const animateTo = (target: string): Promise<void> => new Promise((resolve) => {
    const start = performance.now();
    const sourceLen = current.length;
    const targetLen = target.length;
    const maxLen = Math.max(sourceLen, targetLen);
    const stepMs = SCRAMBLE_MS / Math.max(1, maxLen);

    const frame = (now: number) => {
      if (!active) { resolve(); return; }
      const elapsed = now - start;
      let out = "";
      for (let i = 0; i < maxLen; i++) {
        const lockAt = i * stepMs;
        if (elapsed >= lockAt + 60) {
          if (i < targetLen) out += target[i]!;
        } else if (elapsed >= lockAt) {
          out += Math.random() < 0.5 && i < targetLen ? target[i]! : randomChar();
        } else {
          if (i < Math.max(sourceLen, targetLen)) out += randomChar();
        }
      }
      word.textContent = out;
      if (elapsed < SCRAMBLE_MS + 80) {
        rafHandle = requestAnimationFrame(frame);
      } else {
        word.textContent = target;
        current = target;
        resolve();
      }
    };
    rafHandle = requestAnimationFrame(frame);
  });

  const cycle = async (): Promise<void> => {
    if (!active) return;
    const next = pickWord(current);
    await animateTo(next);
    if (!active) return;
    timeoutHandle = setTimeout(cycle, HOLD_MIN_MS + Math.random() * HOLD_JITTER_MS);
  };

  if (!matchMedia("(prefers-reduced-motion: reduce)").matches) timeoutHandle = setTimeout(cycle, 1400);

  return {
    destroy() {
      active = false;
      if (rafHandle !== null) cancelAnimationFrame(rafHandle);
      if (timeoutHandle !== null) clearTimeout(timeoutHandle);
      wrap.remove();
    },
  };
}
