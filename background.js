// --- ページ内で実行される関数群 ここから ---
function showSuccessToast() {
  const toast = document.createElement('div');
  toast.textContent = 'Kodiで再生を開始しました';
  toast.style.cssText = `
    position: fixed;
    bottom: 30px;
    right: 30px;
    background-color: #323232;
    color: white;
    padding: 12px 24px;
    border-radius: 4px;
    font-size: 14px;
    font-family: sans-serif;
    z-index: 2147483647;
    box-shadow: 0 4px 6px rgba(0,0,0,0.3);
    opacity: 0;
    transition: opacity 0.3s ease-in-out;
    pointer-events: none;
  `;
  document.body.appendChild(toast);
  requestAnimationFrame(() => { toast.style.opacity = '1'; });
  setTimeout(() => {
    toast.style.opacity = '0';
    setTimeout(() => toast.remove(), 300);
  }, 3000);
}

function showErrorDialog(errorMessage) {
  alert('Kodiへの送信に失敗しました。\nエラー詳細: ' + errorMessage);
}
// --- ページ内で実行される関数群 ここまで ---

chrome.action.onClicked.addListener((tab) => {
  if (!tab.url || !tab.id) return;

  // 保存されているKodiの設定を読み込む
  chrome.storage.sync.get(['kodiIp', 'kodiPort', 'kodiRequireAuth', 'kodiUsername', 'kodiPassword'], (items) => {
    // IPアドレスかポートが設定されていない場合はオプションページを開く
    if (!items.kodiIp || !items.kodiPort) {
      chrome.runtime.openOptionsPage();
      return;
    }

    const currentUrl = tab.url;
    const encodedUrl = encodeURIComponent(currentUrl);
    const kodiUrl = `http://${items.kodiIp}:${items.kodiPort}/jsonrpc`;

    const payload = {
      "jsonrpc": "2.0",
      "method": "Player.Open",
      "params": {
        "item": {
          "file": `plugin://plugin.video.tver/play/?action=play&video=${encodedUrl}`
        }
      },
      "id": 1
    };

    const fetchHeaders = {
      'Content-Type': 'application/json'
    };

    if (items.kodiRequireAuth) {
      const authString = `${items.kodiUsername || ''}:${items.kodiPassword || ''}`;
      const encodedAuth = btoa(authString);
      fetchHeaders['Authorization'] = `Basic ${encodedAuth}`;
    }

    fetch(kodiUrl, {
      method: 'POST',
      headers: fetchHeaders,
      body: JSON.stringify(payload)
    })
    .then(response => {
      if (!response.ok) {
        throw new Error(`HTTPエラー status: ${response.status}`);
      }
      return response.json();
    })
    .then(data => {
      if (data.error) {
        throw new Error(data.error.message || 'Kodiの内部エラー');
      }
      chrome.scripting.executeScript({
        target: { tabId: tab.id },
        func: showSuccessToast
      }).catch(err => console.log('スクリプト実行エラー(成功時):', err));
    })
    .catch((error) => {
      console.error('Kodiへの送信エラー:', error);
      chrome.scripting.executeScript({
        target: { tabId: tab.id },
        func: showErrorDialog,
        args: [error.message]
      }).catch(err => console.log('スクリプト実行エラー(失敗時):', err));
    });
  });
});