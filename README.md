# Practice Lab v2.1

スマホ対応の独自学習教材。Python実践213問、Django実践63問＋総合ケース、JavaScript実践（Vanilla JS 46問・jQuery 48問）、HTML実践47問。合計417問。

共通ホームから4コースを選択。JavaScriptは2方式を選べる。分野別・ランダム・誤答復習・選択式・入力式、Python模試40問。学習記録は既存localStorageを継続利用。

GitHub Pages: main / (root)。Service Workerで対応ブラウザのオフライン利用を支援。

Python公式試験概要: https://pythonic-exam.com/exam/jissen
openpyxl: https://openpyxl.readthedocs.io/en/stable/tutorial.html
jQuery: https://api.jquery.com/

問題は独自作成。試験範囲の完全網羅や合格を保証しない。Python・Djangoはコード読解・穴埋め・模擬動作の教材。HTML・Vanilla JS・jQueryはsandbox付きiframeで実際に表示・コード実行できるライブ実習を提供。実サーバー通信・ファイル送信は行わない。jQueryは3.7.1をCDNから取得するため通信が必要な場合がある。入力式は文字列比較であり、すべての別解を判定するものではない。

教材: python.js / django.js / frontend.js / labs-data.js / live-lab.js。旧圧縮bank-*.txtは読み込みに使用しない。

## ライブ実習
各Webコース20課題、合計60課題。HTML/CSSは自動反映、JavaScriptは実行ボタンで反映。コンソールログ、エラー、フォーム送信の模擬結果を表示。既存問題には関連実習、新規問題には対応する実習を表示する。
