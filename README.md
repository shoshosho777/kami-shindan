# 神様診断（kami-shindan）

質問に答えると、あなたにぴったりの神様がわかるブラウザ診断ゲームです。

## 遊び方（手元で確認する）

`index.html` をダブルクリックしてブラウザで開くだけで動きます。インストールやビルドは不要です。

## ファイルの役割

| ファイル | 内容 |
| --- | --- |
| `index.html` | 画面の骨組み（トップ・質問・診断中・結果） |
| `css/style.css` | 見た目（色・レイアウト） |
| `js/editions/japan.js` | **日本の神様編**の神様リストと質問。内容を変えたいときはここを編集 |
| `js/editions/index.js` | トップに並ぶ「編」の一覧（世界の神様編は準備中） |
| `js/diagnose.js` | 答えから神様を決める計算 |
| `js/stats.js` | 「同じ神様だった人数」の集計（いまは端末内だけの仮実装） |
| `js/app.js` | 画面の切り替えと表示 |

## 新しい編（世界の神様編など）を追加するには

1. `js/editions/japan.js` をコピーして `js/editions/world.js` を作り、神様と質問を書き換える
2. `index.html` の下のほうに `<script src="js/editions/world.js"></script>` を追加する
3. `js/editions/index.js` の世界の神様編から `comingSoon: true` を消す

## 今後の予定

- 人数集計をサーバー（Firebase など）につなぐ：`js/stats.js` の `adapter` を差し替える
- 神様のイラスト：いまは絵文字の仮イラスト。画像ができたら各神様に `image: "images/amaterasu.png"` のように追加すると表示が切り替わる
- 広告：結果画面の `<div class="ad-slot">` の場所に入れる想定
