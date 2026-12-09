# ピコーン・クエスト4

ブラウザで遊べる、ドット絵の見下ろしハクスラ。[ピコーン・クエスト3](https://github.com/u1908inter/pikon-quest3) の続編。

タイミングよく攻撃して敵を吹っ飛ばし、壁で跳ね返らせてまとめて倒す。メインジョブを選んで技・パッシブ・装備・カードでビルドを組み上げ、深淵の層を突き進む。

## ファイル構成

| 場所 | 中身 |
|---|---|
| `src/shell.html` | HTML と CSS（スクリプトの場所に `/*@@JS@@*/` の目印） |
| `src/js/*.js` | ゲームのスクリプト。`src/js/ORDER.txt` の順に つなげる |
| `build.py` | ビルド。`python3 build.py` で `index.html`（GitHub Pages 用・アクセス解析あり）と `artifact.html`（アクセス解析なし）、`--dev` で `dev.html`（テスト用） |

## アクセス解析とPLiCy

- GitHub Pages 版（index.html と about/）は GoatCounter（u1908inter.goatcounter.com）で計測する。節目（はじめて出撃、各層の突破、エンディング、深淵10層ごと、真・魔王、ジョブ解放・マスター、技の数、赤の装備の入手、エラー）をセーブごとに1回だけ送る。パスは `pq4-〇〇`。github.io 以外は `pq4-x-〇〇`、PLiCy は `pq4-plicy-〇〇`。試作用のボタンを使ったセーブでは送らない。
- PLiCy 用のデータは `python3 build.py` で `dist/pikon-quest4-plicy.zip`（index.html・game.js・bgm/・アイコン）にできる。PLiCy では上のミニ実況の帯のぶん画面を下げる（URL に `?plicy` をつけると手元でも確認できる）。
