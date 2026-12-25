// 새 게임의 자동 시험. AI의 말이 아니라 파일을 직접 확인합니다.  node check.mjs lab/game.html
import { readFileSync } from 'node:fs';

const file = process.argv[2];
const fails = [];
let html = '';
try { html = readFileSync(file, 'utf8'); } catch { console.error('파일이 없습니다:', file); process.exit(1); }

if (html.length < 500) fails.push('내용이 너무 짧습니다');
if (html.length > 200_000) fails.push('파일이 너무 큽니다');
if (!/<!doctype html>/i.test(html)) fails.push('<!DOCTYPE html>이 없습니다');
if (!/<meta[^>]+viewport/i.test(html)) fails.push('휴대폰 화면 설정(viewport)이 없습니다');
if (!/<(button|canvas)\b/i.test(html)) fails.push('누를 것이 없습니다');
if (/(?:https?:)?\/\/[a-z0-9-]+\.[a-z]/i.test(html.replace(/http:\/\/www\.w3\.org\/\S+/g, ''))) fails.push('바깥 주소를 씁니다');
if (/\b(fetch|XMLHttpRequest|WebSocket|sendBeacon|eval)\b/.test(html)) fails.push('쓰지 않기로 한 기능이 있습니다');
for (const [, attrs, code] of html.matchAll(/<script\b([^>]*)>([\s\S]*?)<\/script>/gi)) {
  if (/\bsrc\s*=/i.test(attrs)) fails.push('다른 스크립트 파일을 부릅니다');
  try { new Function(code); } catch (e) { fails.push(`코드 문법 오류: ${e.message}`); }
}
if (fails.length) { console.error('불합격\n- ' + fails.join('\n- ')); process.exit(1); }
console.log('합격');
