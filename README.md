# Practice Lab

Python実践（127問）とDjango実践（34問＋総合ケース）を共通ホームから選べるスマホ対応学習アプリ。

## GitHub Pages
Settings → Pages → Deploy from a branch → main / (root) → Save。

## 学習機能
- 分野別、全問、ランダム、誤答復習、Python独自模試40問
- 選択式・入力式、コード出力・穴埋め、解説
- 端末内 localStorage に学習履歴保存
- Service Worker による初回読み込み後のオフライン利用（対応ブラウザ）

Python教材は独自作成の問題で、公式過去問ではありません。Django実践は架空の予約管理システムを題材にしています。任意コードやDjangoサーバーは実行しません。総合ケースの出力は模擬です。入力式は文字列比較で、同等の別解をすべて判定するものではありません。

## 教材データ
Python問題は bank-1.txt〜bank-3.txt を連結し、Base64 → zlib/deflate → UTF-8 JSON として読み込みます。Django問題は django.js です。
