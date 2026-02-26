const requireAuthCheckbox = document.getElementById('requireAuth');
const usernameInput = document.getElementById('username');
const passwordInput = document.getElementById('password');

// チェックボックスの状態で入力欄の有効/無効を切り替える関数
function toggleAuthFields() {
  const isRequired = requireAuthCheckbox.checked;
  usernameInput.disabled = !isRequired;
  passwordInput.disabled = !isRequired;
}

// チェックボックスがクリックされたときに切り替えを実行
requireAuthCheckbox.addEventListener('change', toggleAuthFields);

// 保存ボタンがクリックされたときの処理
document.getElementById('save').addEventListener('click', () => {
  chrome.storage.sync.set({
    kodiIp: document.getElementById('ip').value,
    kodiPort: document.getElementById('port').value,
    kodiRequireAuth: requireAuthCheckbox.checked,
    kodiUsername: usernameInput.value,
    kodiPassword: passwordInput.value
  }, () => {
    // 保存完了メッセージを表示
    const status = document.getElementById('status');
    status.textContent = '設定を保存しました。';
    setTimeout(() => { status.textContent = ''; }, 2000);
  });
});

// オプションページを開いたときに保存されている設定を読み込む
document.addEventListener('DOMContentLoaded', () => {
  chrome.storage.sync.get(['kodiIp', 'kodiPort', 'kodiRequireAuth', 'kodiUsername', 'kodiPassword'], (items) => {
    document.getElementById('ip').value = items.kodiIp || '';
    document.getElementById('port').value = items.kodiPort || '';
    
    requireAuthCheckbox.checked = items.kodiRequireAuth !== undefined ? items.kodiRequireAuth : true;
    
    document.getElementById('username').value = items.kodiUsername || '';
    document.getElementById('password').value = items.kodiPassword || '';
    
    // 初期表示時にも入力欄の有効/無効を反映させる
    toggleAuthFields();
  });
});