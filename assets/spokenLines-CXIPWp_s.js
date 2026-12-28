import{j as e}from"./index-Xih-cf7S.js";var t=[`Saint Lucia`];function n(e,n){let r=!1;try{r||=localStorage.getItem(`perin_local_line`)===`1`}catch{}return r&&/^(advanced|native)/.test(String(e||``))&&!t.includes(n)}function r(e){let t=String(e||``),n=t.indexOf(`REGIONAL VARIETY:`);if(n===-1)return``;let r=t.slice(n).split(`
`),i=1;for(;i<r.length&&r[i].startsWith(`- `);)i++;return r.slice(0,i).join(`
`).trim()}function i({lang:e,dialect:t,scene:n,notes:r,turns:i,native:a=`English`}){return`A learner of ${t} ${e} just did the scene "${n}". Here is part of it:

${i.map((e,t)=>`${t+1}. THEM: ${e.her}
   LEARNER: ${e.you}`).join(`
`)}

NOTES on how people there talk (the only source you may use):
"""
${r}
"""

Pick the ONE learner line that is correct but sounds most like a textbook, and write how a local might say that same thing in that same moment.

Rules:
- Same meaning, same politeness, about the same length. Change as little as you can.
- Every change must come from the NOTES. In "from", copy the exact words of the NOTES you used, letter for letter.
- Prefer how people build and say the sentence over dropping in a slang word. At most one local word.
- If the learner is talking to a boss, an official, an older person or a stranger, keep it respectful: no slang.
- Never use a word the NOTES say to avoid, and nothing vulgar.
- If every line already sounds natural, or you are not sure people there really say it, answer {"n":0}. That is a good answer.

Return ONLY JSON: {"n":[number of the line, or 0],"local":"[the line as a local might say it]","from":"[exact words copied from the NOTES]","why":"[one short plain line in ${a} saying what is different, no grammar terms]","sure":[true or false]}`}var a=e=>String(e||``).toLowerCase().normalize(`NFD`).replace(/\p{M}/gu,``).replace(/[^\p{L}\p{N}]+/gu,` `).trim();function o(e,t,n){let r;try{r=JSON.parse(String(e||``).match(/\{[\s\S]*\}/)?.[0]||`null`)}catch{return null}let i=Number(r?.n)-1,o=t[i]?.you;if(!o||r.sure!==!0)return null;let s=String(r.local||``).replace(/\s+/g,` `).trim(),c=String(r.why||``).trim();if(!s||!c||c.length>160||/[*_[\]{}()]/.test(s))return null;let l=a(r.from);if(l.length<4||!a(n).includes(l))return null;let u=e=>String(e).toLowerCase().replace(/[^\p{L}\p{N}'’]+/gu,` `).trim();if(u(s)===u(o))return null;let d=a(o).split(` `).length,f=a(s).split(` `).length;return f>d*1.5+3||f<d*.5?null:{at:i,local:s,why:c}}var s=(e,t)=>e.map((e,n)=>n===t.at?{...e,local:t.local,why:t.why}:e);function c(t){if(!t)return``;let n=t.replace(`📝 Grammar:`,``).replace(`📝`,``).trim(),r=e(n)[0]?.correction||``;if(!r){let e=n.indexOf(`→`);e!==-1&&(r=n.slice(0,e).trim())}return(r=r.replace(/\([^)]*\)/g,``).replace(/^[✦*"'“”‘’\s]+|[*"'“”‘’\s]+$/g,``).trim()).length>0&&r.length<=140?r:``}var l=e=>String(e||``).toLowerCase().replace(/[‘’ʼ]/g,`'`).replace(/[¿¡.,!?;:"“”«»()]/g,` `).split(/\s+/).filter(Boolean);function u(e,t=5){let n=[],r=new Set,i=``;for(let a of e||[]){let e=String(a?.content||``);if(a?.role===`user`){i=e.trim();continue}if(a?.role!==`assistant`||!i)continue;let o=e.search(/📝/u);if(o===-1)continue;let s=c(e.slice(o).split(`
`)[0]),u=l(s);if(u.length<2||u.length>14)continue;let d=u.join(` `);if(!(r.has(d)||d===l(i).join(` `))&&(r.add(d),n.push({sentence:s,said:i.slice(0,160)}),i=``,n.length>=t))break}return n}var d=[],f=e=>String(e||``).toLowerCase().replace(/[^\p{L}\p{N} ]/gu,``).replace(/\s+/g,` `).trim();function p(e,t){e&&t&&(d.push({text:f(e),url:t}),d.length>40&&d.shift())}function m(){d.length=0}function h(e){let t=f(e);if(!t)return null;for(let e=d.length-1;e>=0;e--){let n=d[e].text;if(n&&(n.includes(t)||t.includes(n)))return d[e].url}return null}export{u as a,r as c,c as i,o as l,p as n,n as o,h as r,i as s,m as t,s as u};