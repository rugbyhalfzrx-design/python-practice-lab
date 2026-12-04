window.VANILLA_CHAPTERS={"1":["DOM・入力値",1],"2":["イベント・動的要素",1],"3":["配列・検索条件",1],"4":["通信・非同期",1]};
window.VANILLA_QUESTIONS=[
 {
  "id": "v1",
  "chapter": 1,
  "title": "IDで要素取得",
  "code": "const el = document._____('staff');",
  "answer": "getElementById",
  "choices": [
   "getElementById",
   "getElementsByClassName",
   "querySelectorAll",
   "find"
  ],
  "explain": "ID文字列に#は付けない。",
  "prompt": "id=staffの要素を取得する。",
  "kind": "fill",
  "alts": []
 },
 {
  "id": "v2",
  "chapter": 1,
  "title": "CSSセレクタ",
  "code": "const el = document._____('#staff');",
  "answer": "querySelector",
  "choices": [
   "querySelector",
   "getElementById",
   "querySelectorAll",
   "closest"
  ],
  "explain": "querySelectorは最初に一致した要素を返す。",
  "prompt": "最初の一致要素を取得。",
  "kind": "fill",
  "alts": []
 },
 {
  "id": "v3",
  "chapter": 1,
  "title": "複数要素を反復",
  "code": "document.querySelectorAll('.row')._____(el => el.hidden = true);",
  "answer": "forEach",
  "choices": [
   "forEach",
   "each",
   "map",
   "filter"
  ],
  "explain": "NodeListのforEachで各要素を操作。",
  "prompt": "対象行を全て隠す。",
  "kind": "fill",
  "alts": []
 },
 {
  "id": "v4",
  "chapter": 1,
  "title": "入力値と表示テキスト",
  "code": "const value = document.querySelector('#name')._____;",
  "answer": "value",
  "choices": [
   "value",
   "textContent",
   "innerHTML",
   "innerText"
  ],
  "explain": "inputの現在値はvalue。",
  "prompt": "入力欄の値を取得。",
  "kind": "fill",
  "alts": []
 },
 {
  "id": "v5",
  "chapter": 1,
  "title": "安全なテキスト表示",
  "code": "message._____ = response.error;",
  "answer": "textContent",
  "choices": [
   "textContent",
   "innerHTML",
   "outerHTML",
   "value"
  ],
  "explain": "textContentはHTMLとして解釈しないので、エラー文の表示に適する。",
  "prompt": "サーバーのエラーを文字列として表示する。",
  "kind": "fill",
  "alts": []
 },
 {
  "id": "v6",
  "chapter": 1,
  "title": "選択肢のラベル",
  "code": "const select = document.querySelector('#staff');\nconst name = select.selectedOptions[0]?._____;",
  "answer": "textContent",
  "choices": [
   "textContent",
   "value",
   "id",
   "checked"
  ],
  "explain": "選択肢の表示ラベルはtextContent。valueは送信値。",
  "prompt": "選択中の担当者名を得る。",
  "kind": "fill",
  "alts": []
 },
 {
  "id": "v7",
  "chapter": 1,
  "title": "チェック状態",
  "code": "if (checkbox._____) { submit(); }",
  "answer": "checked",
  "choices": [
   "checked",
   "selected",
   "value",
   "disabled"
  ],
  "explain": "checkboxの現在状態はchecked。",
  "prompt": "チェック済みなら処理する。",
  "kind": "fill",
  "alts": []
 },
 {
  "id": "v8",
  "chapter": 1,
  "title": "クラスの切替",
  "code": "el.classList._____('is-invalid', hasError);",
  "answer": "toggle",
  "choices": [
   "toggle",
   "remove",
   "contains",
   "replace"
  ],
  "explain": "第2引数trueなら追加、falseなら削除。",
  "prompt": "エラーの有無に応じてクラスを切り替える。",
  "kind": "fill",
  "alts": []
 },
 {
  "id": "v9",
  "chapter": 1,
  "title": "data属性",
  "code": "<button data-booking-id=\"12\">編集</button>\n// JS: button.dataset._____",
  "answer": "bookingId",
  "choices": [
   "bookingId",
   "booking-id",
   "dataBookingId",
   "booking_id"
  ],
  "explain": "data-booking-idはdataset.bookingIdで参照。",
  "prompt": "予約IDを得るプロパティは？",
  "kind": "fill",
  "alts": []
 },
 {
  "id": "v10",
  "chapter": 1,
  "title": "入力欄の無効化",
  "code": "input._____ = true;",
  "answer": "disabled",
  "choices": [
   "disabled",
   "disable",
   "readonly",
   "hidden"
  ],
  "explain": "disabledは操作を無効化し、通常フォーム送信から除外される。",
  "prompt": "入力欄を無効にする。",
  "kind": "fill",
  "alts": []
 },
 {
  "id": "v11",
  "chapter": 2,
  "title": "クリックイベント",
  "code": "button._____('click', save);",
  "answer": "addEventListener",
  "choices": [
   "addEventListener",
   "on",
   "trigger",
   "dispatchEvent"
  ],
  "explain": "関数参照を渡す。save()ではその場で実行される。",
  "prompt": "クリック時にsaveを呼ぶ。",
  "kind": "fill",
  "alts": []
 },
 {
  "id": "v12",
  "chapter": 2,
  "title": "フォームの既定動作",
  "code": "form.addEventListener('submit', e => {\n    e._____();\n    send();\n});",
  "answer": "preventDefault",
  "choices": [
   "preventDefault",
   "stopPropagation",
   "stopImmediatePropagation",
   "remove"
  ],
  "explain": "既定のフォーム送信を止め、Ajaxで送信する。",
  "prompt": "ページ遷移を防ぐ。",
  "kind": "fill",
  "alts": []
 },
 {
  "id": "v13",
  "chapter": 2,
  "title": "動的追加行のイベント委譲",
  "code": "table.addEventListener('click', e => {\n    const b = e.target._____('.edit');\n    if (b && table.contains(b)) edit(b);\n});",
  "answer": "closest",
  "choices": [
   "closest",
   "querySelectorAll",
   "matchesAll",
   "parent"
  ],
  "explain": "closestは自身を含め祖先を探索する。",
  "prompt": "ボタン内部のアイコンを押しても編集ボタンを取得。",
  "kind": "fill",
  "alts": []
 },
 {
  "id": "v14",
  "chapter": 2,
  "title": "changeの通知",
  "code": "select.value = '';\nselect.dispatchEvent(new Event('change', {bubbles: true}));",
  "answer": "changeイベントが明示的に発生する",
  "choices": [
   "changeイベントが明示的に発生する",
   "value代入だけで発生する",
   "clickになる",
   "イベントは発生しない"
  ],
  "explain": "値の変更だけでは通常changeは発生しない。",
  "prompt": "コードで何が起きる？",
  "kind": "knowledge",
  "alts": []
 },
 {
  "id": "v15",
  "chapter": 2,
  "title": "ページの初期化",
  "code": "document.addEventListener('_____', init);",
  "answer": "DOMContentLoaded",
  "choices": [
   "DOMContentLoaded",
   "change",
   "submit",
   "beforeunload"
  ],
  "explain": "DOM解析完了後に初期化する。遅延実行されるスクリプトではreadyStateも考慮する。",
  "prompt": "DOMの準備ができたら初期化。",
  "kind": "fill",
  "alts": []
 },
 {
  "id": "v16",
  "chapter": 3,
  "title": "配列のmap",
  "code": "console.log([1,2,3].map(x => x*2));",
  "answer": "[2, 4, 6]",
  "choices": [
   "[2, 4, 6]",
   "[1, 2, 3]",
   "6",
   "[2, 3, 4]"
  ],
  "explain": "mapは変換した新しい配列を作る。",
  "prompt": "実行結果は？",
  "kind": "knowledge",
  "alts": []
 },
 {
  "id": "v17",
  "chapter": 3,
  "title": "配列のfilter",
  "code": "console.log([1,2,3].filter(x => x > 1));",
  "answer": "[2, 3]",
  "choices": [
   "[2, 3]",
   "[true, true]",
   "[1]",
   "3"
  ],
  "explain": "filterは条件を満たす要素を残す。",
  "prompt": "実行結果は？",
  "kind": "knowledge",
  "alts": []
 },
 {
  "id": "v18",
  "chapter": 3,
  "title": "厳密等価",
  "code": "console.log('1' === 1);",
  "answer": "false",
  "choices": [
   "false",
   "true",
   "undefined",
   "TypeError"
  ],
  "explain": "===は型変換をしない。",
  "prompt": "実行結果は？",
  "kind": "knowledge",
  "alts": []
 },
 {
  "id": "v19",
  "chapter": 3,
  "title": "Null合体演算子",
  "code": "console.log(0 ?? 10, 0 || 10);",
  "answer": "0 10",
  "choices": [
   "0 10",
   "10 10",
   "0 0",
   "10 0"
  ],
  "explain": "??はnullとundefinedだけ、||は偽値全般で右辺を返す。",
  "prompt": "実行結果は？",
  "kind": "knowledge",
  "alts": []
 },
 {
  "id": "v20",
  "chapter": 3,
  "title": "検索条件の組み立て",
  "code": "const p = new URLSearchParams();\nif (start) p.set('start', start);\nif (end) p.set('end', end);\nfetch('/search/?' + p._____());",
  "answer": "toString",
  "choices": [
   "toString",
   "toJSON",
   "join",
   "serialize"
  ],
  "explain": "URLSearchParamsはクエリを適切にエンコードする。",
  "prompt": "任意の開始月・終了月を送る。",
  "kind": "fill",
  "alts": []
 },
 {
  "id": "v21",
  "chapter": 3,
  "title": "空欄と0",
  "code": "const count = Number('');\nconsole.log(count);",
  "answer": "0",
  "choices": [
   "0",
   "NaN",
   "null",
   "undefined"
  ],
  "explain": "空文字のNumber変換は0。空欄を別途検証してから数値化する。",
  "prompt": "実行結果は？",
  "kind": "knowledge",
  "alts": []
 },
 {
  "id": "v22",
  "chapter": 4,
  "title": "fetchとHTTPエラー",
  "code": "const r = await fetch('/api/');\nif (!r._____) throw new Error('HTTP error');",
  "answer": "ok",
  "choices": [
   "ok",
   "success",
   "done",
   "valid"
  ],
  "explain": "fetchはHTTP 400/500だけではrejectしない。okは200番台を示す。",
  "prompt": "HTTPエラーを検出する。",
  "kind": "fill",
  "alts": []
 },
 {
  "id": "v23",
  "chapter": 4,
  "title": "JSON応答",
  "code": "const r = await fetch('/api/');\nconst data = await r._____();",
  "answer": "json",
  "choices": [
   "json",
   "JSON",
   "parse",
   "textContent"
  ],
  "explain": "Response.json()は本文をJSONとして解析する非同期処理。",
  "prompt": "JSONを読み込む。",
  "kind": "fill",
  "alts": []
 },
 {
  "id": "v24",
  "chapter": 4,
  "title": "ファイルアップロード",
  "code": "const body = new FormData(form);\nawait fetch('/upload/', {method: 'POST', body});",
  "answer": "Content-Typeをブラウザに任せる",
  "choices": [
   "Content-Typeをブラウザに任せる",
   "Content-Typeをapplication/jsonに固定",
   "bodyをJSON.stringify",
   "GETに変更"
  ],
  "explain": "multipartのboundaryをブラウザが設定する。DjangoではCSRFトークンも必要。",
  "prompt": "FormData送信時のContent-Typeはどうする？",
  "kind": "knowledge",
  "alts": []
 },
 {
  "id": "v25",
  "chapter": 4,
  "title": "finallyでボタン復帰",
  "code": "button.disabled = true;\ntry { await send(); }\n_____ { button.disabled = false; }",
  "answer": "finally",
  "choices": [
   "finally",
   "else",
   "then",
   "except"
  ],
  "explain": "成功・失敗いずれもfinallyでボタンを戻す。",
  "prompt": "二重送信防止ボタンを復帰。",
  "kind": "fill",
  "alts": []
 },
 {
  "id": "v26",
  "chapter": 4,
  "title": "リクエストの競合",
  "code": "前の検索が遅く、最新の検索結果を上書きしてしまう。",
  "answer": "AbortControllerやリクエスト番号で古い応答を無視",
  "choices": [
   "AbortControllerやリクエスト番号で古い応答を無視",
   "同期通信にする",
   "全ての応答を順番に表示",
   "キャッシュを無効にするだけ"
  ],
  "explain": "古い応答が後から届く競合を防ぐ。",
  "prompt": "適切な対策は？",
  "kind": "knowledge",
  "alts": []
 }
];
window.JQUERY_CHAPTERS={"1":["セレクタ・フォーム",1],"2":["イベント・Select2",1],"3":["Ajax・検索画面",1],"4":["動的画面・デバッグ",1]};
window.JQUERY_QUESTIONS=[
 {
  "id": "j1",
  "chapter": 1,
  "title": "IDセレクタ",
  "code": "const $staff = _____;",
  "answer": "$('#staff')",
  "choices": [
   "$('#staff')",
   "$('staff')",
   "$('.staff')",
   "$(staff)"
  ],
  "explain": "#はIDセレクタ。",
  "prompt": "id=staffを選択。",
  "kind": "fill",
  "alts": []
 },
 {
  "id": "j2",
  "chapter": 1,
  "title": "複数条件",
  "code": "$('input.required').each(function() { /* ... */ });",
  "answer": "requiredクラスのinput",
  "choices": [
   "requiredクラスのinput",
   "全inputと全required要素",
   "id=requiredのinput",
   "required属性がある全要素"
  ],
  "explain": "タグとクラスを連続させるとAND条件。",
  "prompt": "選択される要素は？",
  "kind": "knowledge",
  "alts": []
 },
 {
  "id": "j3",
  "chapter": 1,
  "title": "現在の入力値",
  "code": "const v = $('#name')._____();",
  "answer": "val",
  "choices": [
   "val",
   "text",
   "html",
   "prop"
  ],
  "explain": "valはフォーム要素の現在値を取得。",
  "prompt": "名前欄の値を取得。",
  "kind": "fill",
  "alts": []
 },
 {
  "id": "j4",
  "chapter": 1,
  "title": "選択ラベル",
  "code": "const label = $('#staff').find('option:selected')._____();",
  "answer": "text",
  "choices": [
   "text",
   "val",
   "prop",
   "attr"
  ],
  "explain": "textは表示ラベル、valはoptionの値。",
  "prompt": "選択された担当者名を取得。",
  "kind": "fill",
  "alts": []
 },
 {
  "id": "j5",
  "chapter": 1,
  "title": "チェック状態",
  "code": "$('#agree')._____( 'checked', true );",
  "answer": "prop",
  "choices": [
   "prop",
   "attr",
   "val",
   "css"
  ],
  "explain": "現在のDOMプロパティはpropで操作。",
  "prompt": "チェックを入れる。",
  "kind": "fill",
  "alts": []
 },
 {
  "id": "j6",
  "chapter": 1,
  "title": "値のクリア",
  "code": "$('#name')._____('');",
  "answer": "val",
  "choices": [
   "val",
   "text",
   "html",
   "empty"
  ],
  "explain": "inputの値を空文字にする。emptyは子要素を消す。",
  "prompt": "入力をクリア。",
  "kind": "fill",
  "alts": []
 },
 {
  "id": "j7",
  "chapter": 1,
  "title": "入力無効化",
  "code": "$('#staff').prop('disabled', _____);",
  "answer": "true",
  "choices": [
   "true",
   "'false'",
   "0",
   "null"
  ],
  "explain": "boolean trueで無効化する。",
  "prompt": "コンボを操作不可にする。",
  "kind": "fill",
  "alts": []
 },
 {
  "id": "j8",
  "chapter": 1,
  "title": "安全なエラー表示",
  "code": "$('#error')._____(message);",
  "answer": "text",
  "choices": [
   "text",
   "html",
   "append",
   "val"
  ],
  "explain": "textは文字列をHTMLとして解釈しない。",
  "prompt": "サーバー由来のエラーを安全に表示。",
  "kind": "fill",
  "alts": []
 },
 {
  "id": "j9",
  "chapter": 1,
  "title": "eachのthis",
  "code": "$('.row').each(function(index, element) {\n    $(_____).addClass('checked');\n});",
  "answer": "this",
  "choices": [
   "this",
   "index",
   "document",
   "window"
  ],
  "explain": "通常関数のthisは対象DOM要素。アロー関数ではthisが異なる。",
  "prompt": "現在の行をjQueryオブジェクトにする。",
  "kind": "fill",
  "alts": []
 },
 {
  "id": "j10",
  "chapter": 1,
  "title": "opacityの三項演算子",
  "code": "$('#label').css('opacity', !value || value === 'unselected' ? '0.7' : '1');",
  "answer": "未選択なら0.7、それ以外は1",
  "choices": [
   "未選択なら0.7、それ以外は1",
   "未選択なら1",
   "常に0.7",
   "構文エラー"
  ],
  "explain": "条件式を第2引数に渡す。cssの引数はプロパティ名と値。",
  "prompt": "処理の意味は？",
  "kind": "knowledge",
  "alts": []
 },
 {
  "id": "j11",
  "chapter": 2,
  "title": "changeイベント登録",
  "code": "$('#staff')._____('change', function() { reload(); });",
  "answer": "on",
  "choices": [
   "on",
   "trigger",
   "off",
   "val"
  ],
  "explain": "onでイベントハンドラを登録する。",
  "prompt": "コンボ変更時に再検索。",
  "kind": "fill",
  "alts": []
 },
 {
  "id": "j12",
  "chapter": 2,
  "title": "Select2のクリア",
  "code": "$('#staff').val(null)._____('change');",
  "answer": "trigger",
  "choices": [
   "trigger",
   "on",
   "off",
   "prop"
  ],
  "explain": "valだけではchangeを起こさない。triggerでSelect2等へ変更を通知する。",
  "prompt": "Select2の表示を更新する。",
  "kind": "fill",
  "alts": []
 },
 {
  "id": "j13",
  "chapter": 2,
  "title": "Select2だけに通知",
  "code": "$('#staff').val(null).trigger('change.select2');",
  "answer": "Select2用のchangeハンドラに限定して通知",
  "choices": [
   "Select2用のchangeハンドラに限定して通知",
   "全てのchangeハンドラを実行",
   "Select2を破棄",
   "値をnullにできない"
  ],
  "explain": "名前空間付きイベントで対象を限定する。連動処理が必要なら通常のchangeを使用。",
  "prompt": "処理の意味は？",
  "kind": "knowledge",
  "alts": []
 },
 {
  "id": "j14",
  "chapter": 2,
  "title": "イベントの委譲",
  "code": "$('#table').on('click', '.edit', function() { edit(this); });",
  "answer": "後から追加された.editにも対応",
  "choices": [
   "後から追加された.editにも対応",
   "最初の.editのみ",
   "クリックが発生しない",
   "tableを削除"
  ],
  "explain": "親に登録したイベントが子から伝播して処理される。",
  "prompt": "利点は？",
  "kind": "knowledge",
  "alts": []
 },
 {
  "id": "j15",
  "chapter": 2,
  "title": "イベントの多重登録",
  "code": "$('#save').off('click.booking').on('click.booking', save);",
  "answer": "同じ名前空間の古いハンドラを解除して登録",
  "choices": [
   "同じ名前空間の古いハンドラを解除して登録",
   "全イベントを消去",
   "saveを即実行",
   "ボタンを無効にする"
  ],
  "explain": "名前空間で自分のハンドラだけ解除できる。",
  "prompt": "モーダル再初期化時の目的は？",
  "kind": "knowledge",
  "alts": []
 },
 {
  "id": "j16",
  "chapter": 2,
  "title": "Select2の破棄",
  "code": "if ($('#staff').hasClass('select2-hidden-accessible')) {\n    $('#staff').select2('_____');\n}",
  "answer": "destroy",
  "choices": [
   "destroy",
   "remove",
   "clear",
   "reset"
  ],
  "explain": "初期化済みSelect2を破棄する。自分で登録したイベントは別途解除する。",
  "prompt": "再初期化前に既存のSelect2を破棄。",
  "kind": "fill",
  "alts": []
 },
 {
  "id": "j17",
  "chapter": 3,
  "title": "AjaxのHTTPメソッド",
  "code": "$.ajax({url:'/upload/', _____:'POST', data: formData});",
  "answer": "method",
  "choices": [
   "method",
   "typeOf",
   "action",
   "http"
  ],
  "explain": "methodでHTTPメソッド指定。typeも互換エイリアス。",
  "prompt": "POSTで送る。",
  "kind": "fill",
  "alts": []
 },
 {
  "id": "j18",
  "chapter": 3,
  "title": "FormDataの送信",
  "code": "$.ajax({url:'/upload/', method:'POST', data: fd,\n    processData:false, contentType:_____});",
  "answer": "false",
  "choices": [
   "false",
   "'application/json'",
   "true",
   "'text/plain'"
  ],
  "explain": "processData:falseでクエリ変換を防ぎ、contentType:falseでブラウザに任せる。",
  "prompt": "Excelファイルを送信。",
  "kind": "fill",
  "alts": []
 },
 {
  "id": "j19",
  "chapter": 3,
  "title": "CSRFヘッダー",
  "code": "headers: {'_____': csrfToken}",
  "answer": "X-CSRFToken",
  "choices": [
   "X-CSRFToken",
   "X-Token",
   "Content-CSRF",
   "Cookie-CSRF"
  ],
  "explain": "Djangoの標準CSRFヘッダー。トークンを適切に取得する。",
  "prompt": "DjangoへのAjax POST。",
  "kind": "fill",
  "alts": []
 },
 {
  "id": "j20",
  "chapter": 3,
  "title": "Ajax成功処理",
  "code": "$.ajax({url:'/search/'})._____(data => render(data));",
  "answer": "done",
  "choices": [
   "done",
   "fail",
   "always",
   "abort"
  ],
  "explain": "doneは成功時のコールバック。",
  "prompt": "検索成功時に描画する。",
  "kind": "fill",
  "alts": []
 },
 {
  "id": "j21",
  "chapter": 3,
  "title": "Ajax失敗処理",
  "code": "$.ajax({url:'/search/'})._____(xhr => showError(xhr.status));",
  "answer": "fail",
  "choices": [
   "fail",
   "done",
   "thenSuccess",
   "successOnly"
  ],
  "explain": "failは失敗時のコールバック。",
  "prompt": "HTTPエラー時に表示する。",
  "kind": "fill",
  "alts": []
 },
 {
  "id": "j22",
  "chapter": 3,
  "title": "送信ボタンを戻す",
  "code": "$('#save').prop('disabled', true);\n$.ajax(opts)._____(() => $('#save').prop('disabled', false));",
  "answer": "always",
  "choices": [
   "always",
   "done",
   "fail",
   "abort"
  ],
  "explain": "alwaysは成功失敗いずれでも実行される。",
  "prompt": "リクエスト完了後に復帰。",
  "kind": "fill",
  "alts": []
 },
 {
  "id": "j23",
  "chapter": 3,
  "title": "期間検索パラメータ",
  "code": "const p = {};\nif (start) p.start = start;\nif (end) p.end = end;\n$.ajax({url:'/search/', data:p});",
  "answer": "指定された条件だけ送信",
  "choices": [
   "指定された条件だけ送信",
   "常に空欄を送信",
   "開始日と終了日を連結",
   "POSTになる"
  ],
  "explain": "任意条件を個別に設定すれば片方だけの検索にも対応。",
  "prompt": "どんな検索になる？",
  "kind": "knowledge",
  "alts": []
 },
 {
  "id": "j24",
  "chapter": 4,
  "title": "存在確認",
  "code": "if ($('#staff')._____ > 0) { init(); }",
  "answer": "length",
  "choices": [
   "length",
   "size()",
   "count",
   "exists()"
  ],
  "explain": "jQuery集合のlengthは一致要素数。",
  "prompt": "対象が存在するときだけ初期化。",
  "kind": "fill",
  "alts": []
 },
 {
  "id": "j25",
  "chapter": 4,
  "title": "親要素の探索",
  "code": "$(this)._____('tr').remove();",
  "answer": "closest",
  "choices": [
   "closest",
   "find",
   "children",
   "next"
  ],
  "explain": "closestは自身・祖先から最も近い一致要素を探す。",
  "prompt": "削除ボタンが属する行を削除。",
  "kind": "fill",
  "alts": []
 },
 {
  "id": "j26",
  "chapter": 4,
  "title": "子要素の探索",
  "code": "$('#table')._____('input.required');",
  "answer": "find",
  "choices": [
   "find",
   "closest",
   "parent",
   "siblings"
  ],
  "explain": "findは子孫要素を探す。",
  "prompt": "テーブル内の必須入力欄を取得。",
  "kind": "fill",
  "alts": []
 },
 {
  "id": "j27",
  "chapter": 4,
  "title": "属性とプロパティ",
  "code": "$('#agree').prop('checked');",
  "answer": "現在のチェック状態",
  "choices": [
   "現在のチェック状態",
   "初期HTML属性のみ",
   "入力文字列",
   "要素数"
  ],
  "explain": "propは現在のチェック状態。attrはHTML属性を扱う。",
  "prompt": "取得する値は？",
  "kind": "knowledge",
  "alts": []
 },
 {
  "id": "j28",
  "chapter": 4,
  "title": "Ajax後のDOM更新",
  "code": "親にイベント委譲せず、Ajaxで差し替えたボタンにイベントがない。",
  "answer": "親要素にイベント委譲する",
  "choices": [
   "親要素にイベント委譲する",
   "同じIDを増やす",
   "onclickを毎回重複登録",
   "キャッシュを削除"
  ],
  "explain": "DOMを置換すると元要素のハンドラは残らない。",
  "prompt": "対策は？",
  "kind": "knowledge",
  "alts": []
 }
];
window.HTML_CHAPTERS={"1":["フォーム・入力制御",1],"2":["表・モーダル・アクセシビリティ",1],"3":["送信・セキュリティ",1]};
window.HTML_QUESTIONS=[
 {
  "id": "h1",
  "chapter": 1,
  "title": "フォームのname",
  "code": "<input id=\"booking\" name=\"code\" value=\"A1\">",
  "answer": "code=A1",
  "choices": [
   "code=A1",
   "booking=A1",
   "id=A1",
   "A1=code"
  ],
  "explain": "送信名はname。idはDOM参照やlabel等に使う。",
  "prompt": "フォームに含まれる送信データは？",
  "kind": "knowledge",
  "alts": []
 },
 {
  "id": "h2",
  "chapter": 1,
  "title": "必須項目",
  "code": "<input name=\"code\" _____>",
  "answer": "required",
  "choices": [
   "required",
   "mandatory",
   "validate",
   "required=true()"
  ],
  "explain": "requiredは真偽属性。空欄の送信をブラウザが制限する。",
  "prompt": "必須入力にする属性は？",
  "kind": "fill",
  "alts": []
 },
 {
  "id": "h3",
  "chapter": 1,
  "title": "数字のみの入力支援",
  "code": "<input type=\"text\" inputmode=\"_____\" pattern=\"[0-9]+\">",
  "answer": "numeric",
  "choices": [
   "numeric",
   "number",
   "decimal-only",
   "integer"
  ],
  "explain": "inputmodeはキーボードのヒント。patternとサーバー検証が必要。",
  "prompt": "整数の入力を促す。",
  "kind": "fill",
  "alts": []
 },
 {
  "id": "h4",
  "chapter": 1,
  "title": "桁数を制限",
  "code": "<input type=\"text\" name=\"code\" _____=\"8\">",
  "answer": "maxlength",
  "choices": [
   "maxlength",
   "max",
   "minlength",
   "size"
  ],
  "explain": "maxlengthはテキストの最大文字数。",
  "prompt": "8文字までに制限。",
  "kind": "fill",
  "alts": []
 },
 {
  "id": "h5",
  "chapter": 1,
  "title": "整数の範囲",
  "code": "<input type=\"number\" min=\"0\" max=\"100\" _____=\"1\">",
  "answer": "step",
  "choices": [
   "step",
   "maxlength",
   "size",
   "pattern"
  ],
  "explain": "step=1は整数単位（min=0を基準）。",
  "prompt": "0〜100の整数を指定。",
  "kind": "fill",
  "alts": []
 },
 {
  "id": "h6",
  "chapter": 1,
  "title": "月の入力欄",
  "code": "<input type=\"_____\" name=\"month\">",
  "answer": "month",
  "choices": [
   "month",
   "date-month",
   "yearmonth",
   "calendar"
  ],
  "explain": "対応ブラウザでは年月を選択でき、送信形式はYYYY-MM。",
  "prompt": "年月のみを入力。",
  "kind": "fill",
  "alts": []
 },
 {
  "id": "h7",
  "chapter": 1,
  "title": "disabledと送信",
  "code": "<input name=\"code\" value=\"A\" disabled>",
  "answer": "送信されない",
  "choices": [
   "送信されない",
   "code=Aが送信される",
   "code=nullが送信される",
   "code=falseが送信される"
  ],
  "explain": "disabledのコントロールは通常フォーム送信に含まれない。",
  "prompt": "フォーム送信時の挙動は？",
  "kind": "knowledge",
  "alts": []
 },
 {
  "id": "h8",
  "chapter": 1,
  "title": "readonlyと送信",
  "code": "<input name=\"code\" value=\"A\" readonly>",
  "answer": "code=Aが送信される",
  "choices": [
   "code=Aが送信される",
   "送信されない",
   "空文字が送信される",
   "エラーになる"
  ],
  "explain": "readonlyは編集を制限するが、通常送信される。",
  "prompt": "フォーム送信時の挙動は？",
  "kind": "knowledge",
  "alts": []
 },
 {
  "id": "h9",
  "chapter": 1,
  "title": "選択肢の値",
  "code": "<select name=\"staff\"><option value=\"12\">田中</option></select>",
  "answer": "staff=12",
  "choices": [
   "staff=12",
   "staff=田中",
   "staff=option",
   "12=田中"
  ],
  "explain": "optionのvalueが送信される。表示文言とは別。",
  "prompt": "選択中の送信値は？",
  "kind": "knowledge",
  "alts": []
 },
 {
  "id": "h10",
  "chapter": 1,
  "title": "未選択のコンボ",
  "code": "<select name=\"staff\" required>\n<option value=\"\">選択してください</option>\n<option value=\"1\">担当者A</option>\n</select>",
  "answer": "空の選択肢では必須チェックが通らない",
  "choices": [
   "空の選択肢では必須チェックが通らない",
   "空欄でも常に通る",
   "担当者Aが送信される",
   "selectが非表示になる"
  ],
  "explain": "通常の単一選択selectで空の先頭optionを必須のプレースホルダーとして利用できる。",
  "prompt": "未選択時の挙動は？",
  "kind": "knowledge",
  "alts": []
 },
 {
  "id": "h11",
  "chapter": 1,
  "title": "複数選択",
  "code": "<select name=\"staff\" _____>",
  "answer": "multiple",
  "choices": [
   "multiple",
   "multi",
   "checked",
   "array"
  ],
  "explain": "multipleで複数選択が可能。Djangoではrequest.POST.getlist('staff')で受ける。",
  "prompt": "複数担当者を選択できるようにする。",
  "kind": "fill",
  "alts": []
 },
 {
  "id": "h12",
  "chapter": 1,
  "title": "ファイル形式のヒント",
  "code": "<input type=\"file\" name=\"excel\" _____=\".xlsx\">",
  "answer": "accept",
  "choices": [
   "accept",
   "pattern",
   "format",
   "extension"
  ],
  "explain": "acceptはファイル選択のヒント。サーバーでも検証する。",
  "prompt": "xlsxを選択候補にする。",
  "kind": "fill",
  "alts": []
 },
 {
  "id": "h13",
  "chapter": 1,
  "title": "ラジオボタン",
  "code": "<input type=\"radio\" name=\"status\" value=\"1\">\n<input type=\"radio\" name=\"status\" value=\"2\">",
  "answer": "同じnameのグループで1つ選択",
  "choices": [
   "同じnameのグループで1つ選択",
   "両方必ず選択",
   "idが同じときだけ排他",
   "valueが同じときだけ排他"
  ],
  "explain": "同じフォームの同じnameで排他的に選択。",
  "prompt": "選択の挙動は？",
  "kind": "knowledge",
  "alts": []
 },
 {
  "id": "h14",
  "chapter": 2,
  "title": "labelの関連付け",
  "code": "<label _____=\"code\">予約番号</label>\n<input id=\"code\" name=\"code\">",
  "answer": "for",
  "choices": [
   "for",
   "name",
   "id",
   "target"
  ],
  "explain": "labelのforは対象inputのidと一致させる。",
  "prompt": "ラベルを入力欄と関連付ける。",
  "kind": "fill",
  "alts": []
 },
 {
  "id": "h15",
  "chapter": 2,
  "title": "ボタンの既定型",
  "code": "<form><button>クリア</button></form>",
  "answer": "submit",
  "choices": [
   "submit",
   "button",
   "reset",
   "disabled"
  ],
  "explain": "フォーム内のbuttonは既定でsubmit。クリア処理ならtype=buttonを明示する。",
  "prompt": "省略されたtypeは？",
  "kind": "knowledge",
  "alts": []
 },
 {
  "id": "h16",
  "chapter": 2,
  "title": "ページ遷移しないボタン",
  "code": "<button type=\"_____\" id=\"clear\">クリア</button>",
  "answer": "button",
  "choices": [
   "button",
   "submit",
   "reset-form",
   "none"
  ],
  "explain": "type=buttonは既定のフォーム送信をしない。",
  "prompt": "JSで独自のクリア処理を実行する。",
  "kind": "fill",
  "alts": []
 },
 {
  "id": "h17",
  "chapter": 2,
  "title": "表のヘッダー",
  "code": "<table><thead><tr><_____ scope=\"col\">予約番号</_____></tr></thead></table>",
  "answer": "th",
  "choices": [
   "th",
   "td",
   "tr",
   "tbody"
  ],
  "explain": "thは見出しセル。scope=colで列見出しの関係を示す。",
  "prompt": "空欄に入る要素名は？",
  "kind": "fill",
  "alts": []
 },
 {
  "id": "h18",
  "chapter": 2,
  "title": "一意なid",
  "code": "<input id=\"staff\"><input id=\"staff\">",
  "answer": "idの重複を避ける",
  "choices": [
   "idの重複を避ける",
   "問題ない",
   "必ず両方取得される",
   "自動で別IDに変換される"
  ],
  "explain": "idは文書内で一意にする。複数選択はclass等を利用。",
  "prompt": "修正すべき点は？",
  "kind": "knowledge",
  "alts": []
 },
 {
  "id": "h19",
  "chapter": 2,
  "title": "エラーと入力欄の関連",
  "code": "<input aria-describedby=\"code-error\">\n<p id=\"code-error\">入力が不正です</p>",
  "answer": "説明文を入力欄に関連付ける",
  "choices": [
   "説明文を入力欄に関連付ける",
   "入力欄を必須にする",
   "エラーを自動修正",
   "入力を無効化"
  ],
  "explain": "aria-describedbyで補足説明のIDを参照する。",
  "prompt": "aria-describedbyの役割は？",
  "kind": "knowledge",
  "alts": []
 },
 {
  "id": "h20",
  "chapter": 2,
  "title": "モーダルの意味",
  "code": "<dialog id=\"edit\">...</dialog>",
  "answer": "showModal()",
  "choices": [
   "showModal()",
   "openModal()",
   "showDialog()",
   "display()"
  ],
  "explain": "dialog.showModal()でモーダルとして表示できる。フォーカス等にも注意。",
  "prompt": "JSでネイティブdialogをモーダル表示するメソッドは？",
  "kind": "knowledge",
  "alts": []
 },
 {
  "id": "h21",
  "chapter": 2,
  "title": "data属性",
  "code": "<button data-booking-id=\"42\">編集</button>",
  "answer": "要素に独自データを保持",
  "choices": [
   "要素に独自データを保持",
   "データベースへ自動保存",
   "HTTP送信を必ず実行",
   "入力値を検証"
  ],
  "explain": "data-*はDOM上の補助データ。秘密情報や認可には使わない。",
  "prompt": "data属性の用途は？",
  "kind": "knowledge",
  "alts": []
 },
 {
  "id": "h22",
  "chapter": 3,
  "title": "ファイル送信",
  "code": "<form method=\"post\" enctype=\"_____\">",
  "answer": "multipart/form-data",
  "choices": [
   "multipart/form-data",
   "application/json",
   "text/plain",
   "application/x-www-form-urlencoded"
  ],
  "explain": "通常のファイルアップロードフォームはmultipart/form-dataを使う。",
  "prompt": "Excelアップロードのenctypeは？",
  "kind": "fill",
  "alts": []
 },
 {
  "id": "h23",
  "chapter": 3,
  "title": "DjangoのCSRF",
  "code": "<form method=\"post\">\n    _____\n    <input name=\"code\">\n</form>",
  "answer": "{% csrf_token %}",
  "choices": [
   "{% csrf_token %}",
   "{{ csrf_token }}",
   "{% csrf_exempt %}",
   "{% post %}"
  ],
  "explain": "Djangoテンプレートのcsrf_tokenタグで隠しトークン入力を生成する。",
  "prompt": "DjangoのPOSTフォームに必要なタグは？",
  "kind": "fill",
  "alts": []
 },
 {
  "id": "h24",
  "chapter": 3,
  "title": "GETとPOST",
  "code": "予約データを更新するフォームのHTTPメソッドは？",
  "answer": "POST",
  "choices": [
   "POST",
   "GET",
   "HEAD",
   "OPTIONS"
  ],
  "explain": "GETは安全な読み取り用。更新はPOST等を使い、認可とCSRF対策を実施。",
  "prompt": "更新フォームに適切なメソッドは？",
  "kind": "knowledge",
  "alts": []
 },
 {
  "id": "h25",
  "chapter": 3,
  "title": "hiddenの信頼性",
  "code": "<input type=\"hidden\" name=\"department_id\" value=\"1\">",
  "answer": "ユーザーが変更できるのでサーバーで検証する",
  "choices": [
   "ユーザーが変更できるのでサーバーで検証する",
   "変更不可能",
   "暗号化される",
   "自動認可される"
  ],
  "explain": "hiddenは見えないだけで、開発者ツール等から編集可能。",
  "prompt": "この値を認可に使う際の注意は？",
  "kind": "knowledge",
  "alts": []
 },
 {
  "id": "h26",
  "chapter": 3,
  "title": "フォームの検証",
  "code": "<input type=\"text\" required pattern=\"[A-Z]+\">",
  "answer": "サーバー側でも検証する",
  "choices": [
   "サーバー側でも検証する",
   "ブラウザだけで十分",
   "DB制約は不要",
   "必ず同じエラー文になる"
  ],
  "explain": "クライアント検証は回避可能。サーバー側が最終的に判断する。",
  "prompt": "実務で必要な追加対策は？",
  "kind": "knowledge",
  "alts": []
 },
 {
  "id": "h27",
  "chapter": 3,
  "title": "HTMLエスケープ",
  "code": "Djangoテンプレートでユーザー入力を表示する。",
  "answer": "通常の自動エスケープを維持",
  "choices": [
   "通常の自動エスケープを維持",
   "常にsafeフィルタを付ける",
   "autoescape offにする",
   "文字列を直接scriptに埋める"
  ],
  "explain": "自動エスケープを維持し、コンテキストに応じた対策を行う。",
  "prompt": "XSSを防ぐ基本は？",
  "kind": "knowledge",
  "alts": []
 }
];
