// DECIDED 2026-12-25 (docs/scale-tokens-brief.md): framer-motion은 CSS 변수를 못 읽어 app/globals.css의 --duration-*, --ease-standard와 같은 값을 초로 적습니다. 둘을 같이 고칩니다.
export const MOTION_FAST = { duration: 0.175, ease: [0.24, 1, 0.4, 1] as [number, number, number, number] };
export const MOTION_MEDIUM = { duration: 0.41, ease: [0.24, 1, 0.4, 1] as [number, number, number, number] };
