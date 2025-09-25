// script.js v14 — unchanged functionality
function caesarCipher(str, shift, mode) {
  let result = "";
  if (isNaN(shift) || shift < 1 || shift > 25) return "";
  if (mode === 'decrypt') shift = (26 - shift) % 26;
  for (let i = 0; i < str.length; i++) {
    const c = str[i];
    if (/[a-z]/i.test(c)) {
      const code = c.charCodeAt(0);
      const base = (code >= 65 && code <= 90) ? 65 : 97;
      result += String.fromCharCode(((code - base + shift) % 26) + base);
    } else result += c;
  }
  return result;
}
const $ = id => document.getElementById(id);

document.getElementById('encrypt-btn').addEventListener('click', () => {
  const t = $('plain-text').value.trim();
  const s = parseInt($('shift-key-encrypt').value, 10) || 0;
  $('encrypted-text').value = caesarCipher(t, s, 'encrypt');
});
document.getElementById('decrypt-btn').addEventListener('click', () => {
  const t = $('cipher-text').value.trim();
  const s = parseInt($('shift-key-decrypt').value, 10) || 0;
  $('decrypted-text').value = caesarCipher(t, s, 'decrypt');
});

/* Nav active state */
document.querySelectorAll('.nav-item').forEach(a=>{
  a.addEventListener('click', e=>{
    document.querySelectorAll('.nav-item').forEach(n=>n.classList.remove('active'));
    e.currentTarget.classList.add('active');
  });
});
