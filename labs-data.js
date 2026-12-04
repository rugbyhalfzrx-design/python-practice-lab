window.PRACTICE_LABS=[
 {
  "id": "vlab1",
  "course": "vanilla",
  "title": "クリックで表示変更",
  "goal": "ボタンを押して表示を変更する。",
  "html": "<button id='run'>変更</button><p id='out'>変更前</p>",
  "css": ".invalid { border: 2px solid #dc2626; }",
  "js": "// ここに処理を書いて実行してください。\n",
  "solution": {
   "html": "<button id='run'>変更</button><p id='out'>変更前</p>",
   "css": ".invalid { border: 2px solid #dc2626; }",
   "js": "document.querySelector('#run').addEventListener('click', () => {\n  document.querySelector('#out').textContent = '変更後';\n});"
  },
  "template": "document.querySelector('#run').addEventListener('click', () => {\n  document.querySelector('#out')._____ = '変更後';\n});",
  "field": "js"
 },
 {
  "id": "jlab1",
  "course": "jquery",
  "title": "クリックで表示変更",
  "goal": "ボタンを押して表示を変更する。",
  "html": "<button id='run'>変更</button><p id='out'>変更前</p>",
  "css": ".invalid { border: 2px solid #dc2626; }",
  "js": "// ここに処理を書いて実行してください。\n",
  "solution": {
   "html": "<button id='run'>変更</button><p id='out'>変更前</p>",
   "css": ".invalid { border: 2px solid #dc2626; }",
   "js": "$('#run').on('click', function() {\n  $('#out').text('変更後');\n});"
  },
  "template": "$('#run').on('click', function() {\n  $('#out')._____('変更後');\n});",
  "field": "js"
 },
 {
  "id": "vlab2",
  "course": "vanilla",
  "title": "入力値を画面に反映",
  "goal": "入力欄を書き換えて反映ボタンを押す。",
  "html": "<input id='name' value='予約A'><button id='run'>反映</button><p id='out'>未入力</p>",
  "css": ".invalid { border: 2px solid #dc2626; }",
  "js": "// ここに処理を書いて実行してください。\n",
  "solution": {
   "html": "<input id='name' value='予約A'><button id='run'>反映</button><p id='out'>未入力</p>",
   "css": ".invalid { border: 2px solid #dc2626; }",
   "js": "document.querySelector('#run').onclick = () => {\n  document.querySelector('#out').textContent = document.querySelector('#name').value;\n};"
  },
  "template": "document.querySelector('#run').onclick = () => {\n  document.querySelector('#out').textContent = document.querySelector('#name')._____;\n};",
  "field": "js"
 },
 {
  "id": "jlab2",
  "course": "jquery",
  "title": "入力値を画面に反映",
  "goal": "入力欄を書き換えて反映ボタンを押す。",
  "html": "<input id='name' value='予約A'><button id='run'>反映</button><p id='out'>未入力</p>",
  "css": ".invalid { border: 2px solid #dc2626; }",
  "js": "// ここに処理を書いて実行してください。\n",
  "solution": {
   "html": "<input id='name' value='予約A'><button id='run'>反映</button><p id='out'>未入力</p>",
   "css": ".invalid { border: 2px solid #dc2626; }",
   "js": "$('#run').on('click', function() {\n  $('#out').text($('#name').val());\n});"
  },
  "template": "$('#run').on('click', function() {\n  $('#out').text($('#name')._____());\n});",
  "field": "js"
 },
 {
  "id": "vlab3",
  "course": "vanilla",
  "title": "コンボの表示名と値",
  "goal": "担当者を選び、表示名を表示する。",
  "html": "<select id='staff'><option value='1'>担当者A</option><option value='2'>担当者B</option></select><p id='out'>選択してください</p>",
  "css": ".invalid { border: 2px solid #dc2626; }",
  "js": "// ここに処理を書いて実行してください。\n",
  "solution": {
   "html": "<select id='staff'><option value='1'>担当者A</option><option value='2'>担当者B</option></select><p id='out'>選択してください</p>",
   "css": ".invalid { border: 2px solid #dc2626; }",
   "js": "const s = document.querySelector('#staff');\ns.addEventListener('change', () => {\n  document.querySelector('#out').textContent = s.selectedOptions[0].textContent;\n});"
  },
  "template": "const s = document.querySelector('#staff');\ns.addEventListener('change', () => {\n  document.querySelector('#out').textContent = s._____[0].textContent;\n});",
  "field": "js"
 },
 {
  "id": "jlab3",
  "course": "jquery",
  "title": "コンボの表示名と値",
  "goal": "担当者を選び、表示名を表示する。",
  "html": "<select id='staff'><option value='1'>担当者A</option><option value='2'>担当者B</option></select><p id='out'>選択してください</p>",
  "css": ".invalid { border: 2px solid #dc2626; }",
  "js": "// ここに処理を書いて実行してください。\n",
  "solution": {
   "html": "<select id='staff'><option value='1'>担当者A</option><option value='2'>担当者B</option></select><p id='out'>選択してください</p>",
   "css": ".invalid { border: 2px solid #dc2626; }",
   "js": "$('#staff').on('change', function() {\n  $('#out').text($(this).find('option:selected').text());\n});"
  },
  "template": "$('#staff').on('change', function() {\n  $('#out').text($(this).find('_____').text());\n});",
  "field": "js"
 },
 {
  "id": "vlab4",
  "course": "vanilla",
  "title": "入力欄のクリア",
  "goal": "入力欄の値をクリアする。",
  "html": "<input id='name' value='予約A'><button id='clear'>クリア</button>",
  "css": ".invalid { border: 2px solid #dc2626; }",
  "js": "// ここに処理を書いて実行してください。\n",
  "solution": {
   "html": "<input id='name' value='予約A'><button id='clear'>クリア</button>",
   "css": ".invalid { border: 2px solid #dc2626; }",
   "js": "document.querySelector('#clear').onclick = () => {\n  document.querySelector('#name').value = '';\n};"
  },
  "template": "document.querySelector('#clear').onclick = () => {\n  document.querySelector('#name')._____ = '';\n};",
  "field": "js"
 },
 {
  "id": "jlab4",
  "course": "jquery",
  "title": "入力欄のクリア",
  "goal": "入力欄の値をクリアする。",
  "html": "<input id='name' value='予約A'><button id='clear'>クリア</button>",
  "css": ".invalid { border: 2px solid #dc2626; }",
  "js": "// ここに処理を書いて実行してください。\n",
  "solution": {
   "html": "<input id='name' value='予約A'><button id='clear'>クリア</button>",
   "css": ".invalid { border: 2px solid #dc2626; }",
   "js": "$('#clear').on('click', () => $('#name').val(''));"
  },
  "template": "$('#clear').on('click', () => $('#name')._____(''));",
  "field": "js"
 },
 {
  "id": "vlab5",
  "course": "vanilla",
  "title": "チェックボックスで有効化",
  "goal": "チェックした場合だけ保存ボタンを有効にする。",
  "html": "<label><input type='checkbox' id='agree'> 確認しました</label><button id='save' disabled>保存</button>",
  "css": ".invalid { border: 2px solid #dc2626; }",
  "js": "// ここに処理を書いて実行してください。\n",
  "solution": {
   "html": "<label><input type='checkbox' id='agree'> 確認しました</label><button id='save' disabled>保存</button>",
   "css": ".invalid { border: 2px solid #dc2626; }",
   "js": "const c = document.querySelector('#agree');\nc.onchange = () => {\n  document.querySelector('#save').disabled = !c.checked;\n};"
  },
  "template": "const c = document.querySelector('#agree');\nc.onchange = () => {\n  document.querySelector('#save').disabled = !c._____;\n};",
  "field": "js"
 },
 {
  "id": "jlab5",
  "course": "jquery",
  "title": "チェックボックスで有効化",
  "goal": "チェックした場合だけ保存ボタンを有効にする。",
  "html": "<label><input type='checkbox' id='agree'> 確認しました</label><button id='save' disabled>保存</button>",
  "css": ".invalid { border: 2px solid #dc2626; }",
  "js": "// ここに処理を書いて実行してください。\n",
  "solution": {
   "html": "<label><input type='checkbox' id='agree'> 確認しました</label><button id='save' disabled>保存</button>",
   "css": ".invalid { border: 2px solid #dc2626; }",
   "js": "$('#agree').on('change', function() {\n  $('#save').prop('disabled', !$(this).prop('checked'));\n});"
  },
  "template": "$('#agree').on('change', function() {\n  $('#save').prop('disabled', !$(this).prop('_____'));\n});",
  "field": "js"
 },
 {
  "id": "vlab6",
  "course": "vanilla",
  "title": "表示・非表示切替",
  "goal": "クリックするたび詳細欄を切り替える。",
  "html": "<button id='run'>切替</button><div id='details'>詳細情報：予約A</div>",
  "css": ".invalid { border: 2px solid #dc2626; }",
  "js": "// ここに処理を書いて実行してください。\n",
  "solution": {
   "html": "<button id='run'>切替</button><div id='details'>詳細情報：予約A</div>",
   "css": ".invalid { border: 2px solid #dc2626; }",
   "js": "document.querySelector('#run').onclick = () => {\n  const d = document.querySelector('#details');\n  d.hidden = !d.hidden;\n};"
  },
  "template": "document.querySelector('#run').onclick = () => {\n  const d = document.querySelector('#details');\n  d.hidden = !d._____;\n};",
  "field": "js"
 },
 {
  "id": "jlab6",
  "course": "jquery",
  "title": "表示・非表示切替",
  "goal": "クリックするたび詳細欄を切り替える。",
  "html": "<button id='run'>切替</button><div id='details'>詳細情報：予約A</div>",
  "css": ".invalid { border: 2px solid #dc2626; }",
  "js": "// ここに処理を書いて実行してください。\n",
  "solution": {
   "html": "<button id='run'>切替</button><div id='details'>詳細情報：予約A</div>",
   "css": ".invalid { border: 2px solid #dc2626; }",
   "js": "$('#run').on('click', () => $('#details').toggle());"
  },
  "template": "$('#run').on('click', () => $('#details')._____());",
  "field": "js"
 },
 {
  "id": "vlab7",
  "course": "vanilla",
  "title": "エラークラスの切替",
  "goal": "空欄なら赤枠とエラーメッセージを出す。",
  "html": "<input id='code' placeholder='必須入力'><button id='run'>検証</button><p id='out'>入力してください</p>",
  "css": ".invalid { border: 2px solid #dc2626; }",
  "js": "// ここに処理を書いて実行してください。\n",
  "solution": {
   "html": "<input id='code' placeholder='必須入力'><button id='run'>検証</button><p id='out'>入力してください</p>",
   "css": ".invalid { border: 2px solid #dc2626; }",
   "js": "document.querySelector('#run').onclick = () => {\n const x = document.querySelector('#code');\n x.classList.toggle('invalid', !x.value.trim());\n document.querySelector('#out').textContent = x.value.trim() ? 'OK' : '必須です';\n};"
  },
  "template": "document.querySelector('#run').onclick = () => {\n const x = document.querySelector('#code');\n x.classList._____('invalid', !x.value.trim());\n document.querySelector('#out').textContent = x.value.trim() ? 'OK' : '必須です';\n};",
  "field": "js"
 },
 {
  "id": "jlab7",
  "course": "jquery",
  "title": "エラークラスの切替",
  "goal": "空欄なら赤枠とエラーメッセージを出す。",
  "html": "<input id='code' placeholder='必須入力'><button id='run'>検証</button><p id='out'>入力してください</p>",
  "css": ".invalid { border: 2px solid #dc2626; }",
  "js": "// ここに処理を書いて実行してください。\n",
  "solution": {
   "html": "<input id='code' placeholder='必須入力'><button id='run'>検証</button><p id='out'>入力してください</p>",
   "css": ".invalid { border: 2px solid #dc2626; }",
   "js": "$('#run').on('click', () => {\n const x = $('#code');\n x.toggleClass('invalid', !x.val().trim());\n $('#out').text(x.val().trim() ? 'OK' : '必須です');\n});"
  },
  "template": "$('#run').on('click', () => {\n const x = $('#code');\n x._____('invalid', !x.val().trim());\n $('#out').text(x.val().trim() ? 'OK' : '必須です');\n});",
  "field": "js"
 },
 {
  "id": "vlab8",
  "course": "vanilla",
  "title": "動的に行を追加",
  "goal": "追加ボタンで新しい予約行を作る。",
  "html": "<input id='name' value='予約C'><button id='add'>追加</button><ul id='list'><li>予約A</li><li>予約B</li></ul>",
  "css": ".invalid { border: 2px solid #dc2626; }",
  "js": "// ここに処理を書いて実行してください。\n",
  "solution": {
   "html": "<input id='name' value='予約C'><button id='add'>追加</button><ul id='list'><li>予約A</li><li>予約B</li></ul>",
   "css": ".invalid { border: 2px solid #dc2626; }",
   "js": "document.querySelector('#add').onclick = () => {\n const li = document.createElement('li');\n li.textContent = document.querySelector('#name').value;\n document.querySelector('#list').append(li);\n};"
  },
  "template": "document.querySelector('#add').onclick = () => {\n const li = document._____('li');\n li.textContent = document.querySelector('#name').value;\n document.querySelector('#list').append(li);\n};",
  "field": "js"
 },
 {
  "id": "jlab8",
  "course": "jquery",
  "title": "動的に行を追加",
  "goal": "追加ボタンで新しい予約行を作る。",
  "html": "<input id='name' value='予約C'><button id='add'>追加</button><ul id='list'><li>予約A</li><li>予約B</li></ul>",
  "css": ".invalid { border: 2px solid #dc2626; }",
  "js": "// ここに処理を書いて実行してください。\n",
  "solution": {
   "html": "<input id='name' value='予約C'><button id='add'>追加</button><ul id='list'><li>予約A</li><li>予約B</li></ul>",
   "css": ".invalid { border: 2px solid #dc2626; }",
   "js": "$('#add').on('click', () => {\n $('<li>').text($('#name').val()).appendTo('#list');\n});"
  },
  "template": "$('#add').on('click', () => {\n $('<li>').text($('#name').val())._____('#list');\n});",
  "field": "js"
 },
 {
  "id": "vlab9",
  "course": "vanilla",
  "title": "イベント委譲で行を削除",
  "goal": "削除ボタンを押した行だけ消す。",
  "html": "<ul id='list'><li>予約A <button class='del'>削除</button></li><li>予約B <button class='del'>削除</button></li></ul>",
  "css": ".invalid { border: 2px solid #dc2626; }",
  "js": "// ここに処理を書いて実行してください。\n",
  "solution": {
   "html": "<ul id='list'><li>予約A <button class='del'>削除</button></li><li>予約B <button class='del'>削除</button></li></ul>",
   "css": ".invalid { border: 2px solid #dc2626; }",
   "js": "document.querySelector('#list').addEventListener('click', e => {\n if (e.target.matches('.del')) e.target.closest('li').remove();\n});"
  },
  "template": "document.querySelector('#list').addEventListener('click', e => {\n if (e.target.matches('.del')) e.target._____('li').remove();\n});",
  "field": "js"
 },
 {
  "id": "jlab9",
  "course": "jquery",
  "title": "イベント委譲で行を削除",
  "goal": "削除ボタンを押した行だけ消す。",
  "html": "<ul id='list'><li>予約A <button class='del'>削除</button></li><li>予約B <button class='del'>削除</button></li></ul>",
  "css": ".invalid { border: 2px solid #dc2626; }",
  "js": "// ここに処理を書いて実行してください。\n",
  "solution": {
   "html": "<ul id='list'><li>予約A <button class='del'>削除</button></li><li>予約B <button class='del'>削除</button></li></ul>",
   "css": ".invalid { border: 2px solid #dc2626; }",
   "js": "$('#list').on('click', '.del', function() {\n $(this).closest('li').remove();\n});"
  },
  "template": "$('#list').on('click', '.del', function() {\n $(this)._____('li').remove();\n});",
  "field": "js"
 },
 {
  "id": "vlab10",
  "course": "vanilla",
  "title": "data属性から予約番号取得",
  "goal": "ボタンごとのdata-idを表示する。",
  "html": "<button class='edit' data-id='101'>予約101</button><button class='edit' data-id='102'>予約102</button><p id='out'>未選択</p>",
  "css": ".invalid { border: 2px solid #dc2626; }",
  "js": "// ここに処理を書いて実行してください。\n",
  "solution": {
   "html": "<button class='edit' data-id='101'>予約101</button><button class='edit' data-id='102'>予約102</button><p id='out'>未選択</p>",
   "css": ".invalid { border: 2px solid #dc2626; }",
   "js": "document.querySelectorAll('.edit').forEach(b => {\n b.onclick = () => document.querySelector('#out').textContent = b.dataset.id;\n});"
  },
  "template": "document.querySelectorAll('.edit').forEach(b => {\n b.onclick = () => document.querySelector('#out').textContent = b._____.id;\n});",
  "field": "js"
 },
 {
  "id": "jlab10",
  "course": "jquery",
  "title": "data属性から予約番号取得",
  "goal": "ボタンごとのdata-idを表示する。",
  "html": "<button class='edit' data-id='101'>予約101</button><button class='edit' data-id='102'>予約102</button><p id='out'>未選択</p>",
  "css": ".invalid { border: 2px solid #dc2626; }",
  "js": "// ここに処理を書いて実行してください。\n",
  "solution": {
   "html": "<button class='edit' data-id='101'>予約101</button><button class='edit' data-id='102'>予約102</button><p id='out'>未選択</p>",
   "css": ".invalid { border: 2px solid #dc2626; }",
   "js": "$('.edit').on('click', function() {\n $('#out').text($(this).data('id'));\n});"
  },
  "template": "$('.edit').on('click', function() {\n $('#out').text($(this)._____('id'));\n});",
  "field": "js"
 },
 {
  "id": "vlab11",
  "course": "vanilla",
  "title": "検索フィルター",
  "goal": "文字入力に応じて一覧を絞り込む。",
  "html": "<input id='search' placeholder='予約名'><ul><li class='item'>東京予約</li><li class='item'>千葉予約</li><li class='item'>東京会議</li></ul>",
  "css": ".invalid { border: 2px solid #dc2626; }",
  "js": "// ここに処理を書いて実行してください。\n",
  "solution": {
   "html": "<input id='search' placeholder='予約名'><ul><li class='item'>東京予約</li><li class='item'>千葉予約</li><li class='item'>東京会議</li></ul>",
   "css": ".invalid { border: 2px solid #dc2626; }",
   "js": "document.querySelector('#search').oninput = e => {\n document.querySelectorAll('.item').forEach(x => {\n  x.hidden = !x.textContent.includes(e.target.value);\n });\n};"
  },
  "template": "document.querySelector('#search').oninput = e => {\n document.querySelectorAll('.item').forEach(x => {\n  x.hidden = !x.textContent._____(e.target.value);\n });\n};",
  "field": "js"
 },
 {
  "id": "jlab11",
  "course": "jquery",
  "title": "検索フィルター",
  "goal": "文字入力に応じて一覧を絞り込む。",
  "html": "<input id='search' placeholder='予約名'><ul><li class='item'>東京予約</li><li class='item'>千葉予約</li><li class='item'>東京会議</li></ul>",
  "css": ".invalid { border: 2px solid #dc2626; }",
  "js": "// ここに処理を書いて実行してください。\n",
  "solution": {
   "html": "<input id='search' placeholder='予約名'><ul><li class='item'>東京予約</li><li class='item'>千葉予約</li><li class='item'>東京会議</li></ul>",
   "css": ".invalid { border: 2px solid #dc2626; }",
   "js": "$('#search').on('input', function() {\n const q = $(this).val();\n $('.item').each(function() {\n  $(this).toggle( $(this).text().includes(q) );\n });\n});"
  },
  "template": "$('#search').on('input', function() {\n const q = $(this).val();\n $('.item').each(function() {\n  $(this)._____( $(this).text().includes(q) );\n });\n});",
  "field": "js"
 },
 {
  "id": "vlab12",
  "course": "vanilla",
  "title": "一括チェック",
  "goal": "全選択チェックボックスで複数行を操作。",
  "html": "<label><input type='checkbox' id='all'> 全選択</label><hr><label><input type='checkbox' class='item'> A</label><label><input type='checkbox' class='item'> B</label>",
  "css": ".invalid { border: 2px solid #dc2626; }",
  "js": "// ここに処理を書いて実行してください。\n",
  "solution": {
   "html": "<label><input type='checkbox' id='all'> 全選択</label><hr><label><input type='checkbox' class='item'> A</label><label><input type='checkbox' class='item'> B</label>",
   "css": ".invalid { border: 2px solid #dc2626; }",
   "js": "document.querySelector('#all').onchange = e => {\n document.querySelectorAll('.item').forEach(x => x.checked = e.target.checked);\n};"
  },
  "template": "document.querySelector('#all').onchange = e => {\n document.querySelectorAll('.item')._____(x => x.checked = e.target.checked);\n};",
  "field": "js"
 },
 {
  "id": "jlab12",
  "course": "jquery",
  "title": "一括チェック",
  "goal": "全選択チェックボックスで複数行を操作。",
  "html": "<label><input type='checkbox' id='all'> 全選択</label><hr><label><input type='checkbox' class='item'> A</label><label><input type='checkbox' class='item'> B</label>",
  "css": ".invalid { border: 2px solid #dc2626; }",
  "js": "// ここに処理を書いて実行してください。\n",
  "solution": {
   "html": "<label><input type='checkbox' id='all'> 全選択</label><hr><label><input type='checkbox' class='item'> A</label><label><input type='checkbox' class='item'> B</label>",
   "css": ".invalid { border: 2px solid #dc2626; }",
   "js": "$('#all').on('change', function() {\n $('.item').prop('checked', this.checked);\n});"
  },
  "template": "$('#all').on('change', function() {\n $('.item')._____('checked', this.checked);\n});",
  "field": "js"
 },
 {
  "id": "vlab13",
  "course": "vanilla",
  "title": "数値の合計",
  "goal": "文字列連結ではなく数値として足す。",
  "html": "<input id='a' type='number' value='2'><input id='b' type='number' value='3'><button id='run'>合計</button><p id='out'>0</p>",
  "css": ".invalid { border: 2px solid #dc2626; }",
  "js": "// ここに処理を書いて実行してください。\n",
  "solution": {
   "html": "<input id='a' type='number' value='2'><input id='b' type='number' value='3'><button id='run'>合計</button><p id='out'>0</p>",
   "css": ".invalid { border: 2px solid #dc2626; }",
   "js": "document.querySelector('#run').onclick = () => {\n const a = document.querySelector('#a').value;\n const b = document.querySelector('#b').value;\n document.querySelector('#out').textContent = Number(a) + Number(b);\n};"
  },
  "template": "document.querySelector('#run').onclick = () => {\n const a = document.querySelector('#a').value;\n const b = document.querySelector('#b').value;\n document.querySelector('#out').textContent = _____(a) + Number(b);\n};",
  "field": "js"
 },
 {
  "id": "jlab13",
  "course": "jquery",
  "title": "数値の合計",
  "goal": "文字列連結ではなく数値として足す。",
  "html": "<input id='a' type='number' value='2'><input id='b' type='number' value='3'><button id='run'>合計</button><p id='out'>0</p>",
  "css": ".invalid { border: 2px solid #dc2626; }",
  "js": "// ここに処理を書いて実行してください。\n",
  "solution": {
   "html": "<input id='a' type='number' value='2'><input id='b' type='number' value='3'><button id='run'>合計</button><p id='out'>0</p>",
   "css": ".invalid { border: 2px solid #dc2626; }",
   "js": "$('#run').on('click', () => {\n $('#out').text(Number($('#a').val()) + Number($('#b').val()));\n});"
  },
  "template": "$('#run').on('click', () => {\n $('#out').text(_____($('#a').val()) + Number($('#b').val()));\n});",
  "field": "js"
 },
 {
  "id": "vlab14",
  "course": "vanilla",
  "title": "フォームの送信停止",
  "goal": "フォーム送信を止めて内容を表示する。",
  "html": "<form id='form'><input name='code' value='A001' required><button>保存</button></form><p id='out'>未送信</p>",
  "css": ".invalid { border: 2px solid #dc2626; }",
  "js": "// ここに処理を書いて実行してください。\n",
  "solution": {
   "html": "<form id='form'><input name='code' value='A001' required><button>保存</button></form><p id='out'>未送信</p>",
   "css": ".invalid { border: 2px solid #dc2626; }",
   "js": "document.querySelector('#form').onsubmit = e => {\n e.preventDefault();\n document.querySelector('#out').textContent = '送信データ：' + new FormData(e.target).get('code');\n};"
  },
  "template": "document.querySelector('#form').onsubmit = e => {\n e._____();\n document.querySelector('#out').textContent = '送信データ：' + new FormData(e.target).get('code');\n};",
  "field": "js"
 },
 {
  "id": "jlab14",
  "course": "jquery",
  "title": "フォームの送信停止",
  "goal": "フォーム送信を止めて内容を表示する。",
  "html": "<form id='form'><input name='code' value='A001' required><button>保存</button></form><p id='out'>未送信</p>",
  "css": ".invalid { border: 2px solid #dc2626; }",
  "js": "// ここに処理を書いて実行してください。\n",
  "solution": {
   "html": "<form id='form'><input name='code' value='A001' required><button>保存</button></form><p id='out'>未送信</p>",
   "css": ".invalid { border: 2px solid #dc2626; }",
   "js": "$('#form').on('submit', function(e) {\n e.preventDefault();\n $('#out').text('送信データ：' + $(this).serialize());\n});"
  },
  "template": "$('#form').on('submit', function(e) {\n e._____();\n $('#out').text('送信データ：' + $(this).serialize());\n});",
  "field": "js"
 },
 {
  "id": "vlab15",
  "course": "vanilla",
  "title": "期間検索パラメータ",
  "goal": "指定された年月だけURLパラメータにする。通信は行わない。",
  "html": "<input type='month' id='start'><input type='month' id='end'><button id='run'>検索</button><p id='out'>未検索</p>",
  "css": ".invalid { border: 2px solid #dc2626; }",
  "js": "// ここに処理を書いて実行してください。\n",
  "solution": {
   "html": "<input type='month' id='start'><input type='month' id='end'><button id='run'>検索</button><p id='out'>未検索</p>",
   "css": ".invalid { border: 2px solid #dc2626; }",
   "js": "document.querySelector('#run').onclick = () => {\n const p = new URLSearchParams();\n for (const key of ['start','end']) {\n  const v = document.querySelector('#'+key).value;\n  if (v) p.set(key,v);\n }\n document.querySelector('#out').textContent = '/search/?' + p.toString();\n};"
  },
  "template": "document.querySelector('#run').onclick = () => {\n const p = new URLSearchParams();\n for (const key of ['start','end']) {\n  const v = document.querySelector('#'+key).value;\n  if (v) p._____(key,v);\n }\n document.querySelector('#out').textContent = '/search/?' + p.toString();\n};",
  "field": "js"
 },
 {
  "id": "jlab15",
  "course": "jquery",
  "title": "期間検索パラメータ",
  "goal": "指定された年月だけURLパラメータにする。通信は行わない。",
  "html": "<input type='month' id='start'><input type='month' id='end'><button id='run'>検索</button><p id='out'>未検索</p>",
  "css": ".invalid { border: 2px solid #dc2626; }",
  "js": "// ここに処理を書いて実行してください。\n",
  "solution": {
   "html": "<input type='month' id='start'><input type='month' id='end'><button id='run'>検索</button><p id='out'>未検索</p>",
   "css": ".invalid { border: 2px solid #dc2626; }",
   "js": "$('#run').on('click', () => {\n const p = {};\n for (const key of ['start','end']) { const v = $('#'+key).val(); if(v) p[key]=v; }\n $('#out').text('/search/?' + $.param(p));\n});"
  },
  "template": "$('#run').on('click', () => {\n const p = {};\n for (const key of ['start','end']) { const v = $('#'+key).val(); if(v) p[key]=v; }\n $('#out').text('/search/?' + $._____(p));\n});",
  "field": "js"
 },
 {
  "id": "vlab16",
  "course": "vanilla",
  "title": "連動コンボボックス",
  "goal": "部署によって担当者候補を更新する。",
  "html": "<select id='dept'><option value=''>部署を選択</option><option value='a'>営業</option><option value='b'>開発</option></select><select id='staff'><option>担当者を選択</option></select>",
  "css": ".invalid { border: 2px solid #dc2626; }",
  "js": "// ここに処理を書いて実行してください。\n",
  "solution": {
   "html": "<select id='dept'><option value=''>部署を選択</option><option value='a'>営業</option><option value='b'>開発</option></select><select id='staff'><option>担当者を選択</option></select>",
   "css": ".invalid { border: 2px solid #dc2626; }",
   "js": "const data = {a:['田中','佐藤'],b:['鈴木','高橋']};\ndocument.querySelector('#dept').onchange = e => {\n const s = document.querySelector('#staff');\n s.replaceChildren(new Option('担当者を選択',''));\n for (const n of data[e.target.value] || []) s.add(new Option(n,n));\n};"
  },
  "template": "const data = {a:['田中','佐藤'],b:['鈴木','高橋']};\ndocument.querySelector('#dept').onchange = e => {\n const s = document.querySelector('#staff');\n s.replaceChildren(new Option('担当者を選択',''));\n for (const n of data[e.target.value] || []) s._____(new Option(n,n));\n};",
  "field": "js"
 },
 {
  "id": "jlab16",
  "course": "jquery",
  "title": "連動コンボボックス",
  "goal": "部署によって担当者候補を更新する。",
  "html": "<select id='dept'><option value=''>部署を選択</option><option value='a'>営業</option><option value='b'>開発</option></select><select id='staff'><option>担当者を選択</option></select>",
  "css": ".invalid { border: 2px solid #dc2626; }",
  "js": "// ここに処理を書いて実行してください。\n",
  "solution": {
   "html": "<select id='dept'><option value=''>部署を選択</option><option value='a'>営業</option><option value='b'>開発</option></select><select id='staff'><option>担当者を選択</option></select>",
   "css": ".invalid { border: 2px solid #dc2626; }",
   "js": "const data = {a:['田中','佐藤'],b:['鈴木','高橋']};\n$('#dept').on('change', function() {\n const s = $('#staff').empty().append(new Option('担当者を選択',''));\n for (const n of data[this.value] || []) s.append(new Option(n,n));\n});"
  },
  "template": "const data = {a:['田中','佐藤'],b:['鈴木','高橋']};\n$('#dept').on('change', function() {\n const s = $('#staff')._____().append(new Option('担当者を選択',''));\n for (const n of data[this.value] || []) s.append(new Option(n,n));\n});",
  "field": "js"
 },
 {
  "id": "vlab17",
  "course": "vanilla",
  "title": "changeイベントの手動通知",
  "goal": "値だけ変更した場合とイベントを発火した場合を比べる。",
  "html": "<select id='staff'><option value=''>未選択</option><option value='1' selected>担当者A</option></select><button id='clear'>クリア</button><p id='out'>担当者A</p>",
  "css": ".invalid { border: 2px solid #dc2626; }",
  "js": "// ここに処理を書いて実行してください。\n",
  "solution": {
   "html": "<select id='staff'><option value=''>未選択</option><option value='1' selected>担当者A</option></select><button id='clear'>クリア</button><p id='out'>担当者A</p>",
   "css": ".invalid { border: 2px solid #dc2626; }",
   "js": "const s = document.querySelector('#staff');\ns.onchange = () => document.querySelector('#out').textContent = s.selectedOptions[0].textContent;\ndocument.querySelector('#clear').onclick = () => {\n s.value = '';\n s.dispatchEvent(new Event('change', {bubbles:true}));\n};"
  },
  "template": "const s = document.querySelector('#staff');\ns.onchange = () => document.querySelector('#out').textContent = s.selectedOptions[0].textContent;\ndocument.querySelector('#clear').onclick = () => {\n s.value = '';\n s._____(new Event('change', {bubbles:true}));\n};",
  "field": "js"
 },
 {
  "id": "jlab17",
  "course": "jquery",
  "title": "changeイベントの手動通知",
  "goal": "値だけ変更した場合とイベントを発火した場合を比べる。",
  "html": "<select id='staff'><option value=''>未選択</option><option value='1' selected>担当者A</option></select><button id='clear'>クリア</button><p id='out'>担当者A</p>",
  "css": ".invalid { border: 2px solid #dc2626; }",
  "js": "// ここに処理を書いて実行してください。\n",
  "solution": {
   "html": "<select id='staff'><option value=''>未選択</option><option value='1' selected>担当者A</option></select><button id='clear'>クリア</button><p id='out'>担当者A</p>",
   "css": ".invalid { border: 2px solid #dc2626; }",
   "js": "$('#staff').on('change', function(){ $('#out').text($(this).find(':selected').text()); });\n$('#clear').on('click', () => $('#staff').val('').trigger('change'));"
  },
  "template": "$('#staff').on('change', function(){ $('#out').text($(this).find(':selected').text()); });\n$('#clear').on('click', () => $('#staff').val('')._____('change'));",
  "field": "js"
 },
 {
  "id": "vlab18",
  "course": "vanilla",
  "title": "モーダルを開閉",
  "goal": "ネイティブdialogをモーダル表示する。",
  "html": "<button id='open'>編集</button><dialog id='modal'><p>予約編集</p><input value='予約A'><button id='close'>閉じる</button></dialog>",
  "css": ".invalid { border: 2px solid #dc2626; }",
  "js": "// ここに処理を書いて実行してください。\n",
  "solution": {
   "html": "<button id='open'>編集</button><dialog id='modal'><p>予約編集</p><input value='予約A'><button id='close'>閉じる</button></dialog>",
   "css": ".invalid { border: 2px solid #dc2626; }",
   "js": "const d = document.querySelector('#modal');\ndocument.querySelector('#open').onclick = () => d.showModal();\ndocument.querySelector('#close').onclick = () => d.close();"
  },
  "template": "const d = document.querySelector('#modal');\ndocument.querySelector('#open').onclick = () => d._____();\ndocument.querySelector('#close').onclick = () => d.close();",
  "field": "js"
 },
 {
  "id": "jlab18",
  "course": "jquery",
  "title": "モーダルを開閉",
  "goal": "ネイティブdialogをモーダル表示する。",
  "html": "<button id='open'>編集</button><dialog id='modal'><p>予約編集</p><input value='予約A'><button id='close'>閉じる</button></dialog>",
  "css": ".invalid { border: 2px solid #dc2626; }",
  "js": "// ここに処理を書いて実行してください。\n",
  "solution": {
   "html": "<button id='open'>編集</button><dialog id='modal'><p>予約編集</p><input value='予約A'><button id='close'>閉じる</button></dialog>",
   "css": ".invalid { border: 2px solid #dc2626; }",
   "js": "$('#open').on('click', () => $('#modal')[0].showModal());\n$('#close').on('click', () => $('#modal')[0].close());"
  },
  "template": "$('#open').on('click', () => $('#modal')[0]._____());\n$('#close').on('click', () => $('#modal')[0].close());",
  "field": "js"
 },
 {
  "id": "vlab19",
  "course": "vanilla",
  "title": "非同期処理のボタン制御",
  "goal": "処理中は二重押下を防止し、完了時にボタンを戻す。通信は模擬。",
  "html": "<button id='save'>保存</button><p id='out'>待機中</p>",
  "css": ".invalid { border: 2px solid #dc2626; }",
  "js": "// ここに処理を書いて実行してください。\n",
  "solution": {
   "html": "<button id='save'>保存</button><p id='out'>待機中</p>",
   "css": ".invalid { border: 2px solid #dc2626; }",
   "js": "document.querySelector('#save').onclick = async e => {\n const b = e.target; b.disabled = true;\n document.querySelector('#out').textContent = '処理中…';\n try { await new Promise(r => setTimeout(r, 800)); document.querySelector('#out').textContent = '完了'; }\n finally { b.disabled = false; }\n};"
  },
  "template": "document.querySelector('#save').onclick = async e => {\n const b = e.target; b.disabled = true;\n document.querySelector('#out').textContent = '処理中…';\n try { await new Promise(r => setTimeout(r, 800)); document.querySelector('#out').textContent = '完了'; }\n _____ { b.disabled = false; }\n};",
  "field": "js"
 },
 {
  "id": "jlab19",
  "course": "jquery",
  "title": "非同期処理のボタン制御",
  "goal": "処理中は二重押下を防止し、完了時にボタンを戻す。通信は模擬。",
  "html": "<button id='save'>保存</button><p id='out'>待機中</p>",
  "css": ".invalid { border: 2px solid #dc2626; }",
  "js": "// ここに処理を書いて実行してください。\n",
  "solution": {
   "html": "<button id='save'>保存</button><p id='out'>待機中</p>",
   "css": ".invalid { border: 2px solid #dc2626; }",
   "js": "$('#save').on('click', function(){\n const b=$(this); b.prop('disabled', true); $('#out').text('処理中…');\n const task = $.Deferred(); setTimeout(() => task.resolve(), 800);\n task.done(() => $('#out').text('完了')).always(() => b.prop('disabled', false));\n});"
  },
  "template": "$('#save').on('click', function(){\n const b=$(this); b.prop('disabled', true); $('#out').text('処理中…');\n const task = $.Deferred(); setTimeout(() => task.resolve(), 800);\n task.done(() => $('#out').text('完了'))._____(() => b.prop('disabled', false));\n});",
  "field": "js"
 },
 {
  "id": "vlab20",
  "course": "vanilla",
  "title": "入力値の安全な表示",
  "goal": "入力値をHTMLとして解釈せず表示する。",
  "html": "<input id='name' value='<b>予約A</b>'><button id='run'>表示</button><p id='out'></p>",
  "css": ".invalid { border: 2px solid #dc2626; }",
  "js": "// ここに処理を書いて実行してください。\n",
  "solution": {
   "html": "<input id='name' value='<b>予約A</b>'><button id='run'>表示</button><p id='out'></p>",
   "css": ".invalid { border: 2px solid #dc2626; }",
   "js": "document.querySelector('#run').onclick = () => {\n document.querySelector('#out').textContent = document.querySelector('#name').value;\n};"
  },
  "template": "document.querySelector('#run').onclick = () => {\n document.querySelector('#out')._____ = document.querySelector('#name').value;\n};",
  "field": "js"
 },
 {
  "id": "jlab20",
  "course": "jquery",
  "title": "入力値の安全な表示",
  "goal": "入力値をHTMLとして解釈せず表示する。",
  "html": "<input id='name' value='<b>予約A</b>'><button id='run'>表示</button><p id='out'></p>",
  "css": ".invalid { border: 2px solid #dc2626; }",
  "js": "// ここに処理を書いて実行してください。\n",
  "solution": {
   "html": "<input id='name' value='<b>予約A</b>'><button id='run'>表示</button><p id='out'></p>",
   "css": ".invalid { border: 2px solid #dc2626; }",
   "js": "$('#run').on('click', () => $('#out').text($('#name').val()));"
  },
  "template": "$('#run').on('click', () => $('#out')._____($('#name').val()));",
  "field": "js"
 },
 {
  "id": "hlab1",
  "course": "html",
  "title": "予約番号の必須入力",
  "goal": "空欄で保存を押し、必須入力の検証を試す。",
  "html": "<form><label>予約番号 <input name='code' ></label><button>保存</button></form>",
  "css": "",
  "js": "",
  "solution": {
   "html": "<form><label>予約番号 <input name='code' required></label><button>保存</button></form>",
   "css": "",
   "js": ""
  },
  "template": "<form><label>予約番号 <input name='code' _____></label><button>保存</button></form>",
  "field": "html"
 },
 {
  "id": "hlab2",
  "course": "html",
  "title": "数字の入力範囲",
  "goal": "10を超える件数で保存を押す。",
  "html": "<form><label>件数 <input type='number' min='1' ='10' value='11'></label><button>保存</button></form>",
  "css": "",
  "js": "",
  "solution": {
   "html": "<form><label>件数 <input type='number' min='1' max='10' value='11'></label><button>保存</button></form>",
   "css": "",
   "js": ""
  },
  "template": "<form><label>件数 <input type='number' min='1' _____='10' value='11'></label><button>保存</button></form>",
  "field": "html"
 },
 {
  "id": "hlab3",
  "course": "html",
  "title": "入力文字数の上限",
  "goal": "5文字以上入力して上限を確認する。",
  "html": "<label>予約番号 <input type='text' ='4' placeholder='4文字まで'></label>",
  "css": "",
  "js": "",
  "solution": {
   "html": "<label>予約番号 <input type='text' maxlength='4' placeholder='4文字まで'></label>",
   "css": "",
   "js": ""
  },
  "template": "<label>予約番号 <input type='text' _____='4' placeholder='4文字まで'></label>",
  "field": "html"
 },
 {
  "id": "hlab4",
  "course": "html",
  "title": "年月フィールド",
  "goal": "年月専用入力を使ってみる。",
  "html": "<label>対象月 <input type='' name='month'></label>",
  "css": "",
  "js": "",
  "solution": {
   "html": "<label>対象月 <input type='month' name='month'></label>",
   "css": "",
   "js": ""
  },
  "template": "<label>対象月 <input type='_____' name='month'></label>",
  "field": "html"
 },
 {
  "id": "hlab5",
  "course": "html",
  "title": "コンボボックスの候補",
  "goal": "担当者Aの選択肢を追加する。",
  "html": "<select name='staff'><option value=''>選択してください</option>< value='1'>担当者A</></select>",
  "css": "",
  "js": "",
  "solution": {
   "html": "<select name='staff'><option value=''>選択してください</option><option value='1'>担当者A</option></select>",
   "css": "",
   "js": ""
  },
  "template": "<select name='staff'><option value=''>選択してください</option><_____ value='1'>担当者A</_____></select>",
  "field": "html"
 },
 {
  "id": "hlab6",
  "course": "html",
  "title": "複数選択コンボ",
  "goal": "複数選択できるようにする。",
  "html": "<select name='staff'  size='3'><option>A</option><option>B</option><option>C</option></select>",
  "css": "",
  "js": "",
  "solution": {
   "html": "<select name='staff' multiple size='3'><option>A</option><option>B</option><option>C</option></select>",
   "css": "",
   "js": ""
  },
  "template": "<select name='staff' _____ size='3'><option>A</option><option>B</option><option>C</option></select>",
  "field": "html"
 },
 {
  "id": "hlab7",
  "course": "html",
  "title": "初期選択",
  "goal": "最初からBが選ばれるようにする。",
  "html": "<select><option>A</option><option >B</option></select>",
  "css": "",
  "js": "",
  "solution": {
   "html": "<select><option>A</option><option selected>B</option></select>",
   "css": "",
   "js": ""
  },
  "template": "<select><option>A</option><option _____>B</option></select>",
  "field": "html"
 },
 {
  "id": "hlab8",
  "course": "html",
  "title": "チェックの初期状態",
  "goal": "初期状態でチェックを付ける。",
  "html": "<label><input type='checkbox' > 有効</label>",
  "css": "",
  "js": "",
  "solution": {
   "html": "<label><input type='checkbox' checked> 有効</label>",
   "css": "",
   "js": ""
  },
  "template": "<label><input type='checkbox' _____> 有効</label>",
  "field": "html"
 },
 {
  "id": "hlab9",
  "course": "html",
  "title": "ラベルと入力欄",
  "goal": "ラベルを押すと入力欄にフォーカスさせる。",
  "html": "<label ='code'>予約番号（ここを押す）</label><input id='code'>",
  "css": "",
  "js": "",
  "solution": {
   "html": "<label for='code'>予約番号（ここを押す）</label><input id='code'>",
   "css": "",
   "js": ""
  },
  "template": "<label _____='code'>予約番号（ここを押す）</label><input id='code'>",
  "field": "html"
 },
 {
  "id": "hlab10",
  "course": "html",
  "title": "読み取り専用",
  "goal": "値は表示したまま編集を禁止する。",
  "html": "<label>変更不可 <input value='A001' ></label>",
  "css": "",
  "js": "",
  "solution": {
   "html": "<label>変更不可 <input value='A001' readonly></label>",
   "css": "",
   "js": ""
  },
  "template": "<label>変更不可 <input value='A001' _____></label>",
  "field": "html"
 },
 {
  "id": "hlab11",
  "course": "html",
  "title": "ボタンの無効化",
  "goal": "保存ボタンを操作できなくする。",
  "html": "<button >保存</button>",
  "css": "",
  "js": "",
  "solution": {
   "html": "<button disabled>保存</button>",
   "css": "",
   "js": ""
  },
  "template": "<button _____>保存</button>",
  "field": "html"
 },
 {
  "id": "hlab12",
  "course": "html",
  "title": "ファイル選択",
  "goal": "Excelファイル選択のヒントを指定する。ファイルは送信しない。",
  "html": "<label>Excel <input type='file' ='.xlsx'></label>",
  "css": "",
  "js": "",
  "solution": {
   "html": "<label>Excel <input type='file' accept='.xlsx'></label>",
   "css": "",
   "js": ""
  },
  "template": "<label>Excel <input type='file' _____='.xlsx'></label>",
  "field": "html"
 },
 {
  "id": "hlab13",
  "course": "html",
  "title": "パターンによる検証",
  "goal": "小文字と英大文字3文字で検証を比較する。",
  "html": "<form><label>英大文字3桁 <input ='[A-Z]{3}' value='abc'></label><button>検証</button></form>",
  "css": "",
  "js": "",
  "solution": {
   "html": "<form><label>英大文字3桁 <input pattern='[A-Z]{3}' value='abc'></label><button>検証</button></form>",
   "css": "",
   "js": ""
  },
  "template": "<form><label>英大文字3桁 <input _____='[A-Z]{3}' value='abc'></label><button>検証</button></form>",
  "field": "html"
 },
 {
  "id": "hlab14",
  "course": "html",
  "title": "フォームのグループ",
  "goal": "関連項目を枠と見出しでグループ化する。",
  "html": "<><legend>検索条件</legend><label>開始月 <input type='month'></label><label>終了月 <input type='month'></label></>",
  "css": "",
  "js": "",
  "solution": {
   "html": "<fieldset><legend>検索条件</legend><label>開始月 <input type='month'></label><label>終了月 <input type='month'></label></fieldset>",
   "css": "",
   "js": ""
  },
  "template": "<_____><legend>検索条件</legend><label>開始月 <input type='month'></label><label>終了月 <input type='month'></label></_____>",
  "field": "html"
 },
 {
  "id": "hlab15",
  "course": "html",
  "title": "表の列見出し",
  "goal": "予約番号の列見出しを作る。",
  "html": "<table><thead><tr>< scope='col'>予約番号</><th>担当者</th></tr></thead><tbody><tr><td>A001</td><td>田中</td></tr></tbody></table>",
  "css": "",
  "js": "",
  "solution": {
   "html": "<table><thead><tr><th scope='col'>予約番号</th><th>担当者</th></tr></thead><tbody><tr><td>A001</td><td>田中</td></tr></tbody></table>",
   "css": "",
   "js": ""
  },
  "template": "<table><thead><tr><_____ scope='col'>予約番号</_____><th>担当者</th></tr></thead><tbody><tr><td>A001</td><td>田中</td></tr></tbody></table>",
  "field": "html"
 },
 {
  "id": "hlab16",
  "course": "html",
  "title": "表のセル結合",
  "goal": "見出しを2列にまたがらせる。",
  "html": "<table><tr><th ='2'>予約情報</th></tr><tr><td>A001</td><td>田中</td></tr></table>",
  "css": "",
  "js": "",
  "solution": {
   "html": "<table><tr><th colspan='2'>予約情報</th></tr><tr><td>A001</td><td>田中</td></tr></table>",
   "css": "",
   "js": ""
  },
  "template": "<table><tr><th _____='2'>予約情報</th></tr><tr><td>A001</td><td>田中</td></tr></table>",
  "field": "html"
 },
 {
  "id": "hlab17",
  "course": "html",
  "title": "リストを折りたたむ",
  "goal": "詳細情報を開閉する見出しを付ける。",
  "html": "<details><>詳細情報</><p>予約番号 A001</p></details>",
  "css": "",
  "js": "",
  "solution": {
   "html": "<details><summary>詳細情報</summary><p>予約番号 A001</p></details>",
   "css": "",
   "js": ""
  },
  "template": "<details><_____>詳細情報</_____><p>予約番号 A001</p></details>",
  "field": "html"
 },
 {
  "id": "hlab18",
  "course": "html",
  "title": "画像の代替テキスト",
  "goal": "画像の代替テキストを設定する。見た目は通常変わらない。",
  "html": "<img src='data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 width=%22120%22 height=%2260%22%3E%3Crect width=%22120%22 height=%2260%22 fill=%22%2375dab5%22/%3E%3C/svg%3E' ='予約状況のイメージ'>",
  "css": "",
  "js": "",
  "solution": {
   "html": "<img src='data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 width=%22120%22 height=%2260%22%3E%3Crect width=%22120%22 height=%2260%22 fill=%22%2375dab5%22/%3E%3C/svg%3E' alt='予約状況のイメージ'>",
   "css": "",
   "js": ""
  },
  "template": "<img src='data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 width=%22120%22 height=%2260%22%3E%3Crect width=%22120%22 height=%2260%22 fill=%22%2375dab5%22/%3E%3C/svg%3E' _____='予約状況のイメージ'>",
  "field": "html"
 },
 {
  "id": "hlab19",
  "course": "html",
  "title": "入力候補のdatalist",
  "goal": "入力欄に候補を紐づける。",
  "html": "<input ='cities' placeholder='都市名'><datalist id='cities'><option value='東京'><option value='千葉'></datalist>",
  "css": "",
  "js": "",
  "solution": {
   "html": "<input list='cities' placeholder='都市名'><datalist id='cities'><option value='東京'><option value='千葉'></datalist>",
   "css": "",
   "js": ""
  },
  "template": "<input _____='cities' placeholder='都市名'><datalist id='cities'><option value='東京'><option value='千葉'></datalist>",
  "field": "html"
 },
 {
  "id": "hlab20",
  "course": "html",
  "title": "フォームのリセット",
  "goal": "入力を書き換えてから初期値へ戻す。",
  "html": "<form><input value='初期値'><button type=''>初期値に戻す</button></form>",
  "css": "",
  "js": "",
  "solution": {
   "html": "<form><input value='初期値'><button type='reset'>初期値に戻す</button></form>",
   "css": "",
   "js": ""
  },
  "template": "<form><input value='初期値'><button type='_____'>初期値に戻す</button></form>",
  "field": "html"
 }
];
window.PRACTICE_EXTRA={
 "VANILLA": [
  {
   "id": "vlab1",
   "chapter": 1,
   "title": "クリックで表示変更",
   "prompt": "ボタンを押して表示を変更する。 空欄を埋めてください。",
   "code": "document.querySelector('#run').addEventListener('click', () => {\n  document.querySelector('#out')._____ = '変更後';\n});",
   "answer": "textContent",
   "choices": [
    "textContent",
    "value",
    "innerText()",
    "className"
   ],
   "explain": "下の実習プレビューで正解コードを反映し、操作して動作を確認しましょう。",
   "kind": "fill",
   "alts": [],
   "labId": "vlab1"
  },
  {
   "id": "vlab2",
   "chapter": 1,
   "title": "入力値を画面に反映",
   "prompt": "入力欄を書き換えて反映ボタンを押す。 空欄を埋めてください。",
   "code": "document.querySelector('#run').onclick = () => {\n  document.querySelector('#out').textContent = document.querySelector('#name')._____;\n};",
   "answer": "value",
   "choices": [
    "value",
    "textContent",
    "name",
    "innerHTML"
   ],
   "explain": "下の実習プレビューで正解コードを反映し、操作して動作を確認しましょう。",
   "kind": "fill",
   "alts": [],
   "labId": "vlab2"
  },
  {
   "id": "vlab3",
   "chapter": 1,
   "title": "コンボの表示名と値",
   "prompt": "担当者を選び、表示名を表示する。 空欄を埋めてください。",
   "code": "const s = document.querySelector('#staff');\ns.addEventListener('change', () => {\n  document.querySelector('#out').textContent = s._____[0].textContent;\n});",
   "answer": "selectedOptions",
   "choices": [
    "selectedOptions",
    "options",
    "children",
    "dataset"
   ],
   "explain": "下の実習プレビューで正解コードを反映し、操作して動作を確認しましょう。",
   "kind": "fill",
   "alts": [],
   "labId": "vlab3"
  },
  {
   "id": "vlab4",
   "chapter": 1,
   "title": "入力欄のクリア",
   "prompt": "入力欄の値をクリアする。 空欄を埋めてください。",
   "code": "document.querySelector('#clear').onclick = () => {\n  document.querySelector('#name')._____ = '';\n};",
   "answer": "value",
   "choices": [
    "value",
    "textContent",
    "innerHTML",
    "id"
   ],
   "explain": "下の実習プレビューで正解コードを反映し、操作して動作を確認しましょう。",
   "kind": "fill",
   "alts": [],
   "labId": "vlab4"
  },
  {
   "id": "vlab5",
   "chapter": 1,
   "title": "チェックボックスで有効化",
   "prompt": "チェックした場合だけ保存ボタンを有効にする。 空欄を埋めてください。",
   "code": "const c = document.querySelector('#agree');\nc.onchange = () => {\n  document.querySelector('#save').disabled = !c._____;\n};",
   "answer": "checked",
   "choices": [
    "checked",
    "value",
    "selected",
    "required"
   ],
   "explain": "下の実習プレビューで正解コードを反映し、操作して動作を確認しましょう。",
   "kind": "fill",
   "alts": [],
   "labId": "vlab5"
  },
  {
   "id": "vlab6",
   "chapter": 1,
   "title": "表示・非表示切替",
   "prompt": "クリックするたび詳細欄を切り替える。 空欄を埋めてください。",
   "code": "document.querySelector('#run').onclick = () => {\n  const d = document.querySelector('#details');\n  d.hidden = !d._____;\n};",
   "answer": "hidden",
   "choices": [
    "hidden",
    "disabled",
    "checked",
    "selected"
   ],
   "explain": "下の実習プレビューで正解コードを反映し、操作して動作を確認しましょう。",
   "kind": "fill",
   "alts": [],
   "labId": "vlab6"
  },
  {
   "id": "vlab7",
   "chapter": 1,
   "title": "エラークラスの切替",
   "prompt": "空欄なら赤枠とエラーメッセージを出す。 空欄を埋めてください。",
   "code": "document.querySelector('#run').onclick = () => {\n const x = document.querySelector('#code');\n x.classList._____('invalid', !x.value.trim());\n document.querySelector('#out').textContent = x.value.trim() ? 'OK' : '必須です';\n};",
   "answer": "toggle",
   "choices": [
    "toggle",
    "add",
    "remove",
    "contains"
   ],
   "explain": "下の実習プレビューで正解コードを反映し、操作して動作を確認しましょう。",
   "kind": "fill",
   "alts": [],
   "labId": "vlab7"
  },
  {
   "id": "vlab8",
   "chapter": 2,
   "title": "動的に行を追加",
   "prompt": "追加ボタンで新しい予約行を作る。 空欄を埋めてください。",
   "code": "document.querySelector('#add').onclick = () => {\n const li = document._____('li');\n li.textContent = document.querySelector('#name').value;\n document.querySelector('#list').append(li);\n};",
   "answer": "createElement",
   "choices": [
    "createElement",
    "querySelector",
    "createTextNode",
    "getElementById"
   ],
   "explain": "下の実習プレビューで正解コードを反映し、操作して動作を確認しましょう。",
   "kind": "fill",
   "alts": [],
   "labId": "vlab8"
  },
  {
   "id": "vlab9",
   "chapter": 2,
   "title": "イベント委譲で行を削除",
   "prompt": "削除ボタンを押した行だけ消す。 空欄を埋めてください。",
   "code": "document.querySelector('#list').addEventListener('click', e => {\n if (e.target.matches('.del')) e.target._____('li').remove();\n});",
   "answer": "closest",
   "choices": [
    "closest",
    "querySelector",
    "matches",
    "children"
   ],
   "explain": "下の実習プレビューで正解コードを反映し、操作して動作を確認しましょう。",
   "kind": "fill",
   "alts": [],
   "labId": "vlab9"
  },
  {
   "id": "vlab10",
   "chapter": 2,
   "title": "data属性から予約番号取得",
   "prompt": "ボタンごとのdata-idを表示する。 空欄を埋めてください。",
   "code": "document.querySelectorAll('.edit').forEach(b => {\n b.onclick = () => document.querySelector('#out').textContent = b._____.id;\n});",
   "answer": "dataset",
   "choices": [
    "dataset",
    "style",
    "classList",
    "attributes()"
   ],
   "explain": "下の実習プレビューで正解コードを反映し、操作して動作を確認しましょう。",
   "kind": "fill",
   "alts": [],
   "labId": "vlab10"
  },
  {
   "id": "vlab11",
   "chapter": 2,
   "title": "検索フィルター",
   "prompt": "文字入力に応じて一覧を絞り込む。 空欄を埋めてください。",
   "code": "document.querySelector('#search').oninput = e => {\n document.querySelectorAll('.item').forEach(x => {\n  x.hidden = !x.textContent._____(e.target.value);\n });\n};",
   "answer": "includes",
   "choices": [
    "includes",
    "startsWith()",
    "join",
    "index()"
   ],
   "explain": "下の実習プレビューで正解コードを反映し、操作して動作を確認しましょう。",
   "kind": "fill",
   "alts": [],
   "labId": "vlab11"
  },
  {
   "id": "vlab12",
   "chapter": 2,
   "title": "一括チェック",
   "prompt": "全選択チェックボックスで複数行を操作。 空欄を埋めてください。",
   "code": "document.querySelector('#all').onchange = e => {\n document.querySelectorAll('.item')._____(x => x.checked = e.target.checked);\n};",
   "answer": "forEach",
   "choices": [
    "forEach",
    "each",
    "map",
    "filter"
   ],
   "explain": "下の実習プレビューで正解コードを反映し、操作して動作を確認しましょう。",
   "kind": "fill",
   "alts": [],
   "labId": "vlab12"
  },
  {
   "id": "vlab13",
   "chapter": 3,
   "title": "数値の合計",
   "prompt": "文字列連結ではなく数値として足す。 空欄を埋めてください。",
   "code": "document.querySelector('#run').onclick = () => {\n const a = document.querySelector('#a').value;\n const b = document.querySelector('#b').value;\n document.querySelector('#out').textContent = _____(a) + Number(b);\n};",
   "answer": "Number",
   "choices": [
    "Number",
    "String",
    "Boolean",
    "Array"
   ],
   "explain": "下の実習プレビューで正解コードを反映し、操作して動作を確認しましょう。",
   "kind": "fill",
   "alts": [],
   "labId": "vlab13"
  },
  {
   "id": "vlab14",
   "chapter": 3,
   "title": "フォームの送信停止",
   "prompt": "フォーム送信を止めて内容を表示する。 空欄を埋めてください。",
   "code": "document.querySelector('#form').onsubmit = e => {\n e._____();\n document.querySelector('#out').textContent = '送信データ：' + new FormData(e.target).get('code');\n};",
   "answer": "preventDefault",
   "choices": [
    "preventDefault",
    "stopPropagation",
    "stopImmediatePropagation",
    "remove"
   ],
   "explain": "下の実習プレビューで正解コードを反映し、操作して動作を確認しましょう。",
   "kind": "fill",
   "alts": [],
   "labId": "vlab14"
  },
  {
   "id": "vlab15",
   "chapter": 3,
   "title": "期間検索パラメータ",
   "prompt": "指定された年月だけURLパラメータにする。通信は行わない。 空欄を埋めてください。",
   "code": "document.querySelector('#run').onclick = () => {\n const p = new URLSearchParams();\n for (const key of ['start','end']) {\n  const v = document.querySelector('#'+key).value;\n  if (v) p._____(key,v);\n }\n document.querySelector('#out').textContent = '/search/?' + p.toString();\n};",
   "answer": "set",
   "choices": [
    "set",
    "get",
    "delete",
    "has"
   ],
   "explain": "下の実習プレビューで正解コードを反映し、操作して動作を確認しましょう。",
   "kind": "fill",
   "alts": [],
   "labId": "vlab15"
  },
  {
   "id": "vlab16",
   "chapter": 3,
   "title": "連動コンボボックス",
   "prompt": "部署によって担当者候補を更新する。 空欄を埋めてください。",
   "code": "const data = {a:['田中','佐藤'],b:['鈴木','高橋']};\ndocument.querySelector('#dept').onchange = e => {\n const s = document.querySelector('#staff');\n s.replaceChildren(new Option('担当者を選択',''));\n for (const n of data[e.target.value] || []) s._____(new Option(n,n));\n};",
   "answer": "add",
   "choices": [
    "add",
    "remove",
    "replaceChildren",
    "querySelector"
   ],
   "explain": "下の実習プレビューで正解コードを反映し、操作して動作を確認しましょう。",
   "kind": "fill",
   "alts": [],
   "labId": "vlab16"
  },
  {
   "id": "vlab17",
   "chapter": 3,
   "title": "changeイベントの手動通知",
   "prompt": "値だけ変更した場合とイベントを発火した場合を比べる。 空欄を埋めてください。",
   "code": "const s = document.querySelector('#staff');\ns.onchange = () => document.querySelector('#out').textContent = s.selectedOptions[0].textContent;\ndocument.querySelector('#clear').onclick = () => {\n s.value = '';\n s._____(new Event('change', {bubbles:true}));\n};",
   "answer": "dispatchEvent",
   "choices": [
    "dispatchEvent",
    "addEventListener",
    "removeEventListener",
    "click"
   ],
   "explain": "下の実習プレビューで正解コードを反映し、操作して動作を確認しましょう。",
   "kind": "fill",
   "alts": [],
   "labId": "vlab17"
  },
  {
   "id": "vlab18",
   "chapter": 4,
   "title": "モーダルを開閉",
   "prompt": "ネイティブdialogをモーダル表示する。 空欄を埋めてください。",
   "code": "const d = document.querySelector('#modal');\ndocument.querySelector('#open').onclick = () => d._____();\ndocument.querySelector('#close').onclick = () => d.close();",
   "answer": "showModal",
   "choices": [
    "showModal",
    "show",
    "open",
    "display"
   ],
   "explain": "下の実習プレビューで正解コードを反映し、操作して動作を確認しましょう。",
   "kind": "fill",
   "alts": [],
   "labId": "vlab18"
  },
  {
   "id": "vlab19",
   "chapter": 4,
   "title": "非同期処理のボタン制御",
   "prompt": "処理中は二重押下を防止し、完了時にボタンを戻す。通信は模擬。 空欄を埋めてください。",
   "code": "document.querySelector('#save').onclick = async e => {\n const b = e.target; b.disabled = true;\n document.querySelector('#out').textContent = '処理中…';\n try { await new Promise(r => setTimeout(r, 800)); document.querySelector('#out').textContent = '完了'; }\n _____ { b.disabled = false; }\n};",
   "answer": "finally",
   "choices": [
    "finally",
    "else",
    "catch",
    "then"
   ],
   "explain": "下の実習プレビューで正解コードを反映し、操作して動作を確認しましょう。",
   "kind": "fill",
   "alts": [],
   "labId": "vlab19"
  },
  {
   "id": "vlab20",
   "chapter": 4,
   "title": "入力値の安全な表示",
   "prompt": "入力値をHTMLとして解釈せず表示する。 空欄を埋めてください。",
   "code": "document.querySelector('#run').onclick = () => {\n document.querySelector('#out')._____ = document.querySelector('#name').value;\n};",
   "answer": "textContent",
   "choices": [
    "textContent",
    "innerHTML",
    "outerHTML",
    "className"
   ],
   "explain": "下の実習プレビューで正解コードを反映し、操作して動作を確認しましょう。",
   "kind": "fill",
   "alts": [],
   "labId": "vlab20"
  }
 ],
 "JQUERY": [
  {
   "id": "jlab1",
   "chapter": 1,
   "title": "クリックで表示変更",
   "prompt": "ボタンを押して表示を変更する。 空欄を埋めてください。",
   "code": "$('#run').on('click', function() {\n  $('#out')._____('変更後');\n});",
   "answer": "text",
   "choices": [
    "text",
    "val",
    "prop",
    "css"
   ],
   "explain": "下の実習プレビューで正解コードを反映し、操作して動作を確認しましょう。",
   "kind": "fill",
   "alts": [],
   "labId": "jlab1"
  },
  {
   "id": "jlab2",
   "chapter": 1,
   "title": "入力値を画面に反映",
   "prompt": "入力欄を書き換えて反映ボタンを押す。 空欄を埋めてください。",
   "code": "$('#run').on('click', function() {\n  $('#out').text($('#name')._____());\n});",
   "answer": "val",
   "choices": [
    "val",
    "text",
    "html",
    "attr"
   ],
   "explain": "下の実習プレビューで正解コードを反映し、操作して動作を確認しましょう。",
   "kind": "fill",
   "alts": [],
   "labId": "jlab2"
  },
  {
   "id": "jlab3",
   "chapter": 1,
   "title": "コンボの表示名と値",
   "prompt": "担当者を選び、表示名を表示する。 空欄を埋めてください。",
   "code": "$('#staff').on('change', function() {\n  $('#out').text($(this).find('_____').text());\n});",
   "answer": "option:selected",
   "choices": [
    "option:selected",
    "option:first",
    "option:checked",
    "select:selected"
   ],
   "explain": "下の実習プレビューで正解コードを反映し、操作して動作を確認しましょう。",
   "kind": "fill",
   "alts": [],
   "labId": "jlab3"
  },
  {
   "id": "jlab4",
   "chapter": 1,
   "title": "入力欄のクリア",
   "prompt": "入力欄の値をクリアする。 空欄を埋めてください。",
   "code": "$('#clear').on('click', () => $('#name')._____(''));",
   "answer": "val",
   "choices": [
    "val",
    "text",
    "empty",
    "remove"
   ],
   "explain": "下の実習プレビューで正解コードを反映し、操作して動作を確認しましょう。",
   "kind": "fill",
   "alts": [],
   "labId": "jlab4"
  },
  {
   "id": "jlab5",
   "chapter": 1,
   "title": "チェックボックスで有効化",
   "prompt": "チェックした場合だけ保存ボタンを有効にする。 空欄を埋めてください。",
   "code": "$('#agree').on('change', function() {\n  $('#save').prop('disabled', !$(this).prop('_____'));\n});",
   "answer": "checked",
   "choices": [
    "checked",
    "value",
    "selected",
    "required"
   ],
   "explain": "下の実習プレビューで正解コードを反映し、操作して動作を確認しましょう。",
   "kind": "fill",
   "alts": [],
   "labId": "jlab5"
  },
  {
   "id": "jlab6",
   "chapter": 1,
   "title": "表示・非表示切替",
   "prompt": "クリックするたび詳細欄を切り替える。 空欄を埋めてください。",
   "code": "$('#run').on('click', () => $('#details')._____());",
   "answer": "toggle",
   "choices": [
    "toggle",
    "remove",
    "empty",
    "detach"
   ],
   "explain": "下の実習プレビューで正解コードを反映し、操作して動作を確認しましょう。",
   "kind": "fill",
   "alts": [],
   "labId": "jlab6"
  },
  {
   "id": "jlab7",
   "chapter": 1,
   "title": "エラークラスの切替",
   "prompt": "空欄なら赤枠とエラーメッセージを出す。 空欄を埋めてください。",
   "code": "$('#run').on('click', () => {\n const x = $('#code');\n x._____('invalid', !x.val().trim());\n $('#out').text(x.val().trim() ? 'OK' : '必須です');\n});",
   "answer": "toggleClass",
   "choices": [
    "toggleClass",
    "addClass",
    "removeClass",
    "hasClass"
   ],
   "explain": "下の実習プレビューで正解コードを反映し、操作して動作を確認しましょう。",
   "kind": "fill",
   "alts": [],
   "labId": "jlab7"
  },
  {
   "id": "jlab8",
   "chapter": 2,
   "title": "動的に行を追加",
   "prompt": "追加ボタンで新しい予約行を作る。 空欄を埋めてください。",
   "code": "$('#add').on('click', () => {\n $('<li>').text($('#name').val())._____('#list');\n});",
   "answer": "appendTo",
   "choices": [
    "appendTo",
    "prependTo",
    "remove",
    "replaceWith"
   ],
   "explain": "下の実習プレビューで正解コードを反映し、操作して動作を確認しましょう。",
   "kind": "fill",
   "alts": [],
   "labId": "jlab8"
  },
  {
   "id": "jlab9",
   "chapter": 2,
   "title": "イベント委譲で行を削除",
   "prompt": "削除ボタンを押した行だけ消す。 空欄を埋めてください。",
   "code": "$('#list').on('click', '.del', function() {\n $(this)._____('li').remove();\n});",
   "answer": "closest",
   "choices": [
    "closest",
    "find",
    "children",
    "next"
   ],
   "explain": "下の実習プレビューで正解コードを反映し、操作して動作を確認しましょう。",
   "kind": "fill",
   "alts": [],
   "labId": "jlab9"
  },
  {
   "id": "jlab10",
   "chapter": 2,
   "title": "data属性から予約番号取得",
   "prompt": "ボタンごとのdata-idを表示する。 空欄を埋めてください。",
   "code": "$('.edit').on('click', function() {\n $('#out').text($(this)._____('id'));\n});",
   "answer": "data",
   "choices": [
    "data",
    "val",
    "text",
    "css"
   ],
   "explain": "下の実習プレビューで正解コードを反映し、操作して動作を確認しましょう。",
   "kind": "fill",
   "alts": [],
   "labId": "jlab10"
  },
  {
   "id": "jlab11",
   "chapter": 2,
   "title": "検索フィルター",
   "prompt": "文字入力に応じて一覧を絞り込む。 空欄を埋めてください。",
   "code": "$('#search').on('input', function() {\n const q = $(this).val();\n $('.item').each(function() {\n  $(this)._____( $(this).text().includes(q) );\n });\n});",
   "answer": "toggle",
   "choices": [
    "toggle",
    "remove",
    "empty",
    "hide"
   ],
   "explain": "下の実習プレビューで正解コードを反映し、操作して動作を確認しましょう。",
   "kind": "fill",
   "alts": [],
   "labId": "jlab11"
  },
  {
   "id": "jlab12",
   "chapter": 2,
   "title": "一括チェック",
   "prompt": "全選択チェックボックスで複数行を操作。 空欄を埋めてください。",
   "code": "$('#all').on('change', function() {\n $('.item')._____('checked', this.checked);\n});",
   "answer": "prop",
   "choices": [
    "prop",
    "attr",
    "val",
    "text"
   ],
   "explain": "下の実習プレビューで正解コードを反映し、操作して動作を確認しましょう。",
   "kind": "fill",
   "alts": [],
   "labId": "jlab12"
  },
  {
   "id": "jlab13",
   "chapter": 3,
   "title": "数値の合計",
   "prompt": "文字列連結ではなく数値として足す。 空欄を埋めてください。",
   "code": "$('#run').on('click', () => {\n $('#out').text(_____($('#a').val()) + Number($('#b').val()));\n});",
   "answer": "Number",
   "choices": [
    "Number",
    "String",
    "Boolean",
    "Array"
   ],
   "explain": "下の実習プレビューで正解コードを反映し、操作して動作を確認しましょう。",
   "kind": "fill",
   "alts": [],
   "labId": "jlab13"
  },
  {
   "id": "jlab14",
   "chapter": 3,
   "title": "フォームの送信停止",
   "prompt": "フォーム送信を止めて内容を表示する。 空欄を埋めてください。",
   "code": "$('#form').on('submit', function(e) {\n e._____();\n $('#out').text('送信データ：' + $(this).serialize());\n});",
   "answer": "preventDefault",
   "choices": [
    "preventDefault",
    "stopPropagation",
    "off",
    "trigger"
   ],
   "explain": "下の実習プレビューで正解コードを反映し、操作して動作を確認しましょう。",
   "kind": "fill",
   "alts": [],
   "labId": "jlab14"
  },
  {
   "id": "jlab15",
   "chapter": 3,
   "title": "期間検索パラメータ",
   "prompt": "指定された年月だけURLパラメータにする。通信は行わない。 空欄を埋めてください。",
   "code": "$('#run').on('click', () => {\n const p = {};\n for (const key of ['start','end']) { const v = $('#'+key).val(); if(v) p[key]=v; }\n $('#out').text('/search/?' + $._____(p));\n});",
   "answer": "param",
   "choices": [
    "param",
    "ajax",
    "each",
    "parseJSON"
   ],
   "explain": "下の実習プレビューで正解コードを反映し、操作して動作を確認しましょう。",
   "kind": "fill",
   "alts": [],
   "labId": "jlab15"
  },
  {
   "id": "jlab16",
   "chapter": 3,
   "title": "連動コンボボックス",
   "prompt": "部署によって担当者候補を更新する。 空欄を埋めてください。",
   "code": "const data = {a:['田中','佐藤'],b:['鈴木','高橋']};\n$('#dept').on('change', function() {\n const s = $('#staff')._____().append(new Option('担当者を選択',''));\n for (const n of data[this.value] || []) s.append(new Option(n,n));\n});",
   "answer": "empty",
   "choices": [
    "empty",
    "remove",
    "hide",
    "detach"
   ],
   "explain": "下の実習プレビューで正解コードを反映し、操作して動作を確認しましょう。",
   "kind": "fill",
   "alts": [],
   "labId": "jlab16"
  },
  {
   "id": "jlab17",
   "chapter": 3,
   "title": "changeイベントの手動通知",
   "prompt": "値だけ変更した場合とイベントを発火した場合を比べる。 空欄を埋めてください。",
   "code": "$('#staff').on('change', function(){ $('#out').text($(this).find(':selected').text()); });\n$('#clear').on('click', () => $('#staff').val('')._____('change'));",
   "answer": "trigger",
   "choices": [
    "trigger",
    "on",
    "off",
    "prop"
   ],
   "explain": "下の実習プレビューで正解コードを反映し、操作して動作を確認しましょう。",
   "kind": "fill",
   "alts": [],
   "labId": "jlab17"
  },
  {
   "id": "jlab18",
   "chapter": 4,
   "title": "モーダルを開閉",
   "prompt": "ネイティブdialogをモーダル表示する。 空欄を埋めてください。",
   "code": "$('#open').on('click', () => $('#modal')[0]._____());\n$('#close').on('click', () => $('#modal')[0].close());",
   "answer": "showModal",
   "choices": [
    "showModal",
    "show",
    "open",
    "display"
   ],
   "explain": "下の実習プレビューで正解コードを反映し、操作して動作を確認しましょう。",
   "kind": "fill",
   "alts": [],
   "labId": "jlab18"
  },
  {
   "id": "jlab19",
   "chapter": 4,
   "title": "非同期処理のボタン制御",
   "prompt": "処理中は二重押下を防止し、完了時にボタンを戻す。通信は模擬。 空欄を埋めてください。",
   "code": "$('#save').on('click', function(){\n const b=$(this); b.prop('disabled', true); $('#out').text('処理中…');\n const task = $.Deferred(); setTimeout(() => task.resolve(), 800);\n task.done(() => $('#out').text('完了'))._____(() => b.prop('disabled', false));\n});",
   "answer": "always",
   "choices": [
    "always",
    "fail",
    "abort",
    "reject"
   ],
   "explain": "下の実習プレビューで正解コードを反映し、操作して動作を確認しましょう。",
   "kind": "fill",
   "alts": [],
   "labId": "jlab19"
  },
  {
   "id": "jlab20",
   "chapter": 4,
   "title": "入力値の安全な表示",
   "prompt": "入力値をHTMLとして解釈せず表示する。 空欄を埋めてください。",
   "code": "$('#run').on('click', () => $('#out')._____($('#name').val()));",
   "answer": "text",
   "choices": [
    "text",
    "html",
    "append",
    "val"
   ],
   "explain": "下の実習プレビューで正解コードを反映し、操作して動作を確認しましょう。",
   "kind": "fill",
   "alts": [],
   "labId": "jlab20"
  }
 ],
 "HTML": [
  {
   "id": "hlab1",
   "chapter": 1,
   "title": "予約番号の必須入力",
   "prompt": "空欄で保存を押し、必須入力の検証を試す。 空欄を埋めてください。",
   "code": "<form><label>予約番号 <input name='code' _____></label><button>保存</button></form>",
   "answer": "required",
   "choices": [
    "required",
    "readonly",
    "disabled",
    "multiple"
   ],
   "explain": "下の実習プレビューに正解を反映し、ブラウザの表示や入力時の挙動を確認しましょう。",
   "kind": "fill",
   "alts": [],
   "labId": "hlab1"
  },
  {
   "id": "hlab2",
   "chapter": 1,
   "title": "数字の入力範囲",
   "prompt": "10を超える件数で保存を押す。 空欄を埋めてください。",
   "code": "<form><label>件数 <input type='number' min='1' _____='10' value='11'></label><button>保存</button></form>",
   "answer": "max",
   "choices": [
    "max",
    "maxlength",
    "size",
    "step"
   ],
   "explain": "下の実習プレビューに正解を反映し、ブラウザの表示や入力時の挙動を確認しましょう。",
   "kind": "fill",
   "alts": [],
   "labId": "hlab2"
  },
  {
   "id": "hlab3",
   "chapter": 1,
   "title": "入力文字数の上限",
   "prompt": "5文字以上入力して上限を確認する。 空欄を埋めてください。",
   "code": "<label>予約番号 <input type='text' _____='4' placeholder='4文字まで'></label>",
   "answer": "maxlength",
   "choices": [
    "maxlength",
    "max",
    "min",
    "size"
   ],
   "explain": "下の実習プレビューに正解を反映し、ブラウザの表示や入力時の挙動を確認しましょう。",
   "kind": "fill",
   "alts": [],
   "labId": "hlab3"
  },
  {
   "id": "hlab4",
   "chapter": 1,
   "title": "年月フィールド",
   "prompt": "年月専用入力を使ってみる。 空欄を埋めてください。",
   "code": "<label>対象月 <input type='_____' name='month'></label>",
   "answer": "month",
   "choices": [
    "month",
    "date",
    "number",
    "year"
   ],
   "explain": "下の実習プレビューに正解を反映し、ブラウザの表示や入力時の挙動を確認しましょう。",
   "kind": "fill",
   "alts": [],
   "labId": "hlab4"
  },
  {
   "id": "hlab5",
   "chapter": 1,
   "title": "コンボボックスの候補",
   "prompt": "担当者Aの選択肢を追加する。 空欄を埋めてください。",
   "code": "<select name='staff'><option value=''>選択してください</option><_____ value='1'>担当者A</_____></select>",
   "answer": "option",
   "choices": [
    "option",
    "input",
    "select",
    "label"
   ],
   "explain": "下の実習プレビューに正解を反映し、ブラウザの表示や入力時の挙動を確認しましょう。",
   "kind": "fill",
   "alts": [],
   "labId": "hlab5"
  },
  {
   "id": "hlab6",
   "chapter": 1,
   "title": "複数選択コンボ",
   "prompt": "複数選択できるようにする。 空欄を埋めてください。",
   "code": "<select name='staff' _____ size='3'><option>A</option><option>B</option><option>C</option></select>",
   "answer": "multiple",
   "choices": [
    "multiple",
    "required",
    "disabled",
    "readonly"
   ],
   "explain": "下の実習プレビューに正解を反映し、ブラウザの表示や入力時の挙動を確認しましょう。",
   "kind": "fill",
   "alts": [],
   "labId": "hlab6"
  },
  {
   "id": "hlab7",
   "chapter": 1,
   "title": "初期選択",
   "prompt": "最初からBが選ばれるようにする。 空欄を埋めてください。",
   "code": "<select><option>A</option><option _____>B</option></select>",
   "answer": "selected",
   "choices": [
    "selected",
    "checked",
    "active",
    "default"
   ],
   "explain": "下の実習プレビューに正解を反映し、ブラウザの表示や入力時の挙動を確認しましょう。",
   "kind": "fill",
   "alts": [],
   "labId": "hlab7"
  },
  {
   "id": "hlab8",
   "chapter": 1,
   "title": "チェックの初期状態",
   "prompt": "初期状態でチェックを付ける。 空欄を埋めてください。",
   "code": "<label><input type='checkbox' _____> 有効</label>",
   "answer": "checked",
   "choices": [
    "checked",
    "selected",
    "required",
    "multiple"
   ],
   "explain": "下の実習プレビューに正解を反映し、ブラウザの表示や入力時の挙動を確認しましょう。",
   "kind": "fill",
   "alts": [],
   "labId": "hlab8"
  },
  {
   "id": "hlab9",
   "chapter": 1,
   "title": "ラベルと入力欄",
   "prompt": "ラベルを押すと入力欄にフォーカスさせる。 空欄を埋めてください。",
   "code": "<label _____='code'>予約番号（ここを押す）</label><input id='code'>",
   "answer": "for",
   "choices": [
    "for",
    "name",
    "id",
    "target"
   ],
   "explain": "下の実習プレビューに正解を反映し、ブラウザの表示や入力時の挙動を確認しましょう。",
   "kind": "fill",
   "alts": [],
   "labId": "hlab9"
  },
  {
   "id": "hlab10",
   "chapter": 1,
   "title": "読み取り専用",
   "prompt": "値は表示したまま編集を禁止する。 空欄を埋めてください。",
   "code": "<label>変更不可 <input value='A001' _____></label>",
   "answer": "readonly",
   "choices": [
    "readonly",
    "required",
    "multiple",
    "selected"
   ],
   "explain": "下の実習プレビューに正解を反映し、ブラウザの表示や入力時の挙動を確認しましょう。",
   "kind": "fill",
   "alts": [],
   "labId": "hlab10"
  },
  {
   "id": "hlab11",
   "chapter": 1,
   "title": "ボタンの無効化",
   "prompt": "保存ボタンを操作できなくする。 空欄を埋めてください。",
   "code": "<button _____>保存</button>",
   "answer": "disabled",
   "choices": [
    "disabled",
    "readonly",
    "required",
    "checked"
   ],
   "explain": "下の実習プレビューに正解を反映し、ブラウザの表示や入力時の挙動を確認しましょう。",
   "kind": "fill",
   "alts": [],
   "labId": "hlab11"
  },
  {
   "id": "hlab12",
   "chapter": 1,
   "title": "ファイル選択",
   "prompt": "Excelファイル選択のヒントを指定する。ファイルは送信しない。 空欄を埋めてください。",
   "code": "<label>Excel <input type='file' _____='.xlsx'></label>",
   "answer": "accept",
   "choices": [
    "accept",
    "pattern",
    "maxlength",
    "type"
   ],
   "explain": "下の実習プレビューに正解を反映し、ブラウザの表示や入力時の挙動を確認しましょう。",
   "kind": "fill",
   "alts": [],
   "labId": "hlab12"
  },
  {
   "id": "hlab13",
   "chapter": 1,
   "title": "パターンによる検証",
   "prompt": "小文字と英大文字3文字で検証を比較する。 空欄を埋めてください。",
   "code": "<form><label>英大文字3桁 <input _____='[A-Z]{3}' value='abc'></label><button>検証</button></form>",
   "answer": "pattern",
   "choices": [
    "pattern",
    "maxlength",
    "inputmode",
    "accept"
   ],
   "explain": "下の実習プレビューに正解を反映し、ブラウザの表示や入力時の挙動を確認しましょう。",
   "kind": "fill",
   "alts": [],
   "labId": "hlab13"
  },
  {
   "id": "hlab14",
   "chapter": 2,
   "title": "フォームのグループ",
   "prompt": "関連項目を枠と見出しでグループ化する。 空欄を埋めてください。",
   "code": "<_____><legend>検索条件</legend><label>開始月 <input type='month'></label><label>終了月 <input type='month'></label></_____>",
   "answer": "fieldset",
   "choices": [
    "fieldset",
    "section",
    "form",
    "div"
   ],
   "explain": "下の実習プレビューに正解を反映し、ブラウザの表示や入力時の挙動を確認しましょう。",
   "kind": "fill",
   "alts": [],
   "labId": "hlab14"
  },
  {
   "id": "hlab15",
   "chapter": 2,
   "title": "表の列見出し",
   "prompt": "予約番号の列見出しを作る。 空欄を埋めてください。",
   "code": "<table><thead><tr><_____ scope='col'>予約番号</_____><th>担当者</th></tr></thead><tbody><tr><td>A001</td><td>田中</td></tr></tbody></table>",
   "answer": "th",
   "choices": [
    "th",
    "td",
    "tr",
    "caption"
   ],
   "explain": "下の実習プレビューに正解を反映し、ブラウザの表示や入力時の挙動を確認しましょう。",
   "kind": "fill",
   "alts": [],
   "labId": "hlab15"
  },
  {
   "id": "hlab16",
   "chapter": 2,
   "title": "表のセル結合",
   "prompt": "見出しを2列にまたがらせる。 空欄を埋めてください。",
   "code": "<table><tr><th _____='2'>予約情報</th></tr><tr><td>A001</td><td>田中</td></tr></table>",
   "answer": "colspan",
   "choices": [
    "colspan",
    "rowspan",
    "span",
    "columns"
   ],
   "explain": "下の実習プレビューに正解を反映し、ブラウザの表示や入力時の挙動を確認しましょう。",
   "kind": "fill",
   "alts": [],
   "labId": "hlab16"
  },
  {
   "id": "hlab17",
   "chapter": 2,
   "title": "リストを折りたたむ",
   "prompt": "詳細情報を開閉する見出しを付ける。 空欄を埋めてください。",
   "code": "<details><_____>詳細情報</_____><p>予約番号 A001</p></details>",
   "answer": "summary",
   "choices": [
    "summary",
    "legend",
    "label",
    "caption"
   ],
   "explain": "下の実習プレビューに正解を反映し、ブラウザの表示や入力時の挙動を確認しましょう。",
   "kind": "fill",
   "alts": [],
   "labId": "hlab17"
  },
  {
   "id": "hlab18",
   "chapter": 2,
   "title": "画像の代替テキスト",
   "prompt": "画像の代替テキストを設定する。見た目は通常変わらない。 空欄を埋めてください。",
   "code": "<img src='data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 width=%22120%22 height=%2260%22%3E%3Crect width=%22120%22 height=%2260%22 fill=%22%2375dab5%22/%3E%3C/svg%3E' _____='予約状況のイメージ'>",
   "answer": "alt",
   "choices": [
    "alt",
    "title",
    "label",
    "name"
   ],
   "explain": "下の実習プレビューに正解を反映し、ブラウザの表示や入力時の挙動を確認しましょう。",
   "kind": "fill",
   "alts": [],
   "labId": "hlab18"
  },
  {
   "id": "hlab19",
   "chapter": 2,
   "title": "入力候補のdatalist",
   "prompt": "入力欄に候補を紐づける。 空欄を埋めてください。",
   "code": "<input _____='cities' placeholder='都市名'><datalist id='cities'><option value='東京'><option value='千葉'></datalist>",
   "answer": "list",
   "choices": [
    "list",
    "name",
    "for",
    "select"
   ],
   "explain": "下の実習プレビューに正解を反映し、ブラウザの表示や入力時の挙動を確認しましょう。",
   "kind": "fill",
   "alts": [],
   "labId": "hlab19"
  },
  {
   "id": "hlab20",
   "chapter": 2,
   "title": "フォームのリセット",
   "prompt": "入力を書き換えてから初期値へ戻す。 空欄を埋めてください。",
   "code": "<form><input value='初期値'><button type='_____'>初期値に戻す</button></form>",
   "answer": "reset",
   "choices": [
    "reset",
    "submit",
    "button",
    "clear"
   ],
   "explain": "下の実習プレビューに正解を反映し、ブラウザの表示や入力時の挙動を確認しましょう。",
   "kind": "fill",
   "alts": [],
   "labId": "hlab20"
  }
 ]
};
