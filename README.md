# Kodi TVer URL Sender

Chromeの現在のタブのURLを、KodiのTVerプラグインに送信して再生させるChrome拡張機能です。

対象のKodiプラグイン: [kuriho/plugin.video.tver](https://github.com/kuriho/plugin.video.tver)

## 機能
- ワンクリックで現在開いているページのURLをKodiに送信し再生を開始
- 送信成功時には画面右下に通知(トースト)を表示
- KodiのHTTP APIおよびBasic認証に対応

## 前提条件
本機能を利用するには、Kodi側で以下の設定が必要です。
1. **HTTPコントロールの有効化**:
   - Kodiの「設定」 > 「サービス」 > 「コントロール」を開く
   - 「HTTP経由でのリモートコントロールを許可」をオンにする
   - ポート番号、ユーザー名、パスワードを設定・確認する
2. **TVerプラグインの導入**:
   - Kodiに [kuriho/plugin.video.tver](https://github.com/kuriho/plugin.video.tver) がインストールされていること

## インストール方法
1. 本リポジトリをZIPでダウンロードし、展開するか、`git clone` します。
2. Chromeの拡張機能ページ (`chrome://extensions/`) を開きます。
3. 画面右上の「デベロッパー モード」をオンにします。
4. 「パッケージ化されていない拡張機能を読み込む」をクリックし、展開した本拡張機能のフォルダを選択します。

## 設定方法
初めて使用する前に、Kodiの接続情報を設定する必要があります。
1. Chromeのツールバーにある本拡張機能のアイコンを右クリックし、「オプション」を選択します。
   (※未設定の状態でアイコンを左クリックしても、自動でオプション画面が開きます)
2. 以下の情報を入力して「保存」をクリックします。
   - **IPアドレス**: Kodiが動作しているデバイスのIPアドレス(例: `192.168.10.100`)
   - **ポート**: KodiのHTTPコントロールで設定したポート番号(例: `8080`)
   - **認証が必要**: Kodi側でパスワード保護を有効にしている場合はチェックを入れます。
   - **ユーザー名 / パスワード**: 認証情報を設定している場合に入力します。

## 使い方
1. ChromeでTVerの動画ページなどの再生したいURLを開きます。
2. ツールバーにある本拡張機能のアイコン(Kodiで再生)をクリックします。
3. 成功すると画面右下に「Kodiで再生を開始しました」と表示され、Kodi側で対象の動画が再生されます。

## ライセンス
MIT License

Copyright (c) 2026

Permission is hereby granted, free of charge, to any person obtaining a copy of this software and associated documentation files (the “Software”), to deal in the Software without restriction, including without limitation the rights to use, copy, modify, merge, publish, distribute, sublicense, and/or sell copies of the Software, and to permit persons to whom the Software is furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED “AS IS”, WITHOUT WARRANTY OF ANY KIND, EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM, OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE SOFTWARE.