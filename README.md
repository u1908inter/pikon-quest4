# ピコーン・クエスト（次回作）

ブラウザで遊べる、ドット絵の見下ろしハクスラ。[ピコーン・クエスト3](https://github.com/u1908inter/pikon-quest3) の次回作。

タイミングよく攻撃して敵を吹っ飛ばし、壁で跳ね返らせてまとめて倒す。メインジョブを選んで技・パッシブ・装備・カードでビルドを組み上げ、深淵の層を突き進む。

## ファイル構成

| 場所 | 中身 |
|---|---|
| `src/shell.html` | HTML と CSS（スクリプトの場所に `/*@@JS@@*/` の目印） |
| `src/js/*.js` | ゲームのスクリプト。`src/js/ORDER.txt` の順に つなげる |
| `build.py` | ビルド。`python3 build.py` で `index.html`（GitHub Pages 用・アクセス解析あり）と `artifact.html`（アクセス解析なし）、`--dev` で `dev.html`（テスト用） |
