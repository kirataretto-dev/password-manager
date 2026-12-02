'use strict';
const CHARACTERS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_';
const PASSWORD_LENGTH = 20;
const result = document.querySelector('#password-result');
const generateButton = document.querySelector('#generate-button');
const copyButton = document.querySelector('#copy-button');
const status = document.querySelector('#generator-status');
let generatedPassword = '';

generateButton.addEventListener('click', () => {
  if (!window.crypto || typeof window.crypto.getRandomValues !== 'function') {
    generatedPassword = '';
    result.textContent = 'ここに表示されます';
    copyButton.disabled = true;
    status.textContent = 'この環境では安全な乱数を利用できません。別のブラウザで開いてください。';
    return;
  }
  try {
    const randomValues = new Uint8Array(PASSWORD_LENGTH);
    window.crypto.getRandomValues(randomValues);
    generatedPassword = Array.from(randomValues, value => CHARACTERS[value & 63]).join('');
    result.textContent = generatedPassword;
    copyButton.disabled = false;
    status.textContent = '新しいパスワードを生成しました。';
  } catch {
    generatedPassword = '';
    result.textContent = 'ここに表示されます';
    copyButton.disabled = true;
    status.textContent = '生成に失敗しました。ブラウザを確認してください。';
  }
});

copyButton.addEventListener('click', async () => {
  if (!generatedPassword) return;
  try {
    if (!navigator.clipboard || !navigator.clipboard.writeText) throw new Error('clipboard unavailable');
    await navigator.clipboard.writeText(generatedPassword);
    status.textContent = 'コピーしました。クリップボードの内容は他のアプリから読める場合があります。';
  } catch {
    // ブラウザがコピーを許可しない場合は手動でコピーできるようにする。
    const selection = window.getSelection();
    const range = document.createRange();
    range.selectNodeContents(result);
    selection.removeAllRanges();
    selection.addRange(range);
    status.textContent = '自動コピーできませんでした。選択された文字列を手動でコピーしてください。';
  }
});