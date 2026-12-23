window.PYTHON_CHAPTERS={"1":["Pythonの環境",1],"2":["コーディング規約",2],"3":["Pythonの言語仕様",7],"4":["Pythonのクラス",3],"5":["型ヒント",2],"6":["テキストの処理",4],"8":["日付と時刻",2],"9":["データ型とアルゴリズム",5],"10":["OS・ランタイム",2],"11":["ファイルとディレクトリ",2],"13":["データフォーマット",2],"14":["インターネット",2],"16":["テスト",3],"17":["デバッグ",2],"18":["暗号関連",1]};
window.PYTHON_QUESTIONS=[
 {
  "id": "p1",
  "chapter": 1,
  "title": "仮想環境",
  "prompt": "標準ライブラリを使って .venv を作るコマンドは？",
  "answer": "python -m venv .venv",
  "choices": [
   "python -m venv .venv",
   "pip venv .venv",
   "python -m pip .venv",
   "python -m virtual .venv"
  ],
  "explain": "プロジェクトごとに依存ライブラリのバージョンを分ける仕組みです。python -m は今選択しているPythonでモジュールを起動し、venv は .venv ディレクトリに専用環境を作ります。作成後は環境を有効化するか、その中のPythonを直接使います。グローバル環境へのインストールと混ぜないようにしましょう。",
  "code": "",
  "kind": "knowledge",
  "alts": [],
  "example": "# Windows PowerShell\npython -m venv .venv\n.\\.venv\\Scripts\\Activate.ps1\n# WSL / Linux\nsource .venv/bin/activate"
 },
 {
  "id": "p2",
  "chapter": 1,
  "title": "pip",
  "prompt": "インストール済みパッケージを requirements 形式で表示するコマンドは？",
  "answer": "pip freeze",
  "choices": [
   "pip freeze",
   "pip install",
   "pip show",
   "pip check"
  ],
  "explain": "freeze は現在の環境に入っている配布パッケージを name==version 形式などで出力します。リダイレクトで保存し、別環境で pip install -r を使えば依存を再現できます。ただしOS差や間接依存もあり、完全な再現を保証するロックファイルとは異なります。",
  "code": "",
  "kind": "knowledge",
  "alts": [],
  "example": "python -m pip freeze > requirements.txt\npython -m pip install -r requirements.txt"
 },
 {
  "id": "p3",
  "chapter": 1,
  "title": "モジュール起動",
  "prompt": "パッケージ内のモジュールを検索してスクリプトとして実行するオプションは？",
  "answer": "-m",
  "choices": [
   "-m",
   "-c",
   "-i",
   "-V"
  ],
  "explain": "python -m はファイルパスではなくモジュール名を指定し、そのモジュールを __main__ として実行します。python -m pip なら選んだPythonに対応するpipを使えます。python -c は直接コード文字列を実行する別のオプションです。",
  "code": "",
  "kind": "knowledge",
  "alts": [],
  "example": "python -m pip --version\npython -m unittest"
 },
 {
  "id": "p4",
  "chapter": 2,
  "title": "PEP 8",
  "prompt": "通常の関数名として推奨されるのは？",
  "answer": "get_user_name",
  "choices": [
   "get_user_name",
   "GetUserName",
   "GET_USER_NAME",
   "getUserName"
  ],
  "explain": "snake_case は単語を小文字とアンダースコアでつなぎます。get_user_name なら処理が動詞から始まり意味も読みやすくなります。クラスは UserProfile、定数は MAX_RETRIES のように区別するとコードレビューで役割が伝わります。",
  "code": "",
  "kind": "knowledge",
  "alts": [],
  "example": "def get_user_name(user):\n    return user.name\n\nclass UserProfile:\n    pass\n\nMAX_RETRIES = 3"
 },
 {
  "id": "p5",
  "chapter": 2,
  "title": "PEP 8",
  "prompt": "通常のインデントとして推奨される空白の数は？",
  "answer": "4",
  "choices": [
   "4",
   "2",
   "3",
   "8"
  ],
  "explain": "Pythonはインデントでブロックの範囲を決めます。PEP 8では1段にスペース4個を推奨します。ifや関数の内部を同じ深さに揃えます。タブとスペースを混在させると TabError や意図しない構造につながります。",
  "code": "",
  "kind": "knowledge",
  "alts": [],
  "example": "def greet(name):\n    if name:\n        return f'Hello {name}'\n    return 'Hello'"
 },
 {
  "id": "p6",
  "chapter": 2,
  "title": "import",
  "prompt": "PEP 8 の import のグループ順は？",
  "answer": "標準 → サードパーティ → ローカル",
  "choices": [
   "標準 → サードパーティ → ローカル",
   "ローカル → 標準 → サードパーティ",
   "サードパーティ → ローカル → 標準",
   "アルファベット順のみ"
  ],
  "explain": "importは標準ライブラリ、外部パッケージ、自作モジュールの順に並べ、各グループを空行で分けます。どこから依存しているかが読み取りやすくなります。isortやRuff等でチームの設定に合わせて整形できます。",
  "code": "",
  "kind": "knowledge",
  "alts": [],
  "example": "import json\nfrom pathlib import Path\n\nimport django\n\nfrom . import services"
 },
 {
  "id": "p7",
  "chapter": 2,
  "title": "Zen",
  "prompt": "PythonのZenを表示するコードは？",
  "answer": "import this",
  "choices": [
   "import this",
   "import zen",
   "from pep import zen",
   "help(zen)"
  ],
  "explain": "import this はPythonの設計思想を紹介する短い文章を表示します。例えば読みやすさや明示的な設計を重視する考え方があります。暗記というより、複雑な内包表記や例外処理を読みやすく直す際の判断材料にしましょう。",
  "code": "",
  "kind": "knowledge",
  "alts": [],
  "example": "import this"
 },
 {
  "id": "p8",
  "chapter": 2,
  "title": "None 比較",
  "prompt": "Noneとの同一性を調べる推奨の書き方は？",
  "answer": "x is None",
  "choices": [
   "x is None",
   "x = None",
   "x in None",
   "x is \"None\""
  ],
  "explain": "None は値がないことを表す単一のオブジェクトです。is は同一オブジェクトか、== は値が等しいかを調べます。None判定は is None と書くことで、0や空文字などの有効な値を誤って未入力扱いすることを防げます。",
  "code": "",
  "kind": "knowledge",
  "alts": [],
  "example": "count = 0\nif count is None:\n    print('未入力')\nelse:\n    print(count)  # 0"
 },
 {
  "id": "p9",
  "chapter": 2,
  "title": "行長",
  "prompt": "PEP 8 の通常コードの推奨最大行長は？",
  "answer": "79文字",
  "choices": [
   "79文字",
   "50文字",
   "100文字",
   "120文字"
  ],
  "explain": "PEP 8の通常コードの行長の目安は79文字です。ただしチーム合意によって異なる長さを設定できます。括弧の中で行を分けると長い関数呼び出しを読みやすくできます。Blackの既定88文字など、実際にはプロジェクト設定を優先します。",
  "code": "",
  "kind": "knowledge",
  "alts": [],
  "example": "result = calculate_total(\n    price=1000,\n    quantity=3,\n)"
 },
 {
  "id": "p10",
  "chapter": 3,
  "title": "デフォルト引数",
  "prompt": "次のコードの実行結果は？",
  "answer": "[1]\n[1, 2]",
  "choices": [
   "[1]\n[1, 2]",
   "[1]\n[2]",
   "[1, 2]\n[1, 2]",
   "TypeError"
  ],
  "explain": "def を実行した時点で [] が1回だけ作られ、関数のデフォルト値として保存されます。f(1)で同じリストに1を追加し、f(2)でもそのリストへ2を追加します。毎回新しいリストが欲しいなら a=None にして関数内で作ります。",
  "code": "def f(x, a=[]):\n    a.append(x)\n    return a\nprint(f(1))\nprint(f(2))",
  "kind": "output",
  "alts": [],
  "example": "def f(x, a=None):\n    if a is None:\n        a = []\n    a.append(x)\n    return a\nprint(f(1))  # [1]\nprint(f(2))  # [2]"
 },
 {
  "id": "p11",
  "chapter": 3,
  "title": "デフォルト引数の評価",
  "prompt": "次のコードの実行結果は？",
  "answer": "3",
  "choices": [
   "3",
   "8",
   "None",
   "NameError"
  ],
  "explain": "関数を定義した時点で x=n の右辺が評価され、当時の3が保存されます。その後 n=8 と名前を付け替えても、保存されたデフォルト値は変わりません。呼び出し時の値を使いたい場合は関数内で n を参照します。",
  "code": "n = 3\ndef f(x=n):\n    return x\nn = 8\nprint(f())",
  "kind": "output",
  "alts": [],
  "example": "n = 3\ndef f(x=n):\n    return x\nn = 8\nprint(f())"
 },
 {
  "id": "p12",
  "chapter": 3,
  "title": "キーワード引数",
  "prompt": "次のコードの実行結果は？",
  "answer": "12",
  "choices": [
   "12",
   "6",
   "7",
   "TypeError"
  ],
  "explain": "* の後に宣言した b はキーワード専用です。f(3,b=4)では a=3、b=4 となり、掛け算で12を返します。f(3,4)はTypeErrorになります。オプションの意味が呼び出し側で明確になるため、設定用引数に便利です。",
  "code": "def f(a, *, b=2):\n    return a * b\nprint(f(3, b=4))",
  "kind": "output",
  "alts": [],
  "example": "def f(a, *, b=2):\n    return a * b\nprint(f(3, b=4))"
 },
 {
  "id": "p13",
  "chapter": 3,
  "title": "位置専用引数",
  "prompt": "次のコードの実行結果は？",
  "answer": "8",
  "choices": [
   "8",
   "15",
   "3",
   "TypeError"
  ],
  "explain": "/ より前の a は位置専用引数なので、f(a=3,b=5)とは書けません。bは通常の引数で位置でもキーワードでも渡せます。今回 a=3、b=5 なので8です。公開APIの引数名変更を柔軟にする用途もあります。",
  "code": "def f(a, /, b):\n    return a+b\nprint(f(3, b=5))",
  "kind": "output",
  "alts": [],
  "example": "def f(a, /, b):\n    return a+b\nprint(f(3, b=5))"
 },
 {
  "id": "p14",
  "chapter": 3,
  "title": "可変長引数",
  "prompt": "次のコードの実行結果は？",
  "answer": "(1, 2) {'x': 3}",
  "choices": [
   "(1, 2) {'x': 3}",
   "[1, 2] {'x': 3}",
   "(1, 2, 3) {}",
   "TypeError"
  ],
  "explain": "*args は余分な位置引数をタプルに、**kwargs は余分なキーワード引数を辞書にまとめます。f(1,2,x=3)では args=(1,2)、kwargs={'x':3}です。デコレータで元関数へ任意の引数を渡すときも使います。",
  "code": "def f(*args, **kwargs):\n    print(args, kwargs)\nf(1, 2, x=3)",
  "kind": "output",
  "alts": [],
  "example": "def f(*args, **kwargs):\n    print(args, kwargs)\nf(1, 2, x=3)"
 },
 {
  "id": "p15",
  "chapter": 3,
  "title": "クロージャ",
  "prompt": "次のコードの実行結果は？",
  "answer": "9",
  "choices": [
   "9",
   "4",
   "5",
   "NameError"
  ],
  "explain": "outer(5)を呼ぶと x=5 を参照する inner 関数が返されます。outer の処理終了後も inner は外側の変数を保持します。f(4)で y=4 が入り5+4=9となります。設定済みの処理を作る関数やデコレータの基礎です。",
  "code": "def outer(x):\n    def inner(y):\n        return x+y\n    return inner\nf = outer(5)\nprint(f(4))",
  "kind": "output",
  "alts": [],
  "example": "def outer(x):\n    def inner(y):\n        return x+y\n    return inner\nf = outer(5)\nprint(f(4))"
 },
 {
  "id": "p16",
  "chapter": 3,
  "title": "nonlocal",
  "prompt": "次のコードの実行結果は？",
  "answer": "3",
  "choices": [
   "3",
   "1",
   "2",
   "UnboundLocalError"
  ],
  "explain": "g 内の nonlocal x は一番近い外側の関数スコープにある x を指します。x+=2 で外の1が3に変わり、fのreturnは3です。nonlocal を付けずに代入するとローカル変数扱いになり、ここでは UnboundLocalError です。",
  "code": "def f():\n    x=1\n    def g():\n        nonlocal x\n        x+=2\n    g()\n    return x\nprint(f())",
  "kind": "output",
  "alts": [],
  "example": "def f():\n    x=1\n    def g():\n        nonlocal x\n        x+=2\n    g()\n    return x\nprint(f())"
 },
 {
  "id": "p17",
  "chapter": 3,
  "title": "ジェネレータ",
  "prompt": "次のコードの実行結果は？",
  "answer": "3\n[7]",
  "choices": [
   "3\n[7]",
   "3\n[3, 7]",
   "7\n[]",
   "[3, 7]"
  ],
  "explain": "yield を含む関数は呼んだだけでは本体を実行せず、ジェネレータを返します。next(x)で最初の3を返して停止し、list(x)で次のyieldから再開して7を集めます。大きなデータを一度に保持せず順に処理できます。",
  "code": "def g():\n    yield 3\n    yield 7\nx=g()\nprint(next(x))\nprint(list(x))",
  "kind": "output",
  "alts": [],
  "example": "def g():\n    yield 3\n    yield 7\nx=g()\nprint(next(x))\nprint(list(x))"
 },
 {
  "id": "p18",
  "chapter": 3,
  "title": "ジェネレータ式",
  "prompt": "次のコードの実行結果は？",
  "answer": "[0, 1, 4]\n[]",
  "choices": [
   "[0, 1, 4]\n[]",
   "[0, 1, 4]\n[0, 1, 4]",
   "[0, 1, 4]\nNone",
   "[]\n[]"
  ],
  "explain": "ジェネレータ式は要素を必要になった時に作ります。最初のlist(g)が0,1,4をすべて消費し、2回目には残りがありません。繰り返し使いたいならリストへ保存するか、ジェネレータを作り直します。",
  "code": "g = (x*x for x in range(3))\nprint(list(g))\nprint(list(g))",
  "kind": "output",
  "alts": [],
  "example": "g = (x*x for x in range(3))\nprint(list(g))\nprint(list(g))"
 },
 {
  "id": "p19",
  "chapter": 3,
  "title": "例外と finally",
  "prompt": "次のコードの実行結果は？",
  "answer": "try\nexcept\nfinally",
  "choices": [
   "try\nexcept\nfinally",
   "try\nfinally",
   "try\nexcept",
   "except\nfinally"
  ],
  "explain": "tryで文字を出力した後にValueErrorを送出すると、その後のtry内処理は飛ばされ、一致するexceptへ移ります。続いてfinallyが実行されます。finallyは正常終了でも例外でも原則実行されるため、資源の後始末に使います。",
  "code": "try:\n    print(\"try\")\n    raise ValueError()\nexcept ValueError:\n    print(\"except\")\nfinally:\n    print(\"finally\")",
  "kind": "output",
  "alts": [],
  "example": "try:\n    print(\"try\")\n    raise ValueError()\nexcept ValueError:\n    print(\"except\")\nfinally:\n    print(\"finally\")"
 },
 {
  "id": "p20",
  "chapter": 3,
  "title": "try else",
  "prompt": "次のコードの実行結果は？",
  "answer": "5\nend",
  "choices": [
   "5\nend",
   "5",
   "end",
   "error\nend"
  ],
  "explain": "10//2 は5となり例外が起きないため except は実行されず、elseで5を表示します。最後にfinallyが実行されendを表示します。成功後の処理をelseに分けると、捕まえる例外の範囲を狭くできます。",
  "code": "try:\n    x=10//2\nexcept ZeroDivisionError:\n    print(\"error\")\nelse:\n    print(x)\nfinally:\n    print(\"end\")",
  "kind": "output",
  "alts": [],
  "example": "try:\n    x=10//2\nexcept ZeroDivisionError:\n    print(\"error\")\nelse:\n    print(x)\nfinally:\n    print(\"end\")"
 },
 {
  "id": "p21",
  "chapter": 3,
  "title": "例外連鎖",
  "prompt": "次のコードの実行結果は？",
  "answer": "ValueError",
  "choices": [
   "ValueError",
   "RuntimeError",
   "NoneType",
   "TypeError"
  ],
  "explain": "int('x') が ValueError を起こし、内側のexceptで RuntimeError を新たに発生させます。from e は元の原因を明示し、外側で捕まえた RuntimeError の __cause__ にValueErrorが入ります。業務エラーへ変換しても原因を失わない書き方です。",
  "code": "try:\n    try:\n        int(\"x\")\n    except ValueError as e:\n        raise RuntimeError(\"bad\") from e\nexcept RuntimeError as e:\n    print(type(e.__cause__).__name__)",
  "kind": "output",
  "alts": [],
  "example": "try:\n    try:\n        int(\"x\")\n    except ValueError as e:\n        raise RuntimeError(\"bad\") from e\nexcept RuntimeError as e:\n    print(type(e.__cause__).__name__)"
 },
 {
  "id": "p22",
  "chapter": 3,
  "title": "デコレータ",
  "prompt": "次のコードの実行結果は？",
  "answer": "10",
  "choices": [
   "10",
   "5",
   "None",
   "TypeError"
  ],
  "explain": "@deco が付くと、定義後に f=deco(f) が実行され、元関数の代わりにwrapが名前fに入ります。f()を呼ぶとwrapが元関数の5を取得し2倍にして10を返します。ログや認証など共通処理を追加する仕組みです。",
  "code": "def deco(f):\n    def wrap():\n        return f()*2\n    return wrap\n@deco\ndef f():\n    return 5\nprint(f())",
  "kind": "output",
  "alts": [],
  "example": "def deco(f):\n    def wrap():\n        return f()*2\n    return wrap\n@deco\ndef f():\n    return 5\nprint(f())"
 },
 {
  "id": "p23",
  "chapter": 3,
  "title": "functools.wraps",
  "prompt": "次のコードの実行結果は？",
  "answer": "hello",
  "choices": [
   "hello",
   "wrapper",
   "deco",
   "f"
  ],
  "explain": "デコレータで関数を包むと、そのままでは名前がwrapperになります。@wraps(f)は元関数の __name__、docstring などを引き継ぎ、__wrapped__ も設定します。ログ、デバッグ、ドキュメント生成で元の関数を判別しやすくなります。",
  "code": "from functools import wraps\ndef deco(f):\n    @wraps(f)\n    def wrapper():\n        return f()\n    return wrapper\n@deco\ndef hello():\n    return 1\nprint(hello.__name__)",
  "kind": "output",
  "alts": [],
  "example": "from functools import wraps\ndef deco(f):\n    @wraps(f)\n    def wrapper():\n        return f()\n    return wrapper\n@deco\ndef hello():\n    return 1\nprint(hello.__name__)"
 },
 {
  "id": "p24",
  "chapter": 3,
  "title": "コンテキストマネージャ",
  "prompt": "次のコードの実行結果は？",
  "answer": "open\n9\nclose",
  "choices": [
   "open\n9\nclose",
   "open\nclose\n9",
   "9\nopen\nclose",
   "open\n9"
  ],
  "explain": "with に入る際、cmは最初のyieldまで実行されopenを表示します。yieldの9がas nに入り、with本体で9を表示します。正常終了時にyieldの後へ進みcloseを表示します。例外時にも後始末したい場合はyieldをtry/finallyで囲みます。",
  "code": "from contextlib import contextmanager\n@contextmanager\ndef cm():\n    print(\"open\")\n    yield 9\n    print(\"close\")\nwith cm() as n:\n    print(n)",
  "kind": "output",
  "alts": [],
  "example": "from contextlib import contextmanager\n@contextmanager\ndef cm():\n    print('open')\n    try:\n        yield 9\n    finally:\n        print('close')\nwith cm() as n:\n    print(n)"
 },
 {
  "id": "p25",
  "chapter": 3,
  "title": "map",
  "prompt": "次のコードの実行結果は？",
  "answer": "[11, 12, 13]",
  "choices": [
   "[11, 12, 13]",
   "[1, 2, 3]",
   "[10, 20, 30]",
   "[11]"
  ],
  "explain": "map(f,[1,2,3])は関数fそのものを受け取り、各値をf(1),f(2),f(3)として処理します。mapはイテレータなのでlist()で取り出すと[11,12,13]です。Pythonの内包表記 [f(x) for x in values] と比較すると理解しやすいです。",
  "code": "def f(x):\n    return x+10\nprint(list(map(f,[1,2,3])))",
  "kind": "output",
  "alts": [],
  "example": "def f(x):\n    return x + 10\nvalues = [1, 2, 3]\nprint([f(x) for x in values])"
 },
 {
  "id": "p26",
  "chapter": 3,
  "title": "浅いコピー",
  "prompt": "次のコードの実行結果は？",
  "answer": "[[1, 9], [2]]",
  "choices": [
   "[[1, 9], [2]]",
   "[[1], [2]]",
   "[[9], [2]]",
   "[[1, 9], [2, 9]]"
  ],
  "explain": "a.copy()は外側のリストだけを作り直し、内部のリストへの参照は共有します。b[0].append(9)はa[0]と同じオブジェクトを変更するためaも変化します。独立したネスト構造が必要なら copy.deepcopy を検討します。",
  "code": "a=[[1],[2]]\nb=a.copy()\nb[0].append(9)\nprint(a)",
  "kind": "output",
  "alts": [],
  "example": "a=[[1],[2]]\nb=a.copy()\nb[0].append(9)\nprint(a)"
 },
 {
  "id": "p27",
  "chapter": 3,
  "title": "アンパック",
  "prompt": "次のコードの実行結果は？",
  "answer": "0 [1, 2, 3] 4",
  "choices": [
   "0 [1, 2, 3] 4",
   "0 (1, 2, 3) 4",
   "0 [1, 2, 3, 4] 4",
   "1 [2, 3] 4"
  ],
  "explain": "右辺range(5)は0から4です。最初の0がa、最後の4がc、残った1,2,3が*bにリストとして入ります。通常のアンパックは個数を合わせる必要がありますが、*を使うと残りを柔軟に受け取れます。",
  "code": "a, *b, c = range(5)\nprint(a,b,c)",
  "kind": "output",
  "alts": [],
  "example": "a, *b, c = range(5)\nprint(a,b,c)"
 },
 {
  "id": "p28",
  "chapter": 3,
  "title": "内包表記",
  "prompt": "次のコードの実行結果は？",
  "answer": "{1: 1, 3: 9}",
  "choices": [
   "{1: 1, 3: 9}",
   "{0: 0, 2: 4}",
   "{1, 9}",
   "[1, 9]"
  ],
  "explain": "range(4)は0,1,2,3です。if x%2 は余り1のときだけ真なので1と3が選ばれます。各xをキー、x*xを値として辞書に追加するため {1:1,3:9} になります。複雑になったら通常のforに展開しましょう。",
  "code": "print({x: x*x for x in range(4) if x%2})",
  "kind": "output",
  "alts": [],
  "example": "print({x: x*x for x in range(4) if x%2})"
 },
 {
  "id": "p29",
  "chapter": 3,
  "title": "スライス",
  "prompt": "次のコードの実行結果は？",
  "answer": "[5, 3, 1]",
  "choices": [
   "[5, 3, 1]",
   "[0, 2, 4]",
   "[4, 2, 0]",
   "[5, 4, 3]"
  ],
  "explain": "スライスは [開始:終了:ステップ] です。開始・終了を省略してステップを-2にすると末尾5から逆方向に2個ずつ進むため5,3,1が選ばれます。終了位置は含まれません。",
  "code": "print([0,1,2,3,4,5][::-2])",
  "kind": "output",
  "alts": [],
  "example": "print([0,1,2,3,4,5][::-2])"
 },
 {
  "id": "p30",
  "chapter": 3,
  "title": "短絡評価",
  "prompt": "次のコードの実行結果は？",
  "answer": "7 3",
  "choices": [
   "7 3",
   "True True",
   "0 ok",
   "7 ok"
  ],
  "explain": "or は左が偽なら右を返し、and は左が真なら右を返します。0 or 7は7、'ok' and 3は3です。両方とも必ずboolを返すわけではありません。0を有効な値として扱う場合、orによるデフォルト設定には注意します。",
  "code": "print(0 or 7, \"ok\" and 3)",
  "kind": "output",
  "alts": [],
  "example": "print(0 or 7, \"ok\" and 3)"
 },
 {
  "id": "p31",
  "chapter": 3,
  "title": "辞書のマージ",
  "prompt": "次のコードの実行結果は？",
  "answer": "{'x': 9, 'y': 2, 'z': 3}",
  "choices": [
   "{'x': 9, 'y': 2, 'z': 3}",
   "{'x': 1, 'y': 2, 'z': 3}",
   "{'x': 9, 'z': 3}",
   "TypeError"
  ],
  "explain": "辞書の | はPython 3.9以降のマージ演算子です。aのキー順を基にbの値を追加・上書きし、xは右側9になります。元のa,bは変更されません。|=は左の辞書を更新するため区別します。",
  "code": "a={\"x\":1,\"y\":2}\nb={\"x\":9,\"z\":3}\nprint(a|b)",
  "kind": "output",
  "alts": [],
  "example": "a={\"x\":1,\"y\":2}\nb={\"x\":9,\"z\":3}\nprint(a|b)"
 },
 {
  "id": "p32",
  "chapter": 3,
  "title": "match",
  "prompt": "次のコードの実行結果は？",
  "answer": "4",
  "choices": [
   "4",
   "1",
   "other",
   "(1, 4)"
  ],
  "explain": "match は値の構造をパターンと照合します。タプル(1,4)は先頭1に一致し、残り4が変数nへ束縛されるので4を表示します。case _ はその他すべてに一致する予備分岐です。",
  "code": "x=(1, 4)\nmatch x:\n    case (1, n):\n        print(n)\n    case _:\n        print(\"other\")",
  "kind": "output",
  "alts": [],
  "example": "x=(1, 4)\nmatch x:\n    case (1, n):\n        print(n)\n    case _:\n        print(\"other\")"
 },
 {
  "id": "p33",
  "chapter": 3,
  "title": "filter",
  "prompt": "次の出力になるように空欄 ___ を埋めてください。\n出力：[3, 4]",
  "answer": "filter",
  "choices": [
   "filter",
   "map",
   "zip",
   "enumerate"
  ],
  "explain": "filterは条件関数を各値に適用し、真と評価された元の値だけを返すイテレータです。1,2は条件x>2を満たさず、3,4が残ります。mapは値を変換し、filterは値を選別する点が違います。",
  "code": "print(list(___(lambda x: x>2, [1,2,3,4])))",
  "kind": "fill",
  "alts": [],
  "example": "print(list(filter(lambda x: x>2, [1,2,3,4])))"
 },
 {
  "id": "p34",
  "chapter": 4,
  "title": "継承と super",
  "prompt": "次のコードの実行結果は？",
  "answer": "B\nA",
  "choices": [
   "B\nA",
   "A\nB",
   "A",
   "B"
  ],
  "explain": "B()を生成すると子クラスBの __init__ が呼ばれ、最初にBを表示します。super().__init__() が次にAの初期化を呼びAを表示します。親の初期化は子で上書きすると自動では実行されないため必要なとき明示します。",
  "code": "class A:\n    def __init__(self):\n        print(\"A\")\nclass B(A):\n    def __init__(self):\n        print(\"B\")\n        super().__init__()\nB()",
  "kind": "output",
  "alts": [],
  "example": "class A:\n    def __init__(self):\n        print(\"A\")\nclass B(A):\n    def __init__(self):\n        print(\"B\")\n        super().__init__()\nB()"
 },
 {
  "id": "p35",
  "chapter": 4,
  "title": "オーバーライド",
  "prompt": "次のコードの実行結果は？",
  "answer": "3",
  "choices": [
   "3",
   "1",
   "2",
   "TypeError"
  ],
  "explain": "Bは親Aのfを同じ名前で再定義します。B().f()はBの実装を呼び、super().f()で親の1を取得し2を加えて3を返します。親の他のメソッドはそのまま継承されるため、一部だけ処理を変える実装に便利です。",
  "code": "class A:\n    def f(self):\n        return 1\nclass B(A):\n    def f(self):\n        return super().f()+2\nprint(B().f())",
  "kind": "output",
  "alts": [],
  "example": "class Base:\n    def validate(self):\n        return True\n    def save(self):\n        return self.validate()\nclass Child(Base):\n    def validate(self):\n        return False\nprint(Child().save())  # False"
 },
 {
  "id": "p36",
  "chapter": 4,
  "title": "クラス変数",
  "prompt": "次のコードの実行結果は？",
  "answer": "9 1 1",
  "choices": [
   "9 1 1",
   "9 9 9",
   "1 1 1",
   "9 9 1"
  ],
  "explain": "クラスAのxは共有属性です。a.x=9は通常a専用のインスタンス属性を作り、A.xを変更しません。b.xは自身に値がないのでA.xの1を参照します。クラス属性を変更するにはA.x=...とします。",
  "code": "class A:\n    x=1\na=A(); b=A()\na.x=9\nprint(a.x,b.x,A.x)",
  "kind": "output",
  "alts": [],
  "example": "class A:\n    x=1\na=A(); b=A()\na.x=9\nprint(a.x,b.x,A.x)"
 },
 {
  "id": "p37",
  "chapter": 4,
  "title": "property",
  "prompt": "次のコードの実行結果は？",
  "answer": "6",
  "choices": [
   "6",
   "<property>",
   "None",
   "TypeError"
  ],
  "explain": "@property はメソッドを属性のように参照する仕組みです。A().valueと書くと裏でvalue(self)が実行され6が返ります。括弧は不要です。内部計算や入力制御を保ちながら自然な属性インターフェースを提供できます。",
  "code": "class A:\n    @property\n    def value(self):\n        return 6\nprint(A().value)",
  "kind": "output",
  "alts": [],
  "example": "class A:\n    @property\n    def value(self):\n        return 6\nprint(A().value)"
 },
 {
  "id": "p38",
  "chapter": 4,
  "title": "classmethod",
  "prompt": "次のコードの実行結果は？",
  "answer": "8",
  "choices": [
   "8",
   "3",
   "None",
   "TypeError"
  ],
  "explain": "@classmethod は第一引数にインスタンスselfでなく呼び出したクラスclsを受け取ります。B.f()ではcls=BなのでB.nの8を返します。継承先のクラスを生成する代替コンストラクタなどに向きます。",
  "code": "class A:\n    n=3\n    @classmethod\n    def f(cls):\n        return cls.n\nclass B(A):\n    n=8\nprint(B.f())",
  "kind": "output",
  "alts": [],
  "example": "class A:\n    n=3\n    @classmethod\n    def f(cls):\n        return cls.n\nclass B(A):\n    n=8\nprint(B.f())"
 },
 {
  "id": "p39",
  "chapter": 4,
  "title": "staticmethod",
  "prompt": "次のコードの実行結果は？",
  "answer": "8",
  "choices": [
   "8",
   "4",
   "None",
   "TypeError"
  ],
  "explain": "@staticmethodはselfやclsが自動的に渡されない関数です。A.f(4)ではxに4だけが入り、8を返します。クラスに関連する変換・検証処理で、インスタンスやクラス状態が不要な場合に使えます。",
  "code": "class A:\n    @staticmethod\n    def f(x):\n        return x*2\nprint(A.f(4))",
  "kind": "output",
  "alts": [],
  "example": "class A:\n    @staticmethod\n    def f(x):\n        return x*2\nprint(A.f(4))"
 },
 {
  "id": "p40",
  "chapter": 4,
  "title": "特殊メソッド",
  "prompt": "次のコードの実行結果は？",
  "answer": "4 lab",
  "choices": [
   "4 lab",
   "4 A",
   "0 lab",
   "TypeError"
  ],
  "explain": "len(a)はa.__len__()に対応し、str(a)はa.__str__()に対応します。独自クラスでもこれらを実装するとPython標準の操作に参加できます。__len__は非負の整数、__str__は文字列を返す必要があります。",
  "code": "class A:\n    def __len__(self):\n        return 4\n    def __str__(self):\n        return \"lab\"\na=A()\nprint(len(a),str(a))",
  "kind": "output",
  "alts": [],
  "example": "class A:\n    def __len__(self):\n        return 4\n    def __str__(self):\n        return \"lab\"\na=A()\nprint(len(a),str(a))"
 },
 {
  "id": "p41",
  "chapter": 4,
  "title": "dataclass",
  "prompt": "次のコードの実行結果は？",
  "answer": "A(x=2, y=3)",
  "choices": [
   "A(x=2, y=3)",
   "A(2, 3)",
   "A(x=3, y=2)",
   "TypeError"
  ],
  "explain": "@dataclass は型注釈で指定したフィールドから __init__ や __repr__ 等を作ります。A(2)はx=2、既定のy=3を持ち、表示はA(x=2,y=3)の形式です。データ保持用クラスの定型コードを減らせます。",
  "code": "from dataclasses import dataclass\n@dataclass\nclass A:\n    x: int\n    y: int=3\nprint(A(2))",
  "kind": "output",
  "alts": [],
  "example": "from dataclasses import dataclass\n@dataclass\nclass A:\n    x: int\n    y: int=3\nprint(A(2))"
 },
 {
  "id": "p42",
  "chapter": 4,
  "title": "callable",
  "prompt": "次のコードの実行結果は？",
  "answer": "5",
  "choices": [
   "5",
   "4",
   "None",
   "TypeError"
  ],
  "explain": "A()はインスタンスを作り、その直後の(4)が __call__(self,4) を呼び出します。そのため5が返ります。関数だけでなく、呼び出し可能なインスタンスもcallableです。状態を持つ処理を関数のように扱えます。",
  "code": "class A:\n    def __call__(self,x):\n        return x+1\nprint(A()(4))",
  "kind": "output",
  "alts": [],
  "example": "class A:\n    def __call__(self,x):\n        return x+1\nprint(A()(4))"
 },
 {
  "id": "p43",
  "chapter": 5,
  "title": "型ヒント",
  "prompt": "整数リストの現代的な型注釈は？",
  "answer": "list[int]",
  "choices": [
   "list[int]",
   "list(int)",
   "int[list]",
   "list: int"
  ],
  "explain": "list[int] はリストの要素が整数であることを型検査ツールへ伝えます。リストそのものがintという意味ではありません。Pythonは型ヒントだけで実行時に型を強制しないので、外部入力の検証は別途必要です。",
  "code": "",
  "kind": "knowledge",
  "alts": [],
  "example": "def total(values: list[int]) -> int:\n    return sum(values)\nprint(total([1, 2, 3]))  # 6"
 },
 {
  "id": "p44",
  "chapter": 5,
  "title": "型ヒントの挙動",
  "prompt": "次のコードの実行結果は？",
  "answer": "hello",
  "choices": [
   "hello",
   "TypeError",
   "None",
   "int"
  ],
  "explain": "型ヒントは原則としてIDEや静的型検査用の情報です。f('hello')は注釈と異なりますが、この関数は受け取った値をそのまま返すのでhelloが出ます。mypyなどでは指摘できます。実行時の検証にはisinstance等を使います。",
  "code": "def f(x:int)->int:\n    return x\nprint(f(\"hello\"))",
  "kind": "output",
  "alts": [],
  "example": "def f(x:int)->int:\n    return x\nprint(f(\"hello\"))"
 },
 {
  "id": "p45",
  "chapter": 5,
  "title": "Union",
  "prompt": "str または None を許す Python 3.10以降の注釈は？",
  "answer": "str | None",
  "choices": [
   "str | None",
   "str & None",
   "str + None",
   "str(None)"
  ],
  "explain": "str | None は文字列またはNoneのどちらかを表すユニオン型です。Optional[str]と同じ意味です。DBで値が存在しない可能性を型に表せます。Noneがあり得るときは文字列操作の前に分岐します。",
  "code": "",
  "kind": "knowledge",
  "alts": [],
  "example": "def find_name(user_id: int) -> str | None:\n    return '田中' if user_id == 1 else None\nname = find_name(2)\nif name is not None:\n    print(name.upper())"
 },
 {
  "id": "p46",
  "chapter": 5,
  "title": "戻り値",
  "prompt": "戻り値がない関数の注釈として適切なのは？",
  "answer": "-> None",
  "choices": [
   "-> None",
   "-> void",
   "-> null",
   "-> empty"
  ],
  "explain": "戻り値がない関数の注釈は -> None です。returnを省略した関数は実際にNoneを返します。printや保存操作など、処理を行うことが主目的の関数と、値を返す関数を区別できます。",
  "code": "",
  "kind": "knowledge",
  "alts": [],
  "example": "def log_message(message: str) -> None:\n    print(message)\nresult = log_message('OK')\nprint(result)  # None"
 },
 {
  "id": "p47",
  "chapter": 5,
  "title": "辞書の型",
  "prompt": "文字列キーと整数値を持つ辞書の型は？",
  "answer": "dict[str, int]",
  "choices": [
   "dict[str, int]",
   "dict[int, str]",
   "dict(str, int)",
   "dict[str:int]"
  ],
  "explain": "dict[str,int] はキーが文字列で値が整数の辞書を表します。型引数の順序はキー、値です。ネストした辞書なら dict[str,dict[str,int]] のように指定できます。辞書の型注釈は必須キーまでは保証しません。",
  "code": "",
  "kind": "knowledge",
  "alts": [],
  "example": "scores: dict[str, int] = {'田中': 80}\nprint(scores['田中'])  # 80"
 },
 {
  "id": "p48",
  "chapter": 5,
  "title": "任意の型",
  "prompt": "typing で任意の型を表すものは？",
  "answer": "Any",
  "choices": [
   "Any",
   "All",
   "AnyType",
   "Unknown"
  ],
  "explain": "Any は静的型検査でほぼ任意の型とのやり取りを許す特殊な型です。型が不明な外部ライブラリ等との境界に使えますが、濫用すると型検査の効果が薄れます。objectは任意の値を受け取れますが、型を絞らずに任意操作できるわけではありません。",
  "code": "",
  "kind": "knowledge",
  "alts": [],
  "example": "from typing import Any\ndef display(value: Any) -> None:\n    print(value)\ndisplay(123)\ndisplay('abc')"
 },
 {
  "id": "p49",
  "chapter": 6,
  "title": "f文字列",
  "prompt": "次のコードの実行結果は？",
  "answer": "12.35",
  "choices": [
   "12.35",
   "12.34",
   "12.3456",
   "12.3"
  ],
  "explain": "f文字列の {x:.2f} はxを小数点以下2桁の固定小数点表示に変換します。12.3456は表示上12.35になります。元の数値xは変化しません。金額の厳密計算には浮動小数点の性質を考慮しDecimalも検討します。",
  "code": "x=12.3456\nprint(f\"{x:.2f}\")",
  "kind": "output",
  "alts": [],
  "example": "x=12.3456\nprint(f\"{x:.2f}\")"
 },
 {
  "id": "p50",
  "chapter": 6,
  "title": "文字列の分割",
  "prompt": "次のコードの実行結果は？",
  "answer": "['a', 'b,c']",
  "choices": [
   "['a', 'b,c']",
   "['a', 'b', 'c']",
   "['a,b', 'c']",
   "['a,b,c']"
  ],
  "explain": "splitの第2引数maxsplitは分割回数です。1回だけカンマで切るため最初のaと残りb,cの2要素になります。すべて分割するsplit(',')と使い分けます。",
  "code": "print(\"a,b,c\".split(\",\",1))",
  "kind": "output",
  "alts": [],
  "example": "print(\"a,b,c\".split(\",\",1))"
 },
 {
  "id": "p51",
  "chapter": 6,
  "title": "strip",
  "prompt": "次のコードの実行結果は？",
  "answer": "hello",
  "choices": [
   "hello",
   "xyhello",
   "helloxy",
   "xyhelloxy"
  ],
  "explain": "strip('xy')は文字列'xy'そのものではなく、xまたはyという文字集合を両端から繰り返し取り除きます。途中の文字は残ります。決まった接頭辞・接尾辞を取り除くならremoveprefix/removesuffixを使います。",
  "code": "print(\"xyhelloxy\".strip(\"xy\"))",
  "kind": "output",
  "alts": [],
  "example": "print(\"xyhelloxy\".strip(\"xy\"))"
 },
 {
  "id": "p52",
  "chapter": 6,
  "title": "endswith（末尾一致）",
  "prompt": "次のコードの実行結果は？",
  "answer": "True",
  "choices": [
   "True",
   "False",
   "csv",
   "TypeError"
  ],
  "explain": "endswithは末尾が指定文字列に一致するかを真偽値で返します。候補のタプルを渡すとどれかに一致すればTrueです。report.csvは.csvで終わるのでTrueです。startswithも同じ形式で先頭を判定できます。",
  "code": "print(\"report.csv\".endswith((\".csv\",\".txt\")))",
  "kind": "output",
  "alts": [],
  "example": "print(\"report.csv\".endswith((\".csv\",\".txt\")))"
 },
 {
  "id": "p53",
  "chapter": 6,
  "title": "正規表現 search",
  "prompt": "次のコードの実行結果は？",
  "answer": "123",
  "choices": [
   "123",
   "id=123",
   "1",
   "None"
  ],
  "explain": "re.searchは文字列の途中も含めて最初の一致を探します。\\d+は数字1文字以上を表し、id=123では123に一致します。戻り値はMatchまたはNoneです。group()を呼ぶ前に一致の有無を確認しましょう。",
  "code": "import re\nm=re.search(r\"\\d+\",\"id=123\")\nprint(m.group())",
  "kind": "output",
  "alts": [],
  "example": "import re\nm=re.search(r\"\\d+\",\"id=123\")\nprint(m.group())"
 },
 {
  "id": "p54",
  "chapter": 6,
  "title": "正規表現 match",
  "prompt": "次のコードの実行結果は？",
  "answer": "None",
  "choices": [
   "None",
   "123",
   "True",
   "id"
  ],
  "explain": "re.matchは文字列の先頭から照合します。id=123の先頭はiで数字ではないためNoneです。途中にある123を探すならsearch、全体が数字か検証するならfullmatchを使います。",
  "code": "import re\nprint(re.match(r\"\\d+\",\"id=123\"))",
  "kind": "output",
  "alts": [],
  "example": "import re\nprint(re.match(r\"\\d+\",\"id=123\"))"
 },
 {
  "id": "p55",
  "chapter": 6,
  "title": "名前付きグループ",
  "prompt": "次のコードの実行結果は？",
  "answer": "42",
  "choices": [
   "42",
   "x42",
   "id",
   "IndexError"
  ],
  "explain": "(?P<id>...)は捕捉グループにidという名前を付けます。x42の42を捕捉し、m.group('id')でその値を取得できます。複数項目を取り出す正規表現で、番号より読みやすくなります。",
  "code": "import re\nm=re.search(r\"(?P<id>\\d+)\",\"x42\")\nprint(m.group(\"id\"))",
  "kind": "output",
  "alts": [],
  "example": "import re\nm=re.search(r\"(?P<id>\\d+)\",\"x42\")\nprint(m.group(\"id\"))"
 },
 {
  "id": "p56",
  "chapter": 6,
  "title": "findall",
  "prompt": "次のコードの実行結果は？",
  "answer": "['12', '3']",
  "choices": [
   "['12', '3']",
   "[12, 3]",
   "['1', '2', '3']",
   "12"
  ],
  "explain": "findallは重ならない一致を全件返します。a12b3では連続する数字のまとまり12と3が対象なので['12','3']になります。戻り値は文字列のリストですが、捕捉グループの数によって形が変わります。",
  "code": "import re\nprint(re.findall(r\"\\d+\",\"a12b3\"))",
  "kind": "output",
  "alts": [],
  "example": "import re\nprint(re.findall(r\"\\d+\",\"a12b3\"))"
 },
 {
  "id": "p57",
  "chapter": 6,
  "title": "re.sub",
  "prompt": "次のコードの実行結果は？",
  "answer": "a#b#",
  "choices": [
   "a#b#",
   "a# #b#",
   "a12b3",
   "a##b#"
  ],
  "explain": "re.sub(パターン,置換,対象)は一致部分を置き換えた文字列を返します。\\d+は数字が連続する範囲をまとめるため12と3がそれぞれ#になりa#b#です。元の文字列は変わりません。",
  "code": "import re\nprint(re.sub(r\"\\d+\",\"#\",\"a12b3\"))",
  "kind": "output",
  "alts": [],
  "example": "import re\nprint(re.sub(r\"\\d+\",\"#\",\"a12b3\"))"
 },
 {
  "id": "p58",
  "chapter": 6,
  "title": "Unicode正規化",
  "prompt": "次のコードの実行結果は？",
  "answer": "AB12",
  "choices": [
   "AB12",
   "ＡＢ１２",
   "ab12",
   "AB１２"
  ],
  "explain": "unicodedata.normalize('NFKC',値)は互換文字を標準的な表現へ変換し、全角英数字なども半角化します。検索や入力揺れ対策に有用ですが、意味のある表記差も失われる場合があるため保存データへの適用は慎重にします。",
  "code": "import unicodedata as u\nprint(u.normalize(\"NFKC\",\"ＡＢ１２\"))",
  "kind": "output",
  "alts": [],
  "example": "import unicodedata as u\nprint(u.normalize(\"NFKC\",\"ＡＢ１２\"))"
 },
 {
  "id": "p59",
  "chapter": 6,
  "title": "encode",
  "prompt": "次のコードの実行結果は？",
  "answer": "e38182",
  "choices": [
   "e38182",
   "3042",
   "82a0",
   "0061"
  ],
  "explain": "encodeはstrをbytesへ変換します。UTF-8の「あ」はe3,81,82の3バイトなのでhex()でe38182になります。逆はbytes.decode('utf-8')です。CSVやHTTPで文字化けを防ぐには読み書き側の文字コードを揃えます。",
  "code": "print(\"あ\".encode(\"utf-8\").hex())",
  "kind": "output",
  "alts": [],
  "example": "print(\"あ\".encode(\"utf-8\").hex())"
 },
 {
  "id": "p60",
  "chapter": 6,
  "title": "join",
  "prompt": "次の出力になるように空欄 ___ を埋めてください。\n出力：a-b-c",
  "answer": "join",
  "choices": [
   "join",
   "split",
   "format",
   "replace"
  ],
  "explain": "区切り文字.join(イテラブル)は文字列の要素を連結します。'-'.join(['a','b','c'])はa-b-cです。joinは区切り文字側のメソッドで、整数は先にstrに変換する必要があります。",
  "code": "print(\"-\".___([\"a\",\"b\",\"c\"]))",
  "kind": "fill",
  "alts": [],
  "example": "print(\"-\".join([\"a\",\"b\",\"c\"]))"
 },
 {
  "id": "p61",
  "chapter": 8,
  "title": "strptime",
  "prompt": "次のコードの実行結果は？",
  "answer": "12 4",
  "choices": [
   "12 4",
   "4 12",
   "2026 12",
   "12 2026"
  ],
  "explain": "datetime.strptime(文字列,書式)で文字列を日時へ解析します。%Yは年、%mは月、%dは日で、区切り文字も一致させます。変換結果のmonth,dayは12,4です。不正な日付や書式ではValueErrorになります。",
  "code": "from datetime import datetime\nd=datetime.strptime(\"2026/12/04\",\"%Y/%m/%d\")\nprint(d.month,d.day)",
  "kind": "output",
  "alts": [],
  "example": "from datetime import datetime\nd=datetime.strptime(\"2026/12/04\",\"%Y/%m/%d\")\nprint(d.month,d.day)"
 },
 {
  "id": "p62",
  "chapter": 8,
  "title": "strftime",
  "prompt": "次のコードの実行結果は？",
  "answer": "2026-12",
  "choices": [
   "2026-12",
   "2026-12-04",
   "26-12",
   "12-2026"
  ],
  "explain": "strftimeはdateやdatetimeを指定書式の文字列へ変換します。%Y-%mは4桁の年と2桁の月を表すため2026-12です。strptimeは逆方向の解析処理です。画面表示とDBの日付型を分けて扱いましょう。",
  "code": "from datetime import date\nprint(date(2026,12,4).strftime(\"%Y-%m\"))",
  "kind": "output",
  "alts": [],
  "example": "from datetime import date\nprint(date(2026,12,4).strftime(\"%Y-%m\"))"
 },
 {
  "id": "p63",
  "chapter": 8,
  "title": "timedelta",
  "prompt": "次のコードの実行結果は？",
  "answer": "30 172830",
  "choices": [
   "30 172830",
   "172830 30",
   "30 30",
   "2 172830"
  ],
  "explain": "timedeltaは日・秒・マイクロ秒に正規化されます。secondsは日数を除いた秒の部分30、total_secondsは2×86400+30=172830を返します。期間全体を秒数にするならtotal_secondsを使います。",
  "code": "from datetime import timedelta\nt=timedelta(days=2,seconds=30)\nprint(t.seconds,int(t.total_seconds()))",
  "kind": "output",
  "alts": [],
  "example": "from datetime import timedelta\nt=timedelta(days=2,seconds=30)\nprint(t.seconds,int(t.total_seconds()))"
 },
 {
  "id": "p64",
  "chapter": 8,
  "title": "タイムゾーン",
  "prompt": "次のコードの実行結果は？",
  "answer": "9",
  "choices": [
   "9",
   "0",
   "-9",
   "24"
  ],
  "explain": "UTCの0時に+9時間のタイムゾーンを指定すると現地時刻は9時になります。astimezoneは同じ瞬間の表現を変える処理です。replace(tzinfo=...)はタイムゾーン情報の付け替えであって同じ変換ではありません。",
  "code": "from datetime import datetime,timezone,timedelta\nd=datetime(2026,1,1,0,tzinfo=timezone.utc)\nprint(d.astimezone(timezone(timedelta(hours=9))).hour)",
  "kind": "output",
  "alts": [],
  "example": "from datetime import datetime,timezone,timedelta\nd=datetime(2026,1,1,0,tzinfo=timezone.utc)\nprint(d.astimezone(timezone(timedelta(hours=9))).hour)"
 },
 {
  "id": "p65",
  "chapter": 8,
  "title": "naive/aware",
  "prompt": "タイムゾーン付きとタイムゾーンなしの datetime を減算すると？",
  "answer": "TypeError",
  "choices": [
   "TypeError",
   "自動的にUTCに変換",
   "常に0",
   "ValueError"
  ],
  "explain": "naiveなdatetimeはタイムゾーン情報がなく、awareなdatetimeはタイムゾーン情報を持ちます。この2種類を直接引き算することはできずTypeErrorです。Djangoでも日時比較や保存の際には両方をawareに揃えるなど設計が必要です。",
  "code": "",
  "kind": "knowledge",
  "alts": [],
  "example": "from datetime import datetime, timezone\nnaive = datetime(2026, 1, 1)\naware = datetime(2026, 1, 1, tzinfo=timezone.utc)\n# aware - naive  # TypeError"
 },
 {
  "id": "p66",
  "chapter": 8,
  "title": "日付の差",
  "prompt": "次のコードの実行結果は？",
  "answer": "3",
  "choices": [
   "3",
   "4",
   "2",
   "-3"
  ],
  "explain": "date同士の減算はtimedeltaを返します。12月4日から12月1日を引くと3日なので.daysが3です。両端を含めた日数を数える業務要件なら必要に応じて1を加えます。",
  "code": "from datetime import date\nprint((date(2026,12,4)-date(2026,12,1)).days)",
  "kind": "output",
  "alts": [],
  "example": "from datetime import date\nprint((date(2026,12,4)-date(2026,12,1)).days)"
 },
 {
  "id": "p67",
  "chapter": 9,
  "title": "Counter",
  "prompt": "次のコードの実行結果は？",
  "answer": "[('c', 3)]",
  "choices": [
   "[('c', 3)]",
   "[('a', 1)]",
   "('c', 3)",
   "['c']"
  ],
  "explain": "Counterはハッシュ可能な要素の出現回数を辞書のように集計します。abbcccではa=1,b=2,c=3です。most_common(1)は頻度上位1件を(要素,回数)のタプルで返します。カテゴリの件数集計に便利です。",
  "code": "from collections import Counter\nprint(Counter(\"abbccc\").most_common(1))",
  "kind": "output",
  "alts": [],
  "example": "from collections import Counter\nprint(Counter(\"abbccc\").most_common(1))"
 },
 {
  "id": "p68",
  "chapter": 9,
  "title": "defaultdict",
  "prompt": "次のコードの実行結果は？",
  "answer": "{'x': [3]}",
  "choices": [
   "{'x': [3]}",
   "{}",
   "{'x': 3}",
   "KeyError"
  ],
  "explain": "defaultdict(list)は未登録キーに[]でアクセスした際にlist()を呼び、空リストを辞書へ登録します。d['x'].append(3)は初期化と追加を一度に行います。通常の辞書ならキー確認やsetdefaultが必要です。",
  "code": "from collections import defaultdict\nd=defaultdict(list)\nd[\"x\"].append(3)\nprint(dict(d))",
  "kind": "output",
  "alts": [],
  "example": "from collections import defaultdict\nd=defaultdict(list)\nd[\"x\"].append(3)\nprint(dict(d))"
 },
 {
  "id": "p69",
  "chapter": 9,
  "title": "deque",
  "prompt": "次のコードの実行結果は？",
  "answer": "[2, 3, 4]",
  "choices": [
   "[2, 3, 4]",
   "[1, 2, 3]",
   "[1, 2, 3, 4]",
   "[4, 1, 2]"
  ],
  "explain": "dequeは両端から効率よく追加・削除できるデータ構造です。maxlen=3で満杯の状態から右端に4を追加すると、左端の1が自動的に捨てられます。直近N件の履歴を保持する用途に使えます。",
  "code": "from collections import deque\nd=deque([1,2,3],maxlen=3)\nd.append(4)\nprint(list(d))",
  "kind": "output",
  "alts": [],
  "example": "from collections import deque\nd=deque([1,2,3],maxlen=3)\nd.append(4)\nprint(list(d))"
 },
 {
  "id": "p70",
  "chapter": 9,
  "title": "namedtuple",
  "prompt": "次のコードの実行結果は？",
  "answer": "5 3",
  "choices": [
   "5 3",
   "3 5",
   "5 5",
   "TypeError"
  ],
  "explain": "namedtupleはフィールド名を持つタプル型を作ります。P(3,5)はx=3,y=5なのでp.yが5、p[0]が3です。通常のタプルと同様にフィールドへの再代入はできません。読みやすい小さなレコードに向きます。",
  "code": "from collections import namedtuple\nP=namedtuple(\"P\",\"x y\")\np=P(3,5)\nprint(p.y,p[0])",
  "kind": "output",
  "alts": [],
  "example": "from collections import namedtuple\nP=namedtuple(\"P\",\"x y\")\np=P(3,5)\nprint(p.y,p[0])"
 },
 {
  "id": "p71",
  "chapter": 9,
  "title": "chain",
  "prompt": "次のコードの実行結果は？",
  "answer": "[1, 2, 3, 4]",
  "choices": [
   "[1, 2, 3, 4]",
   "[[1, 2], [3, 4]]",
   "[(1, 3), (2, 4)]",
   "[1, 3, 2, 4]"
  ],
  "explain": "chainは複数のイテラブルを順番につないで1個ずつ値を返します。最初のリストの1,2に続いて3,4が得られます。すべてを連結したリストを事前に作らず処理でき、メモリ節約にも役立ちます。",
  "code": "from itertools import chain\nprint(list(chain([1,2],[3,4])))",
  "kind": "output",
  "alts": [],
  "example": "from itertools import chain\nprint(list(chain([1,2],[3,4])))"
 },
 {
  "id": "p72",
  "chapter": 9,
  "title": "product",
  "prompt": "次のコードの実行結果は？",
  "answer": "[(1, 'a'), (1, 'b'), (2, 'a'), (2, 'b')]",
  "choices": [
   "[(1, 'a'), (1, 'b'), (2, 'a'), (2, 'b')]",
   "[(1, 'a'), (2, 'b')]",
   "[(1, 2), ('a', 'b')]",
   "[('a', 1), ('b', 2)]"
  ],
  "explain": "productは複数の入力の直積を作ります。1とa,bの組み合わせ、次に2とa,bの組み合わせの計4件です。二重forと同じ考え方で、テスト条件の総当たりなどに使えます。",
  "code": "from itertools import product\nprint(list(product([1,2],\"ab\")))",
  "kind": "output",
  "alts": [],
  "example": "from itertools import product\nprint(list(product([1,2],\"ab\")))"
 },
 {
  "id": "p73",
  "chapter": 9,
  "title": "combinations",
  "prompt": "次のコードの実行結果は？",
  "answer": "[(1, 2), (1, 3), (2, 3)]",
  "choices": [
   "[(1, 2), (1, 3), (2, 3)]",
   "[(1, 2), (2, 3)]",
   "[(1, 2), (2, 1), (1, 3)]",
   "[(1, 1), (2, 2), (3, 3)]"
  ],
  "explain": "combinationsは入力の異なる位置から指定数を選びます。1,2と2,1を別に数えないので3要素から2つ選ぶ結果は3件です。順序も区別したいときはpermutationsです。",
  "code": "from itertools import combinations\nprint(list(combinations([1,2,3],2)))",
  "kind": "output",
  "alts": [],
  "example": "from itertools import combinations\nprint(list(combinations([1,2,3],2)))"
 },
 {
  "id": "p74",
  "chapter": 9,
  "title": "groupby",
  "prompt": "次のコードの実行結果は？",
  "answer": "[('a', 2), ('b', 1), ('a', 1)]",
  "choices": [
   "[('a', 2), ('b', 1), ('a', 1)]",
   "[('a', 3), ('b', 1)]",
   "[('a', 2), ('b', 2)]",
   "[('a', 1), ('b', 1)]"
  ],
  "explain": "groupbyはSQLのGROUP BYのように全体をまとめるのではなく、連続して同じキーになる部分をグループ化します。aabaではaa,b,aの3グループです。全体をキーごとにまとめたいなら事前ソートやdefaultdictを使います。",
  "code": "from itertools import groupby\nprint([(k,len(list(g))) for k,g in groupby(\"aaba\")])",
  "kind": "output",
  "alts": [],
  "example": "from itertools import groupby\nprint([(k,len(list(g))) for k,g in groupby(\"aaba\")])"
 },
 {
  "id": "p75",
  "chapter": 9,
  "title": "islice",
  "prompt": "次のコードの実行結果は？",
  "answer": "[10, 12, 14]",
  "choices": [
   "[10, 12, 14]",
   "[10, 11, 12]",
   "[2, 4, 6]",
   "[10, 12, 14, 16]"
  ],
  "explain": "count(10,2)は10,12,14,...を無限に生成するイテレータです。islice(...,3)で最初の3件だけ取り出してからlistにします。無限イテレータを直接listに変換してはいけません。",
  "code": "from itertools import islice,count\nprint(list(islice(count(10,2),3)))",
  "kind": "output",
  "alts": [],
  "example": "from itertools import islice,count\nprint(list(islice(count(10,2),3)))"
 },
 {
  "id": "p76",
  "chapter": 9,
  "title": "accumulate",
  "prompt": "次のコードの実行結果は？",
  "answer": "[2, 5, 9]",
  "choices": [
   "[2, 5, 9]",
   "[2, 6, 24]",
   "[2, 3, 4]",
   "[0, 2, 5, 9]"
  ],
  "explain": "accumulateはそれまでの累積結果を順に返します。2、2+3=5、5+4=9となり[2,5,9]です。合計の途中経過が必要な場面に使い、最終的な合計だけならsumがシンプルです。",
  "code": "from itertools import accumulate\nprint(list(accumulate([2,3,4])))",
  "kind": "output",
  "alts": [],
  "example": "from itertools import accumulate\nprint(list(accumulate([2,3,4])))"
 },
 {
  "id": "p77",
  "chapter": 9,
  "title": "heapq",
  "prompt": "次のコードの実行結果は？",
  "answer": "2",
  "choices": [
   "2",
   "8",
   "5",
   "[2, 5, 8]"
  ],
  "explain": "heapifyはリストを最小ヒープに変えます。最小の値が先頭に来る構造ですが全体がソート済みとは限りません。heappopは最小値2を取り除いて返します。優先度付きキューや上位件数の管理に向きます。",
  "code": "import heapq\na=[8,2,5]\nheapq.heapify(a)\nprint(heapq.heappop(a))",
  "kind": "output",
  "alts": [],
  "example": "import heapq\na=[8,2,5]\nheapq.heapify(a)\nprint(heapq.heappop(a))"
 },
 {
  "id": "p78",
  "chapter": 9,
  "title": "itemgetter",
  "prompt": "次のコードの実行結果は？",
  "answer": "[('b', 1), ('a', 3)]",
  "choices": [
   "[('b', 1), ('a', 3)]",
   "[('a', 3), ('b', 1)]",
   "[1, 3]",
   "[('b', 3), ('a', 1)]"
  ],
  "explain": "sortedのkeyは各要素から比較用の値を取り出す関数です。itemgetter(1)はタプルの2番目を返すので3より1が先になりbの行が先頭に来ます。lambda x:x[1]と同様の用途です。",
  "code": "from operator import itemgetter\na=[(\"a\",3),(\"b\",1)]\nprint(sorted(a,key=itemgetter(1)))",
  "kind": "output",
  "alts": [],
  "example": "from operator import itemgetter\na=[(\"a\",3),(\"b\",1)]\nprint(sorted(a,key=itemgetter(1)))"
 },
 {
  "id": "p79",
  "chapter": 9,
  "title": "attrgetter",
  "prompt": "次のコードの実行結果は？",
  "answer": "7",
  "choices": [
   "7",
   "score",
   "None",
   "TypeError"
  ],
  "explain": "attrgetter('score')は属性scoreを取り出す関数を返します。後ろの(a)がその関数を実行する部分で、a.scoreの7が得られます。オブジェクトのリストを属性順に並べるsortedのkeyなどに使えます。",
  "code": "from operator import attrgetter\nfrom types import SimpleNamespace\na=SimpleNamespace(score=7)\nprint(attrgetter(\"score\")(a))",
  "kind": "output",
  "alts": [],
  "example": "from operator import attrgetter\nfrom types import SimpleNamespace\na=SimpleNamespace(score=7)\nprint(attrgetter(\"score\")(a))"
 },
 {
  "id": "p80",
  "chapter": 9,
  "title": "lru_cache",
  "prompt": "次のコードの実行結果は？",
  "answer": "run",
  "choices": [
   "run",
   "run\nrun",
   "6\n6",
   "None"
  ],
  "explain": "lru_cacheは関数の引数と結果をキャッシュします。初回f(3)で本体を実行してrunを出し、同じ引数の2回目は保存済みの結果を返します。副作用のある関数や最新状態が必要な処理には慎重に使い、引数はハッシュ可能である必要があります。",
  "code": "from functools import lru_cache\n@lru_cache()\ndef f(x):\n    print(\"run\")\n    return x*2\nf(3);f(3)",
  "kind": "output",
  "alts": [],
  "example": "from functools import lru_cache\n@lru_cache()\ndef f(x):\n    print(\"run\")\n    return x*2\nf(3);f(3)"
 },
 {
  "id": "p81",
  "chapter": 9,
  "title": "zip_longest",
  "prompt": "次のコードの実行結果は？",
  "answer": "[(1, 3), (2, 0)]",
  "choices": [
   "[(1, 3), (2, 0)]",
   "[(1, 3)]",
   "[(1, 3), (2, None)]",
   "[(1, 2), (3, 0)]"
  ],
  "explain": "普通のzipは短い方が尽きた時点で終了します。zip_longestは長い方に合わせ、不足分をfillvalueで埋めるため(1,3),(2,0)になります。データの行数差を埋める場合に便利ですが、欠損値の意味を確認しましょう。",
  "code": "from itertools import zip_longest\nprint(list(zip_longest([1,2],[3],fillvalue=0)))",
  "kind": "output",
  "alts": [],
  "example": "from itertools import zip_longest\nprint(list(zip_longest([1,2],[3],fillvalue=0)))"
 },
 {
  "id": "p82",
  "chapter": 10,
  "title": "sys.argv",
  "prompt": "python app.py hello を実行したとき sys.argv[1] は？",
  "answer": "hello",
  "choices": [
   "hello",
   "app.py",
   "python",
   "None"
  ],
  "explain": "sys.argvは起動時のコマンドライン引数を文字列のリストで保持します。argv[0]はスクリプト名など、argv[1]が最初の利用者引数です。引数が足りないとIndexErrorになるので実用CLIではargparseを使うと検証が楽になります。",
  "code": "",
  "kind": "knowledge",
  "alts": [],
  "example": "# 実行: python app.py hello\nimport sys\nprint(sys.argv[1])  # hello"
 },
 {
  "id": "p83",
  "chapter": 10,
  "title": "argparse",
  "prompt": "次のコードの実行結果は？",
  "answer": "True False",
  "choices": [
   "True False",
   "False True",
   "True True",
   "--verbose None"
  ],
  "explain": "argparseはコマンドライン引数の解析を行います。action='store_true'は値を取らないフラグを定義し、--verboseがあればTrue、なければFalseです。ログ詳細表示の切替などに使えます。",
  "code": "import argparse\np=argparse.ArgumentParser()\np.add_argument(\"--verbose\",action=\"store_true\")\nprint(p.parse_args([\"--verbose\"]).verbose,p.parse_args([]).verbose)",
  "kind": "output",
  "alts": [],
  "example": "import argparse\np=argparse.ArgumentParser()\np.add_argument(\"--verbose\",action=\"store_true\")\nprint(p.parse_args([\"--verbose\"]).verbose,p.parse_args([]).verbose)"
 },
 {
  "id": "p84",
  "chapter": 10,
  "title": "環境変数",
  "prompt": "次のコードの実行結果は？",
  "answer": "42",
  "choices": [
   "42",
   "None",
   "LAB_TEST",
   "KeyError"
  ],
  "explain": "os.environはプロセスの環境変数を扱うマッピングです。文字列42を保存するとos.getenvで同じ文字列が得られます。数値設定は変換が必要です。秘密情報はコードに直書きせず、適切な秘密管理機構から渡すようにします。",
  "code": "import os\nos.environ[\"LAB_TEST\"]=\"42\"\nprint(os.getenv(\"LAB_TEST\"))",
  "kind": "output",
  "alts": [],
  "example": "import os\nos.environ[\"LAB_TEST\"]=\"42\"\nprint(os.getenv(\"LAB_TEST\"))"
 },
 {
  "id": "p85",
  "chapter": 10,
  "title": "subprocess",
  "prompt": "外部コマンドを実行し完了結果を受け取る関数は？",
  "answer": "subprocess.run",
  "choices": [
   "subprocess.run",
   "subprocess.open",
   "sys.run",
   "os.getenv"
  ],
  "explain": "subprocess.runは外部プログラムを起動して終了まで待ちます。capture_output=Trueで標準出力・標準エラーを取得でき、text=Trueなら文字列になります。引数をリストで渡し、利用者入力をshell=Trueに渡さないことが重要です。",
  "code": "",
  "kind": "knowledge",
  "alts": [],
  "example": "import subprocess\nimport sys\nr = subprocess.run([sys.executable, '-c', 'print(42)'],\n                   capture_output=True, text=True, check=True)\nprint(r.stdout.strip())"
 },
 {
  "id": "p86",
  "chapter": 10,
  "title": "sys.exit",
  "prompt": "sys.exit() が送出する例外は？",
  "answer": "SystemExit",
  "choices": [
   "SystemExit",
   "RuntimeError",
   "StopIteration",
   "KeyboardInterrupt"
  ],
  "explain": "sys.exitはSystemExit例外を発生させます。通常は捕捉されずプロセスを終了しますが、finallyなどの後始末は実行され得ます。終了コード0は成功、非ゼロは失敗を表す慣例です。",
  "code": "",
  "kind": "knowledge",
  "alts": [],
  "example": "import sys\n# 終了コードを返す例\nsys.exit(0)"
 },
 {
  "id": "p87",
  "chapter": 10,
  "title": "os.getcwd",
  "prompt": "現在の作業ディレクトリを取得する関数は？",
  "answer": "os.getcwd()",
  "choices": [
   "os.getcwd()",
   "os.listdir()",
   "os.chdir()",
   "os.path.basename()"
  ],
  "explain": "os.getcwd()は現在の作業ディレクトリを返します。スクリプトが置かれている場所と一致するとは限りません。相対パスの基準なので、ファイルが見つからないときに確認します。pathlibではPath.cwd()も使えます。",
  "code": "",
  "kind": "knowledge",
  "alts": [],
  "example": "import os\nfrom pathlib import Path\nprint(os.getcwd())\nprint(Path.cwd())"
 },
 {
  "id": "p88",
  "chapter": 11,
  "title": "Path",
  "prompt": "次のコードの実行結果は？",
  "answer": "report.csv report .csv",
  "choices": [
   "report.csv report .csv",
   "report report.csv csv",
   "report.csv report csv",
   "/tmp report .csv"
  ],
  "explain": "Path系のオブジェクトはパスを構成要素に分けられます。nameは最後のファイル名report.csv、stemは最後の拡張子を除くreport、suffixは.csvです。PurePosixPathはファイルシステムへアクセスせずPOSIX形式のパスを扱います。",
  "code": "from pathlib import PurePosixPath\np=PurePosixPath(\"/tmp/report.csv\")\nprint(p.name,p.stem,p.suffix)",
  "kind": "output",
  "alts": [],
  "example": "from pathlib import PurePosixPath\np=PurePosixPath(\"/tmp/report.csv\")\nprint(p.name,p.stem,p.suffix)"
 },
 {
  "id": "p89",
  "chapter": 11,
  "title": "パス結合",
  "prompt": "次のコードの実行結果は？",
  "answer": "/tmp/data/a.txt",
  "choices": [
   "/tmp/data/a.txt",
   "/tmpdataa.txt",
   "data/a.txt",
   "TypeError"
  ],
  "explain": "pathlibの / はパスの構成要素を結合する演算子です。/tmpにdata、a.txtをつなぐと/tmp/data/a.txtになります。OSに応じてPathが区切りを処理します。ただし右側に絶対パスを渡すと左側が無視される場合があります。",
  "code": "from pathlib import PurePosixPath\nprint(PurePosixPath(\"/tmp\") / \"data\" / \"a.txt\")",
  "kind": "output",
  "alts": [],
  "example": "from pathlib import PurePosixPath\nprint(PurePosixPath(\"/tmp\") / \"data\" / \"a.txt\")"
 },
 {
  "id": "p90",
  "chapter": 11,
  "title": "読み書き",
  "prompt": "既存ファイルに追記する open のモードは？",
  "answer": "a",
  "choices": [
   "a",
   "w",
   "r",
   "x"
  ],
  "explain": "openの'a'は追記モードで、既存の内容を消さず末尾へ書き込みます。'w'は開いた時に内容を切り詰め、'r'は読み取り、'x'は存在するファイルを上書きせず新規作成です。更新前にモードを確認しましょう。",
  "code": "",
  "kind": "knowledge",
  "alts": [],
  "example": "with open('log.txt', 'a', encoding='utf-8') as f:\n    f.write('処理完了\\n')"
 },
 {
  "id": "p91",
  "chapter": 11,
  "title": "一時ディレクトリ",
  "prompt": "次のコードの実行結果は？",
  "answer": "lab\nFalse",
  "choices": [
   "lab\nFalse",
   "lab\nTrue",
   "False",
   "FileNotFoundError"
  ],
  "explain": "TemporaryDirectoryは一時ディレクトリを作り、with終了時にその中身も含めて原則削除します。with内部ではファイルを作ってlabを読めますが、外ではexistsがFalseです。テストで本物のファイルを汚さずに処理を確認できます。",
  "code": "from tempfile import TemporaryDirectory\nfrom pathlib import Path\nwith TemporaryDirectory() as d:\n    p=Path(d)/\"a.txt\"\n    p.write_text(\"lab\",encoding=\"utf-8\")\n    print(p.read_text(encoding=\"utf-8\"))\nprint(p.exists())",
  "kind": "output",
  "alts": [],
  "example": "from tempfile import TemporaryDirectory\nfrom pathlib import Path\nwith TemporaryDirectory() as d:\n    p=Path(d)/\"a.txt\"\n    p.write_text(\"lab\",encoding=\"utf-8\")\n    print(p.read_text(encoding=\"utf-8\"))\nprint(p.exists())"
 },
 {
  "id": "p92",
  "chapter": 11,
  "title": "shutil",
  "prompt": "ディレクトリツリーをコピーする関数は？",
  "answer": "shutil.copytree",
  "choices": [
   "shutil.copytree",
   "shutil.copyfile",
   "os.mkdir",
   "pathlib.Path.touch"
  ],
  "explain": "shutil.copytreeはディレクトリ配下を再帰的にコピーします。ファイルだけならcopyやcopy2を使います。コピー先が既にある場合は既定でエラーになるため、上書き可否やディスク容量を確認しましょう。",
  "code": "",
  "kind": "knowledge",
  "alts": [],
  "example": "import shutil\n# コピー先が存在しない場合\nshutil.copytree('source', 'backup')"
 },
 {
  "id": "p93",
  "chapter": 11,
  "title": "glob",
  "prompt": "Path(\".\").glob(\"*.py\") の意味は？",
  "answer": "直下の .py に一致するパスを列挙",
  "choices": [
   "直下の .py に一致するパスを列挙",
   "すべての階層を常に再帰検索",
   "ファイルを削除",
   "Pythonコードを実行"
  ],
  "explain": "Path.glob('*.py')は現在のPath直下で.pyに一致するパスを列挙します。サブディレクトリも探すならrglob('*.py')やglob('**/*.py')です。結果は反復可能で、順序が必要ならsortedで明示します。",
  "code": "",
  "kind": "knowledge",
  "alts": [],
  "example": "from pathlib import Path\nfor p in Path('.').glob('*.py'):\n    print(p.name)"
 },
 {
  "id": "p94",
  "chapter": 13,
  "title": "json.loads",
  "prompt": "次のコードの実行結果は？",
  "answer": "True None",
  "choices": [
   "True None",
   "true null",
   "True null",
   "TypeError"
  ],
  "explain": "json.loadsはJSON文字列をPythonのオブジェクトに変換します。JSONのtrueはTrue、nullはNoneになります。辞書、リスト、文字列、数値などに変換されますが、JSONに存在しないPython固有型はそのまま表現できません。",
  "code": "import json\nx=json.loads('{\"a\": true, \"b\": null}')\nprint(x[\"a\"],x[\"b\"])",
  "kind": "output",
  "alts": [],
  "example": "import json\nx=json.loads('{\"a\": true, \"b\": null}')\nprint(x[\"a\"],x[\"b\"])"
 },
 {
  "id": "p95",
  "chapter": 13,
  "title": "json.dumps",
  "prompt": "次のコードの実行結果は？",
  "answer": "{\"x\":3}",
  "choices": [
   "{\"x\":3}",
   "{'x': 3}",
   "{\"x\": 3}",
   "x=3"
  ],
  "explain": "json.dumpsはPythonオブジェクトをJSON文字列にします。separators=(',',':')で要素間とキー値間の余分な空白をなくすため{\"x\":3}となります。ファイルに直接書く場合はdump、文字列ならdumpsです。",
  "code": "import json\nprint(json.dumps({\"x\":3},separators=(\",\",\":\")))",
  "kind": "output",
  "alts": [],
  "example": "import json\nprint(json.dumps({\"x\":3},separators=(\",\",\":\")))"
 },
 {
  "id": "p96",
  "chapter": 13,
  "title": "CSV reader",
  "prompt": "次のコードの実行結果は？",
  "answer": "['a', '2']",
  "choices": [
   "['a', '2']",
   "['a', 2]",
   "a,2",
   "('a', '2')"
  ],
  "explain": "csv.readerはCSVの行を列ごとの文字列リストに変換します。StringIOでファイルのように文字列を渡し、nextで最初の行を取ります。2も文字列なので数値として使うにはint等で変換します。",
  "code": "import csv,io\nr=csv.reader(io.StringIO(\"a,2\\nb,3\\n\"))\nprint(next(r))",
  "kind": "output",
  "alts": [],
  "example": "import csv,io\nr=csv.reader(io.StringIO(\"a,2\\nb,3\\n\"))\nprint(next(r))"
 },
 {
  "id": "p97",
  "chapter": 13,
  "title": "DictReader",
  "prompt": "次のコードの実行結果は？",
  "answer": "9",
  "choices": [
   "9",
   "name",
   "score",
   "KeyError"
  ],
  "explain": "DictReaderは既定で先頭行を列名とし、次の行を辞書へ変換します。next(r)['score']は文字列'9'です。printでは引用符が出ないので数値と見分けにくい点に注意します。ヘッダの存在と値の型を検証しましょう。",
  "code": "import csv,io\nr=csv.DictReader(io.StringIO(\"name,score\\nA,9\\n\"))\nprint(next(r)[\"score\"])",
  "kind": "output",
  "alts": [],
  "example": "import csv,io\nr=csv.DictReader(io.StringIO(\"name,score\\nA,9\\n\"))\nprint(next(r)[\"score\"])"
 },
 {
  "id": "p98",
  "chapter": 13,
  "title": "configparser",
  "prompt": "次のコードの実行結果は？",
  "answer": "str 8000",
  "choices": [
   "str 8000",
   "int 8000",
   "str port",
   "TypeError"
  ],
  "explain": "ConfigParserはINI形式のセクションと設定値を読み込みます。通常のアクセスではportは文字列ですが、getintで8000という整数になります。getbooleanもあり、環境ごとの設定を型付きで取り出せます。",
  "code": "import configparser\nc=configparser.ConfigParser()\nc.read_string(\"[app]\\nport=8000\\n\")\nprint(type(c[\"app\"][\"port\"]).__name__,c.getint(\"app\",\"port\"))",
  "kind": "output",
  "alts": [],
  "example": "import configparser\nc=configparser.ConfigParser()\nc.read_string(\"[app]\\nport=8000\\n\")\nprint(type(c[\"app\"][\"port\"]).__name__,c.getint(\"app\",\"port\"))"
 },
 {
  "id": "p99",
  "chapter": 13,
  "title": "JSONの変換",
  "prompt": "次の出力になるように空欄 ___ を埋めてください。\n出力：4",
  "answer": "loads",
  "choices": [
   "loads",
   "load",
   "dump",
   "dumps"
  ],
  "explain": "json.loadsはJSON形式の文字列からPythonオブジェクトを作ります。'[4,5]'はリスト[4,5]になり[0]が4です。json.loadはファイルを直接読み、dumpsはPythonからJSON文字列への逆変換です。",
  "code": "import json\nprint(json.___(\"[4,5]\")[0])",
  "kind": "fill",
  "alts": [],
  "example": "import json\nprint(json.loads(\"[4,5]\")[0])"
 },
 {
  "id": "p100",
  "chapter": 14,
  "title": "urlencode",
  "prompt": "次のコードの実行結果は？",
  "answer": "q=a+b&n=2",
  "choices": [
   "q=a+b&n=2",
   "q=a%20b&n=2",
   "q=a b;n=2",
   "{\"q\":\"a b\",\"n\":2}"
  ],
  "explain": "urlencodeは辞書などのキーと値をURLクエリ文字列に変換します。空白は既定で+になり、項目は&でつながります。利用者入力を手作業で連結せず適切にエンコードすると、&や=を含む値も正しく送れます。",
  "code": "from urllib.parse import urlencode\nprint(urlencode({\"q\":\"a b\",\"n\":2}))",
  "kind": "output",
  "alts": [],
  "example": "from urllib.parse import urlencode\nprint(urlencode({\"q\":\"a b\",\"n\":2}))"
 },
 {
  "id": "p101",
  "chapter": 14,
  "title": "quote",
  "prompt": "次のコードの実行結果は？",
  "answer": "a%20b/c",
  "choices": [
   "a%20b/c",
   "a+b/c",
   "a%20b%2Fc",
   "a b/c"
  ],
  "explain": "quoteはURLで安全でない文字をパーセントエンコードします。空白は%20になり、既定のsafe='/'によりスラッシュは残ります。パスの1区間としてスラッシュも変換したい場合はsafe=''を指定します。",
  "code": "from urllib.parse import quote\nprint(quote(\"a b/c\"))",
  "kind": "output",
  "alts": [],
  "example": "from urllib.parse import quote\nprint(quote(\"a b/c\"))"
 },
 {
  "id": "p102",
  "chapter": 14,
  "title": "urlparse",
  "prompt": "次のコードの実行結果は？",
  "answer": "https /a top",
  "choices": [
   "https /a top",
   "https example.com top",
   "http /a q=1",
   "https /a #top"
  ],
  "explain": "urlparseはURLをscheme、netloc、path、query、fragmentなどに分解します。この例ではhttps、/a、topが指定属性から取得されます。URLの構造を手動splitで処理するより明確ですが、入力URLの安全性検証は別途必要です。",
  "code": "from urllib.parse import urlparse\nu=urlparse(\"https://example.com/a?q=1#top\")\nprint(u.scheme,u.path,u.fragment)",
  "kind": "output",
  "alts": [],
  "example": "from urllib.parse import urlparse\nu=urlparse(\"https://example.com/a?q=1#top\")\nprint(u.scheme,u.path,u.fragment)"
 },
 {
  "id": "p103",
  "chapter": 14,
  "title": "parse_qs",
  "prompt": "次のコードの実行結果は？",
  "answer": "{'x': ['1', '2']}",
  "choices": [
   "{'x': ['1', '2']}",
   "{'x': '2'}",
   "{'x': [1, 2]}",
   "[('x', '1'), ('x', '2')]"
  ],
  "explain": "parse_qsはクエリ文字列を辞書に変換し、同じキーの値をリストにまとめます。xが2回出るため{'x':['1','2']}になります。値は文字列で、空の値は既定で無視されるため必要ならkeep_blank_values=Trueを使います。",
  "code": "from urllib.parse import parse_qs\nprint(parse_qs(\"x=1&x=2\"))",
  "kind": "output",
  "alts": [],
  "example": "from urllib.parse import parse_qs\nprint(parse_qs(\"x=1&x=2\"))"
 },
 {
  "id": "p104",
  "chapter": 14,
  "title": "email",
  "prompt": "次のコードの実行結果は？",
  "answer": "Lab hello",
  "choices": [
   "Lab hello",
   "Subject hello",
   "Lab None",
   "TypeError"
  ],
  "explain": "EmailMessageはメールのヘッダと本文を構築するオブジェクトです。SubjectにLab、本文にhelloを設定し、get_contentで取得します。メールを構築するだけで送信はされません。実際の送信にはSMTP等の仕組みが別途必要です。",
  "code": "from email.message import EmailMessage\nm=EmailMessage()\nm[\"Subject\"]=\"Lab\"\nm.set_content(\"hello\")\nprint(m[\"Subject\"],m.get_content().strip())",
  "kind": "output",
  "alts": [],
  "example": "from email.message import EmailMessage\nm=EmailMessage()\nm[\"Subject\"]=\"Lab\"\nm.set_content(\"hello\")\nprint(m[\"Subject\"],m.get_content().strip())"
 },
 {
  "id": "p105",
  "chapter": 14,
  "title": "urllib.request",
  "prompt": "URLを開きレスポンスを取得する標準ライブラリ関数は？",
  "answer": "urllib.request.urlopen",
  "choices": [
   "urllib.request.urlopen",
   "urllib.parse.urlparse",
   "urllib.parse.urlencode",
   "http.urlopen"
  ],
  "explain": "urllib.request.urlopenはHTTP等のURLを開き応答を取得する標準ライブラリの関数です。withで閉じ、timeoutを指定し、通信例外やHTTPエラーを処理します。教材ではネットワークを実際には呼び出しません。",
  "code": "",
  "kind": "knowledge",
  "alts": [],
  "example": "from urllib.request import urlopen\n# 通信が許可された環境で実行\nwith urlopen('https://example.com', timeout=5) as r:\n    print(r.status)"
 },
 {
  "id": "p106",
  "chapter": 16,
  "title": "unittest",
  "prompt": "各テストメソッドの直前に呼ばれるメソッドは？",
  "answer": "setUp",
  "choices": [
   "setUp",
   "setUpClass",
   "tearDown",
   "__test__"
  ],
  "explain": "unittest.TestCaseのsetUpは各テストメソッドの直前に実行されます。setUpClassはクラス全体の開始時に1回だけ実行するクラスメソッドです。毎回初期状態が必要なデータと、共有してよい高価な準備を区別します。",
  "code": "",
  "kind": "knowledge",
  "alts": [],
  "example": "import unittest\nclass TestCalc(unittest.TestCase):\n    def setUp(self):\n        self.values = [1, 2]\n    def test_sum(self):\n        self.assertEqual(sum(self.values), 3)"
 },
 {
  "id": "p107",
  "chapter": 16,
  "title": "assertRaises",
  "prompt": "例外が送出されることを確認する unittest のメソッドは？",
  "answer": "assertRaises",
  "choices": [
   "assertRaises",
   "assertEqual",
   "assertTrue",
   "assertIsNone"
  ],
  "explain": "assertRaisesは指定した例外が発生することを確認するテスト用メソッドです。with self.assertRaises(ValueError)内で処理を実行し、例外がなければテスト失敗になります。正常系だけでなく不正入力の仕様もテストしましょう。",
  "code": "",
  "kind": "knowledge",
  "alts": [],
  "example": "import unittest\nclass TestInput(unittest.TestCase):\n    def test_invalid(self):\n        with self.assertRaises(ValueError):\n            int('abc')"
 },
 {
  "id": "p108",
  "chapter": 16,
  "title": "Mock",
  "prompt": "次のコードの実行結果は？",
  "answer": "7 1",
  "choices": [
   "7 1",
   "3 1",
   "7 0",
   "None 1"
  ],
  "explain": "Mockは実物の代わりに使えるテスト用オブジェクトです。return_value=7で呼び出し結果を固定し、m(3)で呼ぶと7を返してcall_countが1になります。外部APIなどへの依存を切り離してテストできます。",
  "code": "from unittest.mock import Mock\nm=Mock(return_value=7)\nprint(m(3),m.call_count)",
  "kind": "output",
  "alts": [],
  "example": "from unittest.mock import Mock\nm=Mock(return_value=7)\nprint(m(3),m.call_count)"
 },
 {
  "id": "p109",
  "chapter": 16,
  "title": "side_effect",
  "prompt": "次のコードの実行結果は？",
  "answer": "2 4",
  "choices": [
   "2 4",
   "2 2",
   "4 4",
   "[2, 4]"
  ],
  "explain": "side_effectにリストを渡すと、Mockを呼ぶごとに先頭から値を返します。最初は2、次は4です。使い切るとStopIterationになります。例外や関数も指定でき、通信失敗からの回復などを模擬できます。",
  "code": "from unittest.mock import Mock\nm=Mock(side_effect=[2,4])\nprint(m(),m())",
  "kind": "output",
  "alts": [],
  "example": "from unittest.mock import Mock\nm=Mock(side_effect=[2,4])\nprint(m(),m())"
 },
 {
  "id": "p110",
  "chapter": 16,
  "title": "patch",
  "prompt": "from service import fetch と書いた app モジュール内の fetch を置換する対象は？",
  "answer": "app.fetch",
  "choices": [
   "app.fetch",
   "service.fetch",
   "builtins.fetch",
   "fetch.app"
  ],
  "explain": "patchは対象コードが実際に名前を検索する場所を置き換えます。appがfrom services import fetchとした場合、app内にfetchの参照があるためapp.fetchをpatchします。定義元services.fetchだけを置き換えても既存参照に影響しないことがあります。",
  "code": "",
  "kind": "knowledge",
  "alts": [],
  "example": "# app.py: from services import fetch\nfrom unittest.mock import patch\n# 実際に app モジュールがある環境で使用\nwith patch('app.fetch', return_value=42):\n    pass"
 },
 {
  "id": "p111",
  "chapter": 16,
  "title": "assert_called_once",
  "prompt": "次のコードの実行結果は？",
  "answer": "fail",
  "choices": [
   "fail",
   "pass",
   "2",
   "TypeError"
  ],
  "explain": "assert_called_onceはMockが厳密に1回呼ばれたことを確認します。この例ではmが2回呼ばれるためAssertionErrorとなりfailを表示します。呼び出し引数も検証する場合はassert_called_once_withを使います。",
  "code": "from unittest.mock import Mock\nm=Mock()\nm(1);m(2)\ntry:\n    m.assert_called_once()\nexcept AssertionError:\n    print(\"fail\")",
  "kind": "output",
  "alts": [],
  "example": "from unittest.mock import Mock\nm=Mock()\nm(1);m(2)\ntry:\n    m.assert_called_once()\nexcept AssertionError:\n    print(\"fail\")"
 },
 {
  "id": "p112",
  "chapter": 16,
  "title": "doctest",
  "prompt": "次のコードの実行結果は？",
  "answer": "testmod",
  "choices": [
   "testmod",
   "doctest",
   "test",
   "unittest"
  ],
  "explain": "doctestはdocstringに書いた対話型の実行例（>>>）を実行し、期待出力と比較します。testmod()はモジュールを対象にテストします。設問では関数の__name__を読んでいるだけなのでtestmodと表示されます。",
  "code": "import doctest\nprint(doctest.testmod.__name__)",
  "kind": "output",
  "alts": [],
  "example": "import doctest\nprint(doctest.testmod.__name__)"
 },
 {
  "id": "p113",
  "chapter": 16,
  "title": "pydoc",
  "prompt": "モジュールのドキュメントを端末に表示するコマンドは？",
  "answer": "python -m pydoc json",
  "choices": [
   "python -m pydoc json",
   "python -m doctest json",
   "python -m unittest json",
   "python -m pdb json"
  ],
  "explain": "python -m pydoc jsonはjsonモジュールの公開情報やdocstringなどを表示します。実際のインストール環境で関数の使い方を確認できます。Python内ではhelp(json.loads)のように個別関数の説明を参照できます。",
  "code": "",
  "kind": "knowledge",
  "alts": [],
  "example": "# ターミナル\npython -m pydoc json\n# Python内\n# import json; help(json.loads)"
 },
 {
  "id": "p114",
  "chapter": 16,
  "title": "assertEqual",
  "prompt": "期待値と実際の値の等価性を確認する unittest のメソッドは？",
  "answer": "assertEqual",
  "choices": [
   "assertEqual",
   "assertIs",
   "assertIn",
   "assertRaises"
  ],
  "explain": "assertEqual(a,b)は値が等しいことを確認し、assertIs(a,b)は同じオブジェクトか確認します。リスト[1]と別のリスト[1]は値が等しくても同一ではありません。失敗時の情報が分かりやすい専用assertを使いましょう。",
  "code": "",
  "kind": "knowledge",
  "alts": [],
  "example": "import unittest\na = [1]; b = [1]\ncase = unittest.TestCase()\ncase.assertEqual(a, b)\ncase.assertIsNot(a, b)"
 },
 {
  "id": "p115",
  "chapter": 17,
  "title": "pdb",
  "prompt": "pdb で関数の内部に入らず次の行へ進むコマンドは？",
  "answer": "n",
  "choices": [
   "n",
   "s",
   "c",
   "q"
  ],
  "explain": "pdbのnは現在のフレームの次の行まで進み、通常は呼び出した関数の内部で止まりません。sは内部へステップインします。pで変数を表示し、cで実行を再開できます。ループや関数の実行順を確認するのに便利です。",
  "code": "",
  "kind": "knowledge",
  "alts": [],
  "example": "x = 3\nbreakpoint()  # pdbで n, s, p x, c を試す\nprint(x + 1)"
 },
 {
  "id": "p116",
  "chapter": 17,
  "title": "breakpoint",
  "prompt": "Python 3.7以降の組み込みデバッガ起動関数は？",
  "answer": "breakpoint()",
  "choices": [
   "breakpoint()",
   "debug()",
   "pdb()",
   "pause()"
  ],
  "explain": "breakpoint()は既定でデバッガpdbを起動し、そこで処理を一時停止します。変数を調べながら次の行へ進めます。環境設定で挙動を変えられるため、本番コードに残さないようにしましょう。",
  "code": "",
  "kind": "knowledge",
  "alts": [],
  "example": "def double(x):\n    breakpoint()\n    return x * 2\nprint(double(4))"
 },
 {
  "id": "p117",
  "chapter": 17,
  "title": "logging",
  "prompt": "標準のログレベルのうち WARNING より重大なのは？",
  "answer": "ERROR",
  "choices": [
   "ERROR",
   "INFO",
   "DEBUG",
   "NOTSET"
  ],
  "explain": "loggingの重要度はDEBUG、INFO、WARNING、ERROR、CRITICALの順に高くなります。ERRORは処理の失敗などを示します。設定したレベル以上のログを出すことで、必要な情報を選別できます。ログ出力自体は例外を発生させません。",
  "code": "",
  "kind": "knowledge",
  "alts": [],
  "example": "import logging\nlogging.basicConfig(level=logging.WARNING)\nlogging.info('開始')\nlogging.error('失敗')"
 },
 {
  "id": "p118",
  "chapter": 17,
  "title": "logging レベル",
  "prompt": "次のコードの実行結果は？",
  "answer": "20 30",
  "choices": [
   "20 30",
   "10 20",
   "30 40",
   "INFO WARNING"
  ],
  "explain": "loggingの各レベルは整数で定義され、INFOは20、WARNINGは30です。レベルが高いほど重大な事象を表します。たとえばWARNINGを閾値にすると通常INFOは出力されません。ロガーやハンドラーの設定も関係します。",
  "code": "import logging\nprint(logging.INFO,logging.WARNING)",
  "kind": "output",
  "alts": [],
  "example": "import logging\nprint(logging.INFO,logging.WARNING)"
 },
 {
  "id": "p119",
  "chapter": 17,
  "title": "timeit",
  "prompt": "短いコード片の実行時間を測定する標準モジュールは？",
  "answer": "timeit",
  "choices": [
   "timeit",
   "pdb",
   "argparse",
   "doctest"
  ],
  "explain": "timeitは短い処理を繰り返して実行時間を測る標準ライブラリです。単発の測定よりばらつきの影響を抑えやすくなります。セットアップと測定部分を分け、同じ条件で複数回比較します。",
  "code": "",
  "kind": "knowledge",
  "alts": [],
  "example": "import timeit\nprint(timeit.timeit('sum(range(100))', number=1000))"
 },
 {
  "id": "p120",
  "chapter": 17,
  "title": "pdb continue",
  "prompt": "pdb で次のブレークポイントまで実行を再開するコマンドは？",
  "answer": "c",
  "choices": [
   "c",
   "n",
   "s",
   "p"
  ],
  "explain": "pdbのcはcontinueの略で、次のブレークポイントまたは処理終了まで実行を再開します。nは次の行、sは関数内へ進む操作です。必要な箇所だけ停止させてデバッグすると効率的です。",
  "code": "",
  "kind": "knowledge",
  "alts": [],
  "example": "# pdbプロンプトで入力\n# (Pdb) p x\n# (Pdb) c"
 },
 {
  "id": "p121",
  "chapter": 18,
  "title": "hashlib",
  "prompt": "次のコードの実行結果は？",
  "answer": "64",
  "choices": [
   "64",
   "32",
   "128",
   "256"
  ],
  "explain": "SHA-256のハッシュ値は256ビット=32バイトです。hexdigestは1バイトを2桁の16進文字に変換するので64文字になります。ハッシュは暗号化と違い元に戻す仕組みではありません。パスワード保存には専用の低速ハッシュを使います。",
  "code": "import hashlib\nprint(len(hashlib.sha256(b\"lab\").hexdigest()))",
  "kind": "output",
  "alts": [],
  "example": "import hashlib\nprint(len(hashlib.sha256(b\"lab\").hexdigest()))"
 },
 {
  "id": "p122",
  "chapter": 18,
  "title": "secrets",
  "prompt": "パスワードリセット用トークンなどに適した乱数モジュールは？",
  "answer": "secrets",
  "choices": [
   "secrets",
   "random",
   "math",
   "statistics"
  ],
  "explain": "secretsは認証トークンなどに適した暗号学的乱数を生成します。randomはシミュレーション等に向き、セキュリティ目的では不適切です。secrets.token_urlsafeで推測困難な文字列を生成できます。",
  "code": "",
  "kind": "knowledge",
  "alts": [],
  "example": "import secrets\ntoken = secrets.token_urlsafe(32)\nprint(len(token))"
 },
 {
  "id": "p123",
  "chapter": 18,
  "title": "hmac",
  "prompt": "認証コードの比較でタイミング攻撃のリスクを抑える関数は？",
  "answer": "hmac.compare_digest",
  "choices": [
   "hmac.compare_digest",
   "hashlib.compare",
   "operator.eq",
   "random.compare"
  ],
  "explain": "hmac.compare_digestは比較時間から内容を推測する攻撃への対策を意図した比較関数です。HMACの受信値と計算値を比較するときに使います。両引数の型を揃え、署名の計算や秘密鍵管理も適切に行う必要があります。",
  "code": "",
  "kind": "knowledge",
  "alts": [],
  "example": "import hmac\nprint(hmac.compare_digest('abc', 'abc'))  # True"
 },
 {
  "id": "p124",
  "chapter": 3,
  "title": "関数引数と map 2",
  "prompt": "次のコードの実行結果は？",
  "answer": "[2, 10]",
  "choices": [
   "[2, 10]",
   "[2, 5]",
   "[1, 10]",
   "[2, 7]"
  ],
  "explain": "fは引数xを2倍にして返す関数です。mapにfそのものを渡すと1と5が順にxへ入り、f(1)=2、f(5)=10です。listで結果を取り出します。f()と書くとその場で実行してしまう点に注意します。",
  "code": "def f(x):\n    return x*2\nprint(list(map(f,[1,5])))",
  "kind": "output",
  "alts": [],
  "example": "def f(x):\n    return x*2\nprint(list(map(f,[1,5])))"
 },
 {
  "id": "p125",
  "chapter": 3,
  "title": "関数引数と map 4",
  "prompt": "次のコードの実行結果は？",
  "answer": "[4, 28]",
  "choices": [
   "[4, 28]",
   "[4, 7]",
   "[1, 28]",
   "[4, 11]"
  ],
  "explain": "mapの第一引数は実行する関数、第二引数は対象データです。f(1)は4、f(7)は28なので結果は[4,28]です。mapは遅延評価するためlistやforで消費した時点で処理が行われます。",
  "code": "def f(x):\n    return x*4\nprint(list(map(f,[1,7])))",
  "kind": "output",
  "alts": [],
  "example": "def f(x):\n    return x*4\nprint(list(map(f,[1,7])))"
 },
 {
  "id": "p126",
  "chapter": 3,
  "title": "関数引数と map 6",
  "prompt": "次のコードの実行結果は？",
  "answer": "[6, 54]",
  "choices": [
   "[6, 54]",
   "[6, 9]",
   "[1, 54]",
   "[6, 15]"
  ],
  "explain": "f(x)の中ではx*6が計算されます。map(f,[1,9])では1と9を順に代入するので6と54になります。内包表記 [f(x) for x in [1,9]] と同じ結果を得られます。",
  "code": "def f(x):\n    return x*6\nprint(list(map(f,[1,9])))",
  "kind": "output",
  "alts": [],
  "example": "def f(x):\n    return x*6\nprint(list(map(f,[1,9])))"
 },
 {
  "id": "p127",
  "chapter": 3,
  "title": "関数引数と map 3",
  "prompt": "次のコードの実行結果は？",
  "answer": "[3, 24]",
  "choices": [
   "[3, 24]",
   "[3, 8]",
   "[1, 24]",
   "[3, 11]"
  ],
  "explain": "mapはリスト全体を一度にfへ渡すのではなく、1と8を1件ずつ渡します。それぞれ3倍の3、24になりlistでまとめます。関数の入力と出力を一つずつ追うと処理を理解できます。",
  "code": "def f(x):\n    return x*3\nprint(list(map(f,[1,8])))",
  "kind": "output",
  "alts": [],
  "example": "def f(x):\n    return x*3\nprint(list(map(f,[1,8])))"
 },
 {
  "id": "p128",
  "chapter": 9,
  "title": "Enumの名前と値",
  "code": "from enum import Enum\nclass S(Enum):\n    OPEN = 1\n    CLOSED = 2\nprint(S.OPEN.name, S.OPEN.value)",
  "answer": "OPEN 1",
  "choices": [
   "OPEN 1",
   "S.OPEN 1",
   "1 OPEN",
   "OPEN OPEN"
  ],
  "explain": "Enumは選択肢を名前付きの定数として定義するクラスです。S.OPENはメンバーで、.nameがOPEN、.valueが1です。予約状態などを数値のまま扱うより意味が明確になり、許可された状態を表現できます。",
  "prompt": "次のコードの実行結果は？",
  "kind": "output",
  "alts": [],
  "example": "from enum import Enum\nclass S(Enum):\n    OPEN = 1\n    CLOSED = 2\nprint(S.OPEN.name, S.OPEN.value)"
 },
 {
  "id": "p129",
  "chapter": 9,
  "title": "Enumの値による検索",
  "code": "from enum import Enum\nclass S(Enum):\n    OPEN = 1\n    CLOSED = 2\nprint(S(2).name)",
  "answer": "CLOSED",
  "choices": [
   "CLOSED",
   "OPEN",
   "2",
   "KeyError"
  ],
  "explain": "Enumクラスを値で呼び出すと対応するメンバーを取得できます。S(2)はS.CLOSEDなので.nameがCLOSEDです。未定義の値はValueErrorとなるため、外部入力を状態へ変換するときに検証できます。",
  "prompt": "次のコードの実行結果は？",
  "kind": "output",
  "alts": [],
  "example": "from enum import Enum\nclass S(Enum):\n    OPEN = 1\n    CLOSED = 2\nprint(S(2).name)"
 },
 {
  "id": "p130",
  "chapter": 9,
  "title": "Enumの名前による検索",
  "code": "from enum import Enum\nclass C(Enum):\n    RED = 1\nprint(C['RED'].value)",
  "answer": "1",
  "choices": [
   "1",
   "RED",
   "C.RED",
   "TypeError"
  ],
  "explain": "Enumのメンバー名から取得するときはC['RED']と角括弧を使います。取得したC.REDの.valueは1です。値から探すC(1)と異なり、存在しない名前ではKeyErrorになります。",
  "prompt": "次のコードの実行結果は？",
  "kind": "output",
  "alts": [],
  "example": "from enum import Enum\nclass C(Enum):\n    RED = 1\nprint(C['RED'].value)"
 },
 {
  "id": "p131",
  "chapter": 9,
  "title": "Enumの別名",
  "code": "from enum import Enum\nclass S(Enum):\n    A = 1\n    B = 1\n    C = 2\nprint([x.name for x in S])",
  "answer": "['A', 'C']",
  "choices": [
   "['A', 'C']",
   "['A', 'B', 'C']",
   "['B', 'C']",
   "ValueError"
  ],
  "explain": "Enumで同じ値を割り当てると後の名前Bは最初のAの別名になります。通常のfor列挙では正規メンバーA,Cだけが対象です。重複を禁止するなら@uniqueを使えます。",
  "prompt": "次のコードの実行結果は？",
  "kind": "output",
  "alts": [],
  "example": "from enum import Enum\nclass S(Enum):\n    A = 1\n    B = 1\n    C = 2\nprint([x.name for x in S])"
 },
 {
  "id": "p132",
  "chapter": 9,
  "title": "Enumと整数",
  "code": "from enum import Enum\nclass S(Enum):\n    OK = 200\nprint(S.OK == 200)",
  "answer": "False",
  "choices": [
   "False",
   "True",
   "200",
   "TypeError"
  ],
  "explain": "通常のEnumは整数を値として保持していてもメンバーそのものは整数ではありません。S.OKと200の比較はFalseです。数値を比較するならS.OK.valueを参照します。状態と生の数値を区別する設計に向きます。",
  "prompt": "次のコードの実行結果は？",
  "kind": "output",
  "alts": [],
  "example": "from enum import Enum\nclass S(Enum):\n    OK = 200\nprint(S.OK == 200)"
 },
 {
  "id": "p133",
  "chapter": 9,
  "title": "IntEnum",
  "code": "from enum import IntEnum\nclass S(IntEnum):\n    OK = 200\nprint(S.OK == 200)",
  "answer": "True",
  "choices": [
   "True",
   "False",
   "200",
   "TypeError"
  ],
  "explain": "IntEnumは整数としても振る舞うEnumです。S.OKは値200と等しくなるためTrueです。既存の数値APIとの互換性が必要なときに便利ですが、異なるIntEnumの値同士も等しくなり得る点に注意します。",
  "prompt": "次のコードの実行結果は？",
  "kind": "output",
  "alts": [],
  "example": "from enum import IntEnum\nclass S(IntEnum):\n    OK = 200\nprint(S.OK == 200)"
 },
 {
  "id": "p134",
  "chapter": 9,
  "title": "Enumとauto",
  "code": "from enum import Enum, auto\nclass S(Enum):\n    LOW = auto()\n    HIGH = auto()\nprint(S.HIGH.value)",
  "answer": "2",
  "choices": [
   "2",
   "1",
   "0",
   "HIGH"
  ],
  "explain": "auto()はEnumの値を自動生成します。通常のEnumで全メンバーをautoにしたこの例ではLOW=1、HIGH=2です。外部DBやAPIの固定コードと対応させる場合は値を明示して変更によるずれを避けます。",
  "prompt": "次のコードの実行結果は？",
  "kind": "output",
  "alts": [],
  "example": "from enum import Enum, auto\nclass S(Enum):\n    LOW = auto()\n    HIGH = auto()\nprint(S.HIGH.value)"
 },
 {
  "id": "p135",
  "chapter": 9,
  "title": "defaultdictとget",
  "code": "from collections import defaultdict\nd = defaultdict(list)\nprint(d.get('a'), dict(d))",
  "answer": "None {}",
  "choices": [
   "None {}",
   "[] {'a': []}",
   "None {'a': None}",
   "KeyError"
  ],
  "explain": "defaultdictのdefault_factoryは未登録キーへの[]アクセス時に呼ばれます。get('a')は通常の辞書と同じくNoneを返し、キーも作りません。読み取りだけで辞書を変えたくない場合にgetが役立ちます。",
  "prompt": "次のコードの実行結果は？",
  "kind": "output",
  "alts": [],
  "example": "from collections import defaultdict\nd = defaultdict(list)\nprint(d.get('a'), dict(d))"
 },
 {
  "id": "p136",
  "chapter": 9,
  "title": "defaultdictで集計",
  "code": "from collections import defaultdict\nd = defaultdict(int)\nfor x in 'aba':\n    d[x] += 1\nprint(dict(d))",
  "answer": "{'a': 2, 'b': 1}",
  "choices": [
   "{'a': 2, 'b': 1}",
   "{'a': 1, 'b': 1}",
   "{'a': 2}",
   "KeyError"
  ],
  "explain": "defaultdict(int)は新しいキーへアクセスするとint()の0を入れます。a→1、b→1、a→2と加算するため{'a':2,'b':1}です。頻度集計にはCounterも使えます。",
  "prompt": "次のコードの実行結果は？",
  "kind": "output",
  "alts": [],
  "example": "from collections import defaultdict\nd = defaultdict(int)\nfor x in 'aba':\n    d[x] += 1\nprint(dict(d))"
 },
 {
  "id": "p137",
  "chapter": 9,
  "title": "defaultdictでグループ化",
  "code": "from collections import defaultdict\nd = defaultdict(list)\nfor k, v in [('a', 1), ('b', 2), ('a', 3)]:\n    d[k].append(v)\nprint(d['a'])",
  "answer": "[1, 3]",
  "choices": [
   "[1, 3]",
   "[3]",
   "[1, 2, 3]",
   "1"
  ],
  "explain": "defaultdict(list)は未登録キーごとに独立した空リストを作ります。aに1、bに2、aに3が追加されるのでaの値は[1,3]です。部署別の予約一覧などグループ分けに向きます。",
  "prompt": "次のコードの実行結果は？",
  "kind": "output",
  "alts": [],
  "example": "from collections import defaultdict\nd = defaultdict(list)\nfor k, v in [('a', 1), ('b', 2), ('a', 3)]:\n    d[k].append(v)\nprint(d['a'])"
 },
 {
  "id": "p138",
  "chapter": 9,
  "title": "Counterの減算",
  "code": "from collections import Counter\nprint(dict(Counter('aab') - Counter('abb')))",
  "answer": "{'a': 1}",
  "choices": [
   "{'a': 1}",
   "{'a': 1, 'b': -1}",
   "{'a': 2}",
   "{}"
  ],
  "explain": "Counterの-演算子は各要素の回数を引き、結果が正の項目だけ残します。aは2-1=1、bは1-2=-1なのでaだけが残ります。負の回数も保持したい場合はsubtractメソッドとの違いに注意します。",
  "prompt": "次のコードの実行結果は？",
  "kind": "output",
  "alts": [],
  "example": "from collections import Counter\nprint(dict(Counter('aab') - Counter('abb')))"
 },
 {
  "id": "p139",
  "chapter": 9,
  "title": "Counterの頻度順",
  "code": "from collections import Counter\nprint(Counter('abbaa').most_common(1))",
  "answer": "[('a', 3)]",
  "choices": [
   "[('a', 3)]",
   "[('b', 2)]",
   "('a', 3)",
   "{'a': 3}"
  ],
  "explain": "Counter('abbaa')はaが3回、bが2回と数えます。most_common(1)で最も多い1件だけを(要素,回数)の組として取り出すため[('a',3)]です。頻度上位を取得する標準的な方法です。",
  "prompt": "次のコードの実行結果は？",
  "kind": "output",
  "alts": [],
  "example": "from collections import Counter\nprint(Counter('abbaa').most_common(1))"
 },
 {
  "id": "p140",
  "chapter": 9,
  "title": "dequeのmaxlen",
  "code": "from collections import deque\nd = deque([1, 2], maxlen=2)\nd.append(3)\nprint(list(d))",
  "answer": "[2, 3]",
  "choices": [
   "[2, 3]",
   "[1, 2]",
   "[1, 2, 3]",
   "IndexError"
  ],
  "explain": "maxlen=2のdequeが[1,2]で満杯のとき右端に3を追加すると、左端1が自動的に外れます。結果は[2,3]です。通常のlistのように手動で古い値を削除する必要がありません。",
  "prompt": "次のコードの実行結果は？",
  "kind": "output",
  "alts": [],
  "example": "from collections import deque\nd = deque([1, 2], maxlen=2)\nd.append(3)\nprint(list(d))"
 },
 {
  "id": "p141",
  "chapter": 9,
  "title": "dequeのrotate",
  "code": "from collections import deque\nd = deque([1, 2, 3])\nd.rotate(1)\nprint(list(d))",
  "answer": "[3, 1, 2]",
  "choices": [
   "[3, 1, 2]",
   "[2, 3, 1]",
   "[1, 2, 3]",
   "[3, 2, 1]"
  ],
  "explain": "rotate(1)はdequeの右端の要素を左端へ1個移す操作です。[1,2,3]なら[3,1,2]になります。負の値は逆方向へ回転させます。循環する順番やラウンドロビンの処理に使えます。",
  "prompt": "次のコードの実行結果は？",
  "kind": "output",
  "alts": [],
  "example": "from collections import deque\nd = deque([1, 2, 3])\nd.rotate(1)\nprint(list(d))"
 },
 {
  "id": "p142",
  "chapter": 9,
  "title": "namedtupleの属性",
  "code": "from collections import namedtuple\nP = namedtuple('P', 'x y')\np = P(2, 5)\nprint(p.x + p[1])",
  "answer": "7",
  "choices": [
   "7",
   "4",
   "10",
   "TypeError"
  ],
  "explain": "namedtupleのPはx,yという名前付きのタプル型です。p.xは2、p[1]は5なので加算結果は7です。名前と添字のどちらも使えますが、通常は意味の伝わる名前を使うと読みやすいです。",
  "prompt": "次のコードの実行結果は？",
  "kind": "output",
  "alts": [],
  "example": "from collections import namedtuple\nP = namedtuple('P', 'x y')\np = P(2, 5)\nprint(p.x + p[1])"
 },
 {
  "id": "p143",
  "chapter": 9,
  "title": "groupbyの連続性",
  "code": "from itertools import groupby\nprint([(k, len(list(g))) for k,g in groupby('aba')])",
  "answer": "[('a', 1), ('b', 1), ('a', 1)]",
  "choices": [
   "[('a', 1), ('b', 1), ('a', 1)]",
   "[('a', 2), ('b', 1)]",
   "[('a', 1), ('b', 1)]",
   "Error"
  ],
  "explain": "groupby('aba')は同じ文字aが離れているため、a,b,aの3グループを作ります。全体のaの出現回数を2として集計する機能ではありません。全体の頻度はCounterが適切です。",
  "prompt": "次のコードの実行結果は？",
  "kind": "output",
  "alts": [],
  "example": "from itertools import groupby\nprint([(k, len(list(g))) for k,g in groupby('aba')])"
 },
 {
  "id": "p144",
  "chapter": 9,
  "title": "permutations",
  "code": "from itertools import permutations\nprint(len(list(permutations('abc', 2))))",
  "answer": "6",
  "choices": [
   "6",
   "3",
   "9",
   "2"
  ],
  "explain": "permutations('abc',2)は順番を区別して2個選ぶのでab,ac,ba,bc,ca,cbの6件です。combinationsならab,ac,bcの3件になります。結果件数が急増するため大規模入力に注意します。",
  "prompt": "次のコードの実行結果は？",
  "kind": "output",
  "alts": [],
  "example": "from itertools import permutations\nprint(len(list(permutations('abc', 2))))"
 },
 {
  "id": "p145",
  "chapter": 9,
  "title": "repeatとzip",
  "code": "from itertools import repeat\nprint(list(zip([1, 2], repeat('x'))))",
  "answer": "[(1, 'x'), (2, 'x')]",
  "choices": [
   "[(1, 'x'), (2, 'x')]",
   "[(1, 'x')]",
   "無限ループ",
   "TypeError"
  ],
  "explain": "repeat('x')はxを無限に繰り返しますが、zipは短い側の[1,2]が尽きると終了します。そのため(1,'x'),(2,'x')の2件です。固定値を他の系列と組み合わせるときに便利です。",
  "prompt": "次のコードの実行結果は？",
  "kind": "output",
  "alts": [],
  "example": "from itertools import repeat\nprint(list(zip([1, 2], repeat('x'))))"
 },
 {
  "id": "p146",
  "chapter": 9,
  "title": "accumulateの初期値",
  "code": "from itertools import accumulate\nprint(list(accumulate([2, 3], initial=10)))",
  "answer": "[10, 12, 15]",
  "choices": [
   "[10, 12, 15]",
   "[12, 15]",
   "[2, 5]",
   "[10, 2, 3]"
  ],
  "explain": "accumulateのinitial=10は累積の開始値も最初の結果に含めます。10、10+2=12、12+3=15と進むため[10,12,15]です。初期残高からの推移などに使えます。",
  "prompt": "次のコードの実行結果は？",
  "kind": "output",
  "alts": [],
  "example": "from itertools import accumulate\nprint(list(accumulate([2, 3], initial=10)))"
 },
 {
  "id": "p147",
  "chapter": 9,
  "title": "bisectの挿入位置",
  "code": "from bisect import bisect_left, bisect_right\na = [1, 2, 2, 3]\nprint(bisect_left(a, 2), bisect_right(a, 2))",
  "answer": "1 3",
  "choices": [
   "1 3",
   "2 2",
   "1 2",
   "0 3"
  ],
  "explain": "bisectはソート済みのリストに対する挿入位置を二分探索で求めます。2の左端がインデックス1、右端の直後が3です。検索は効率的ですがリストへの実際の挿入は要素移動が必要になります。",
  "prompt": "次のコードの実行結果は？",
  "kind": "output",
  "alts": [],
  "example": "from bisect import bisect_left, bisect_right\na = [1, 2, 2, 3]\nprint(bisect_left(a, 2), bisect_right(a, 2))"
 },
 {
  "id": "p148",
  "chapter": 9,
  "title": "partial",
  "code": "from functools import partial\ndef f(a,b): return a-b\ng = partial(f, 10)\nprint(g(3))",
  "answer": "7",
  "choices": [
   "7",
   "-7",
   "13",
   "TypeError"
  ],
  "explain": "partialは関数の一部の引数をあらかじめ固定した呼び出し可能オブジェクトを作ります。partial(f,10)ではa=10が固定され、g(3)でb=3が入り10-3=7です。設定済みコールバックに便利です。",
  "prompt": "次のコードの実行結果は？",
  "kind": "output",
  "alts": [],
  "example": "from functools import partial\ndef f(a,b): return a-b\ng = partial(f, 10)\nprint(g(3))"
 },
 {
  "id": "p149",
  "chapter": 9,
  "title": "reduce",
  "code": "from functools import reduce\nprint(reduce(lambda a,b: a*b, [2,3,4], 1))",
  "answer": "24",
  "choices": [
   "24",
   "9",
   "10",
   "1"
  ],
  "explain": "reduceは前の計算結果と次の要素を順に関数へ渡します。初期値1から1*2=2、2*3=6、6*4=24です。積ならmath.prod、和ならsumのほうが明確な場合があります。",
  "prompt": "次のコードの実行結果は？",
  "kind": "output",
  "alts": [],
  "example": "from functools import reduce\nprint(reduce(lambda a,b: a*b, [2,3,4], 1))"
 },
 {
  "id": "p150",
  "chapter": 9,
  "title": "itemgetterの複数キー",
  "code": "from operator import itemgetter\nprint(itemgetter(2, 0)(['a','b','c']))",
  "answer": "('c', 'a')",
  "choices": [
   "('c', 'a')",
   "['c', 'a']",
   "('a', 'c')",
   "c"
  ],
  "explain": "itemgetter(2,0)は指定した複数の添字を順番に取得する関数を作ります。['a','b','c']の2番はc、0番はaなので('c','a')です。行データから複数列を取り出したり、複数キーでソートしたりできます。",
  "prompt": "次のコードの実行結果は？",
  "kind": "output",
  "alts": [],
  "example": "from operator import itemgetter\nprint(itemgetter(2, 0)(['a','b','c']))"
 },
 {
  "id": "p151",
  "chapter": 3,
  "title": "例外の継承",
  "code": "try:\n    int('x')\nexcept Exception:\n    print('general')\nexcept ValueError:\n    print('value')",
  "answer": "general",
  "choices": [
   "general",
   "value",
   "general value",
   "出力なし"
  ],
  "explain": "ValueErrorはExceptionのサブクラスです。exceptは上から評価し最初に一致したものだけ実行されるため、先にExceptionが捕まえてgeneralと表示します。個別例外を先、広い例外を後に置きます。",
  "prompt": "次のコードの実行結果は？",
  "kind": "output",
  "alts": [],
  "example": "try:\n    int('x')\nexcept Exception:\n    print('general')\nexcept ValueError:\n    print('value')"
 },
 {
  "id": "p152",
  "chapter": 3,
  "title": "finallyとreturn",
  "code": "def f():\n    try:\n        return 1\n    finally:\n        return 2\nprint(f())",
  "answer": "2",
  "choices": [
   "2",
   "1",
   "None",
   "RuntimeError"
  ],
  "explain": "tryのreturn 1が評価された後でもfinallyが実行されます。finallyのreturn 2が保留中のreturnを上書きするため2です。例外まで隠す可能性があり、実務ではfinallyからreturnしない方が安全です。",
  "prompt": "次のコードの実行結果は？",
  "kind": "output",
  "alts": [],
  "example": "def f():\n    try:\n        return 1\n    finally:\n        return 2\nprint(f())"
 },
 {
  "id": "p153",
  "chapter": 3,
  "title": "例外の再送出",
  "code": "try:\n    raise ValueError('bad')\nexcept ValueError:\n    _____",
  "answer": "raise",
  "choices": [
   "raise",
   "raise None",
   "return",
   "pass"
  ],
  "explain": "except内の引数なしraiseは現在処理中の例外を再送出します。エラーをログに記録した後、呼び出し元へ伝える用途に使えます。raise eとの違いとして元のトレースバックを保持する点が重要です。",
  "prompt": "空欄を埋めて例外を再送出する。",
  "kind": "fill",
  "alts": [],
  "example": "try:\n    raise ValueError('bad')\nexcept ValueError:\n    raise"
 },
 {
  "id": "p154",
  "chapter": 3,
  "title": "contextmanagerの後処理",
  "code": "from contextlib import contextmanager\n@contextmanager\ndef cm():\n    print('open')\n    try:\n        yield 5\n    finally:\n        print('close')\nwith cm() as x:\n    print(x)",
  "answer": "open\n5\nclose",
  "choices": [
   "open\n5\nclose",
   "5\nopen\nclose",
   "open\nclose\n5",
   "open\n5"
  ],
  "explain": "with開始時にyieldまで進みopenを表示し、yieldした5をxへ渡します。with本体が終わるとジェネレータが再開しfinallyでcloseを表示します。例外時も資源を解放できる構成です。",
  "prompt": "次のコードの実行結果は？",
  "kind": "output",
  "alts": [],
  "example": "from contextlib import contextmanager\n@contextmanager\ndef cm():\n    print('open')\n    try:\n        yield 5\n    finally:\n        print('close')\nwith cm() as x:\n    print(x)"
 },
 {
  "id": "p155",
  "chapter": 3,
  "title": "withの例外抑制",
  "code": "class C:\n    def __enter__(self): return self\n    def __exit__(self, *args): return True\nwith C():\n    raise ValueError()\nprint('done')",
  "answer": "done",
  "choices": [
   "done",
   "ValueError",
   "True",
   "None"
  ],
  "explain": "withの本体で例外が発生すると__exit__へ例外情報が渡されます。__exit__が真を返すと例外が抑制され、後のprint('done')まで進みます。予期しないエラーを隠さないよう、抑制は意図的に使います。",
  "prompt": "次のコードの実行結果は？",
  "kind": "output",
  "alts": [],
  "example": "class C:\n    def __enter__(self): return self\n    def __exit__(self, *args): return True\nwith C():\n    raise ValueError()\nprint('done')"
 },
 {
  "id": "p156",
  "chapter": 3,
  "title": "matchのガード",
  "code": "x = ('ok', 3)\nmatch x:\n    case ('ok', n) if n > 5: print('large')\n    case ('ok', n): print(n)\n    case _: print('other')",
  "answer": "3",
  "choices": [
   "3",
   "large",
   "other",
   "SyntaxError"
  ],
  "explain": "最初のcaseは構造には一致しますが、ガードn>5がFalseなので実行されません。次のcaseは同じ構造に一致し3を表示します。ガードはパターン一致後に追加条件を評価する仕組みです。",
  "prompt": "次のコードの実行結果は？",
  "kind": "output",
  "alts": [],
  "example": "x = ('ok', 3)\nmatch x:\n    case ('ok', n) if n > 5: print('large')\n    case ('ok', n): print(n)\n    case _: print('other')"
 },
 {
  "id": "p157",
  "chapter": 3,
  "title": "辞書パターン",
  "code": "data = {'id': 7, 'name': 'A'}\nmatch data:\n    case {'id': n}: print(n)\n    case _: print('no')",
  "answer": "7",
  "choices": [
   "7",
   "no",
   "A",
   "KeyError"
  ],
  "explain": "辞書パターンは指定したキーと値の形を確認します。{'id':n}はidキーがあれば余分なnameキーを許容し、7をnに束縛します。厳密にキー数を制限するには追加条件が必要です。",
  "prompt": "次のコードの実行結果は？",
  "kind": "output",
  "alts": [],
  "example": "data = {'id': 7, 'name': 'A'}\nmatch data:\n    case {'id': n}: print(n)\n    case _: print('no')"
 },
 {
  "id": "p158",
  "chapter": 3,
  "title": "yield from",
  "code": "def f():\n    yield from [1, 2]\n    yield 3\nprint(list(f()))",
  "answer": "[1, 2, 3]",
  "choices": [
   "[1, 2, 3]",
   "[[1, 2], 3]",
   "[3]",
   "TypeError"
  ],
  "explain": "yield fromは別のイテラブルやジェネレータへ反復を委譲します。[1,2]から1、2を順に返し、その後yield 3で3を返すのでlistは[1,2,3]です。複数の反復処理を組み合わせるのに向きます。",
  "prompt": "次のコードの実行結果は？",
  "kind": "output",
  "alts": [],
  "example": "def f():\n    yield from [1, 2]\n    yield 3\nprint(list(f()))"
 },
 {
  "id": "p159",
  "chapter": 3,
  "title": "ジェネレータの消費",
  "code": "g = (x*2 for x in range(3))\nprint(next(g), list(g), list(g))",
  "answer": "0 [2, 4] []",
  "choices": [
   "0 [2, 4] []",
   "0 [0, 2, 4] []",
   "2 [4] []",
   "0 [2, 4] [2, 4]"
  ],
  "explain": "printの引数は左から評価されます。next(g)で0を消費し、次のlist(g)が残り2,4を消費します。最後のlist(g)には残りがないため[]です。複数回必要なら結果を保存する設計にしましょう。",
  "prompt": "次のコードの実行結果は？",
  "kind": "output",
  "alts": [],
  "example": "g = (x*2 for x in range(3))\nprint(next(g), list(g), list(g))"
 },
 {
  "id": "p160",
  "chapter": 3,
  "title": "enumerateの開始番号",
  "code": "print(list(enumerate(['a','b'], start=2)))",
  "answer": "[(2, 'a'), (3, 'b')]",
  "choices": [
   "[(2, 'a'), (3, 'b')]",
   "[(0, 'a'), (1, 'b')]",
   "[(2, 'a'), (2, 'b')]",
   "['a', 'b']"
  ],
  "explain": "enumerateは要素に連番を付けるイテレータです。start=2なら最初の番号が2、次が3になります。リストのインデックス自体が変わるわけではありません。CSVのヘッダを考慮した行番号付けに使えます。",
  "prompt": "次のコードの実行結果は？",
  "kind": "output",
  "alts": [],
  "example": "print(list(enumerate(['a','b'], start=2)))"
 },
 {
  "id": "p161",
  "chapter": 3,
  "title": "zipとアンパック",
  "code": "pairs = [(1,'a'),(2,'b')]\nprint(list(zip(*pairs)))",
  "answer": "[(1, 2), ('a', 'b')]",
  "choices": [
   "[(1, 2), ('a', 'b')]",
   "[(1, 'a'), (2, 'b')]",
   "[(1, 2)]",
   "TypeError"
  ],
  "explain": "*pairsは2個のタプルをzipの個別引数に展開します。zip((1,'a'),(2,'b'))は同じ位置の値を集めるので(1,2)と('a','b')になります。行と列を転置する考え方です。",
  "prompt": "次のコードの実行結果は？",
  "kind": "output",
  "alts": [],
  "example": "pairs = [(1,'a'),(2,'b')]\nprint(list(zip(*pairs)))"
 },
 {
  "id": "p162",
  "chapter": 3,
  "title": "辞書内包表記",
  "code": "print({x % 2: x for x in range(4)})",
  "answer": "{0: 2, 1: 3}",
  "choices": [
   "{0: 2, 1: 3}",
   "{0: 0, 1: 1}",
   "{0: 0, 1: 1, 0: 2, 1: 3}",
   "Error"
  ],
  "explain": "range(4)の各xについてx%2をキーにします。0と2はキー0、1と3はキー1を共有するため後の値が上書きします。最終的に{0:2,1:3}です。重複キーを保持したいなら値をリストにまとめます。",
  "prompt": "次のコードの実行結果は？",
  "kind": "output",
  "alts": [],
  "example": "print({x % 2: x for x in range(4)})"
 },
 {
  "id": "p163",
  "chapter": 3,
  "title": "浅いコピーとネスト",
  "code": "a = [[1], [2]]\nb = a.copy()\nb[0].append(3)\nprint(a)",
  "answer": "[[1, 3], [2]]",
  "choices": [
   "[[1, 3], [2]]",
   "[[1], [2]]",
   "[[3], [2]]",
   "Error"
  ],
  "explain": "a.copy()は外側だけをコピーするのでb[0]はa[0]と同じリストです。b[0].append(3)は共有する内部リストを変え、aにも3が見えます。b[0]=別リストとする場合は外側の要素の置換なので挙動が違います。",
  "prompt": "次のコードの実行結果は？",
  "kind": "output",
  "alts": [],
  "example": "a = [[1], [2]]\nb = a.copy()\nb[0].append(3)\nprint(a)"
 },
 {
  "id": "p164",
  "chapter": 3,
  "title": "deepcopy",
  "code": "import copy\na = [[1]]\nb = copy.deepcopy(a)\nb[0].append(2)\nprint(a)",
  "answer": "[[1]]",
  "choices": [
   "[[1]]",
   "[[1, 2]]",
   "[1]",
   "Error"
  ],
  "explain": "copy.deepcopyは内部の可変オブジェクトも再帰的に複製します。この例ではb[0]がa[0]と独立しているため、bに2を追加してもaは[[1]]のままです。必要な範囲だけコピーする方が効率的な場合もあります。",
  "prompt": "次のコードの実行結果は？",
  "kind": "output",
  "alts": [],
  "example": "import copy\na = [[1]]\nb = copy.deepcopy(a)\nb[0].append(2)\nprint(a)"
 },
 {
  "id": "p165",
  "chapter": 3,
  "title": "キーワード展開",
  "code": "def f(a,b): return a-b\nprint(f(**{'b':2,'a':7}))",
  "answer": "5",
  "choices": [
   "5",
   "-5",
   "9",
   "TypeError"
  ],
  "explain": "**は辞書のキーをキーワード引数名として展開します。f(**{'b':2,'a':7})はf(b=2,a=7)と同じなのでa-b=5です。辞書の順番ではなく引数名で対応し、未知のキー等はTypeErrorになります。",
  "prompt": "次のコードの実行結果は？",
  "kind": "output",
  "alts": [],
  "example": "def f(a,b): return a-b\nprint(f(**{'b':2,'a':7}))"
 },
 {
  "id": "p166",
  "chapter": 3,
  "title": "デコレータの順序",
  "code": "def a(f):\n    print('a')\n    return f\ndef b(f):\n    print('b')\n    return f\n@a\n@b\ndef f(): pass",
  "answer": "b\na",
  "choices": [
   "b\na",
   "a\nb",
   "a",
   "出力なし"
  ],
  "explain": "複数のデコレータは定義された関数に近い下側から適用されます。@a @b はf=a(b(f))と同じなのでbのprint、次にaのprintが実行されます。ラップされた関数の呼び出し順と定義時の適用順は区別しましょう。",
  "prompt": "次のコードの実行結果は？",
  "kind": "output",
  "alts": [],
  "example": "def a(f):\n    print('a')\n    return f\ndef b(f):\n    print('b')\n    return f\n@a\n@b\ndef f(): pass"
 },
 {
  "id": "p167",
  "chapter": 4,
  "title": "MRO",
  "code": "class A: x = 1\nclass B(A): x = 2\nclass C(A): x = 3\nclass D(B,C): pass\nprint(D().x)",
  "answer": "2",
  "choices": [
   "2",
   "1",
   "3",
   "AttributeError"
  ],
  "explain": "MROは多重継承で属性やメソッドを探す順序です。D(B,C)の場合はD→B→C→A→objectとなるため最初に見つかるB.xの2を返します。D.mro()で実際の順序を確認できます。",
  "prompt": "次のコードの実行結果は？",
  "kind": "output",
  "alts": [],
  "example": "class A: x = 1\nclass B(A): x = 2\nclass C(A): x = 3\nclass D(B,C): pass\nprint(D().x)"
 },
 {
  "id": "p168",
  "chapter": 4,
  "title": "superと多重継承",
  "code": "class A:\n    def f(self): return 'A'\nclass B(A):\n    def f(self): return 'B'+super().f()\nclass C(A):\n    def f(self): return 'C'+super().f()\nclass D(B,C): pass\nprint(D().f())",
  "answer": "BCA",
  "choices": [
   "BCA",
   "BA",
   "BACA",
   "CA"
  ],
  "explain": "super()は固定の親クラスではなくMRO上の次のクラスへ処理を渡します。DではB.f→C.f→A.fの順に呼ばれ、文字列を連結してBCAになります。協調的な多重継承では各クラスがsuperを適切に呼ぶ必要があります。",
  "prompt": "次のコードの実行結果は？",
  "kind": "output",
  "alts": [],
  "example": "class A:\n    def f(self): return 'A'\nclass B(A):\n    def f(self): return 'B'+super().f()\nclass C(A):\n    def f(self): return 'C'+super().f()\nclass D(B,C): pass\nprint(D().f())"
 },
 {
  "id": "p169",
  "chapter": 4,
  "title": "クラス変数の共有",
  "code": "class A:\n    values = []\na = A(); b = A()\na.values.append(1)\nprint(b.values)",
  "answer": "[1]",
  "choices": [
   "[1]",
   "[]",
   "None",
   "AttributeError"
  ],
  "explain": "values=[]はクラスの定義時に作られる共有リストです。a.values.append(1)はインスタンス属性の新規代入ではなく共有リストの変更なのでbからも[1]が見えます。個別のリストは__init__でself.values=[]と作りましょう。",
  "prompt": "次のコードの実行結果は？",
  "kind": "output",
  "alts": [],
  "example": "class A:\n    values = []\na = A(); b = A()\na.values.append(1)\nprint(b.values)"
 },
 {
  "id": "p170",
  "chapter": 4,
  "title": "インスタンス変数の優先",
  "code": "class A: x = 1\na = A(); a.x = 2\nprint(A.x, a.x)",
  "answer": "1 2",
  "choices": [
   "1 2",
   "2 2",
   "1 1",
   "2 1"
  ],
  "explain": "a.x=2はaにインスタンス属性を作ります。A.xの1は変更されず、a.xは自身の2を優先して参照します。クラス属性をデフォルト値として利用する場合と、インスタンスの状態を保持する場合を区別します。",
  "prompt": "次のコードの実行結果は？",
  "kind": "output",
  "alts": [],
  "example": "class A: x = 1\na = A(); a.x = 2\nprint(A.x, a.x)"
 },
 {
  "id": "p171",
  "chapter": 4,
  "title": "classmethodと継承",
  "code": "class A:\n    @classmethod\n    def make(cls): return cls()\nclass B(A): pass\nprint(type(B.make()).__name__)",
  "answer": "B",
  "choices": [
   "B",
   "A",
   "cls",
   "TypeError"
  ],
  "explain": "classmethodは呼び出したクラスをclsで受け取るのでB.make()のclsはBです。return cls()でBのインスタンスが作られ、型名Bが表示されます。継承先でも機能するファクトリメソッドを実装できます。",
  "prompt": "次のコードの実行結果は？",
  "kind": "output",
  "alts": [],
  "example": "class A:\n    @classmethod\n    def make(cls): return cls()\nclass B(A): pass\nprint(type(B.make()).__name__)"
 },
 {
  "id": "p172",
  "chapter": 4,
  "title": "propertyのsetter",
  "code": "class A:\n    @property\n    def x(self): return 1\na = A()\na.x = 2",
  "answer": "AttributeError",
  "choices": [
   "AttributeError",
   "2",
   "TypeError",
   "正常終了"
  ],
  "explain": "@propertyでgetterだけを定義すると読み取り専用の属性になります。a.x=2は対応するsetterがないためAttributeErrorです。値の代入を許すなら@x.setterで検証処理と内部属性への保存を実装します。",
  "prompt": "どの例外が発生する？",
  "kind": "output",
  "alts": [],
  "example": "class A:\n    @property\n    def x(self): return 1\na = A()\na.x = 2"
 },
 {
  "id": "p173",
  "chapter": 4,
  "title": "dataclassのdefault_factory",
  "code": "from dataclasses import dataclass, field\n@dataclass\nclass A:\n    xs: list = field(default_factory=list)\na=A(); b=A(); a.xs.append(1)\nprint(b.xs)",
  "answer": "[]",
  "choices": [
   "[]",
   "[1]",
   "None",
   "Error"
  ],
  "explain": "field(default_factory=list)はインスタンスの生成ごとにlist()を呼び、新しい空リストを作ります。a.xsへ1を追加してもb.xsは独立しているので[]です。可変デフォルトを共有しないための標準的な書き方です。",
  "prompt": "次のコードの実行結果は？",
  "kind": "output",
  "alts": [],
  "example": "from dataclasses import dataclass, field\n@dataclass\nclass A:\n    xs: list = field(default_factory=list)\na=A(); b=A(); a.xs.append(1)\nprint(b.xs)"
 },
 {
  "id": "p174",
  "chapter": 4,
  "title": "dataclassの比較",
  "code": "from dataclasses import dataclass\n@dataclass\nclass A:\n    x: int\nprint(A(1) == A(1))",
  "answer": "True",
  "choices": [
   "True",
   "False",
   "None",
   "TypeError"
  ],
  "explain": "dataclassは既定で同じクラスのフィールド値を比較する__eq__を生成します。A(1)とA(1)は別インスタンスでも値が一致するためTrueです。isで同一性を確認するとFalseになります。",
  "prompt": "次のコードの実行結果は？",
  "kind": "output",
  "alts": [],
  "example": "from dataclasses import dataclass\n@dataclass\nclass A:\n    x: int\nprint(A(1) == A(1))"
 },
 {
  "id": "p175",
  "chapter": 4,
  "title": "__repr__と__str__",
  "code": "class A:\n    def __repr__(self): return 'R'\n    def __str__(self): return 'S'\na=A()\nprint(a, [a])",
  "answer": "S [R]",
  "choices": [
   "S [R]",
   "R [S]",
   "S [S]",
   "R [R]"
  ],
  "explain": "print(a)は通常__str__を使うのでSです。一方リストの表示は各要素の__repr__を使い[R]になります。__str__は利用者向け、__repr__は開発者向けの情報を意識して実装します。",
  "prompt": "次のコードの実行結果は？",
  "kind": "output",
  "alts": [],
  "example": "class A:\n    def __repr__(self): return 'R'\n    def __str__(self): return 'S'\na=A()\nprint(a, [a])"
 },
 {
  "id": "p176",
  "chapter": 5,
  "title": "Optionalの意味",
  "code": "",
  "answer": "int | None",
  "choices": [
   "int | None",
   "intのみ",
   "Noneのみ",
   "intとstr"
  ],
  "explain": "Optional[int]はintまたはNoneを表し、int | Noneと同じです。引数を省略できるかどうかはデフォルト値で別に決まります。def f(x: int | None)ではxは必須ですが、Noneを渡せます。省略可能にするなら= Noneを追加します。",
  "prompt": "Optional[int]と等価なPython 3.10以降の型表記は？",
  "kind": "knowledge",
  "alts": [],
  "example": "def f(x: int | None = None) -> int:\n    return 0 if x is None else x\nprint(f())"
 },
 {
  "id": "p177",
  "chapter": 5,
  "title": "TypeVar",
  "code": "",
  "answer": "TypeVar('T')",
  "choices": [
   "TypeVar('T')",
   "type('T')",
   "TypeVar[int]",
   "Any('T')"
  ],
  "explain": "TypeVarは複数の型を許しつつ、引数と戻り値の型の関係を表します。T=TypeVar('T')としてdef first(xs:list[T])->Tと書けば、list[int]ならint、list[str]ならstrと推論できます。Anyではこの対応関係が失われます。",
  "prompt": "typingからTypeVarをimport済み。型変数Tを作る式は？",
  "kind": "knowledge",
  "alts": [],
  "example": "from typing import TypeVar\nT = TypeVar('T')\ndef first(xs: list[T]) -> T:\n    return xs[0]\nprint(first([10, 20]))  # 10\nprint(first(['a', 'b']))  # a"
 },
 {
  "id": "p178",
  "chapter": 5,
  "title": "Callableの引数と戻り値",
  "code": "",
  "answer": "Callable[[int], str]",
  "choices": [
   "Callable[[int], str]",
   "Callable[int, str]",
   "Callable[str, int]",
   "Callable[[], int]"
  ],
  "explain": "Callableは呼び出せるものの型を表します。Callable[[int], str]の内側[int]は渡される関数が受け取る引数の型、strはその関数の戻り値型です。execute(func: Callable[[int], str]) -> strなら最後の-> strはexecute自身の戻り値です。funcを渡すときは関数名だけ、func(10)と書くとその関数を実行します。",
  "prompt": "intを1つ受け取りstrを返す関数の型ヒントは？",
  "kind": "knowledge",
  "alts": [],
  "example": "from collections.abc import Callable\n\ndef to_text(x: int) -> str:\n    return str(x * 2)\n\ndef execute(func: Callable[[int], str]) -> str:\n    return func(10)\n\nprint(execute(to_text))  # 20\n# func = to_text → func(10) → to_text(10) → '20'",
  "flow": [
   "Callable[[int], str] → 渡す関数の型",
   "[int] → to_text の引数",
   "str → to_text の戻り値",
   "execute(to_text) → func = to_text",
   "func(10) → to_text(10) → '20'",
   "最後の -> str → execute 自身の戻り値"
  ]
 },
 {
  "id": "p179",
  "chapter": 6,
  "title": "正規表現の貪欲性",
  "code": "import re\nprint(re.search(r'<.*>', '<a><b>').group())",
  "answer": "<a><b>",
  "choices": [
   "<a><b>",
   "<a>",
   "<b>",
   "a"
  ],
  "explain": "正規表現.*は任意の文字を0回以上、可能な限り長く一致させる貪欲な量指定子です。<a><b>では最初の<から最後の>まで一致します。タグ単位で取りたい場合は最短一致やより限定したパターンを使います。",
  "prompt": "次のコードの実行結果は？",
  "kind": "output",
  "alts": [],
  "example": "import re\nprint(re.search(r'<.*>', '<a><b>').group())"
 },
 {
  "id": "p180",
  "chapter": 6,
  "title": "正規表現の最短一致",
  "code": "import re\nprint(re.findall(r'<.*?>', '<a><b>'))",
  "answer": "['<a>', '<b>']",
  "choices": [
   "['<a>', '<b>']",
   "['<a><b>']",
   "['a', 'b']",
   "[]"
  ],
  "explain": ".*?は一致可能な範囲のうち短い方から試す最短一致です。<.*?>は<a>で一度止まり、findallが次の<b>を見つけます。任意のHTMLの解析には正規表現よりHTMLパーサが適しています。",
  "prompt": "次のコードの実行結果は？",
  "kind": "output",
  "alts": [],
  "example": "import re\nprint(re.findall(r'<.*?>', '<a><b>'))"
 },
 {
  "id": "p181",
  "chapter": 6,
  "title": "fullmatch",
  "code": "import re\nprint(bool(re.fullmatch(r'\\d+', '12a')))",
  "answer": "False",
  "choices": [
   "False",
   "True",
   "12",
   "None"
  ],
  "explain": "re.fullmatchは文字列全体がパターンに一致した場合だけMatchを返します。12aには数字以外のaが含まれるためNoneとなりbool(None)はFalseです。入力欄の形式検証にsearchより適した場合があります。",
  "prompt": "次のコードの実行結果は？",
  "kind": "output",
  "alts": [],
  "example": "import re\nprint(bool(re.fullmatch(r'\\d+', '12a')))"
 },
 {
  "id": "p182",
  "chapter": 6,
  "title": "findallの捕捉グループ",
  "code": "import re\nprint(re.findall(r'(\\d+)-([A-Z])','12-A 3-B'))",
  "answer": "[('12', 'A'), ('3', 'B')]",
  "choices": [
   "[('12', 'A'), ('3', 'B')]",
   "['12-A', '3-B']",
   "['12', 'A', '3', 'B']",
   "[]"
  ],
  "explain": "findallで捕捉グループが2つあると、一致ごとに各グループの値をタプルにします。12-Aは('12','A')、3-Bは('3','B')です。グループなしの場合は一致全体を文字列で返します。",
  "prompt": "次のコードの実行結果は？",
  "kind": "output",
  "alts": [],
  "example": "import re\nprint(re.findall(r'(\\d+)-([A-Z])','12-A 3-B'))"
 },
 {
  "id": "p183",
  "chapter": 6,
  "title": "正規表現の置換関数",
  "code": "import re\nprint(re.sub(r'\\d+', lambda m: str(int(m.group())*2), 'a3b4'))",
  "answer": "a6b8",
  "choices": [
   "a6b8",
   "a3b4",
   "6 8",
   "TypeError"
  ],
  "explain": "re.subの置換引数に関数を渡すと一致ごとにMatchが渡されます。m.group()で数字を取り出しintへ変換、2倍してstrへ戻すので3→6、4→8となります。単純な固定文字への置換より柔軟です。",
  "prompt": "次のコードの実行結果は？",
  "kind": "output",
  "alts": [],
  "example": "import re\nprint(re.sub(r'\\d+', lambda m: str(int(m.group())*2), 'a3b4'))"
 },
 {
  "id": "p184",
  "chapter": 6,
  "title": "partition",
  "code": "print('a=b=c'.partition('='))",
  "answer": "('a', '=', 'b=c')",
  "choices": [
   "('a', '=', 'b=c')",
   "('a', 'b', 'c')",
   "['a', 'b=c']",
   "('a=b', '=', 'c')"
  ],
  "explain": "partitionは最初の区切り文字の前、区切り文字自身、後の3要素のタプルを返します。a=b=cなら('a','=','b=c')です。区切りがなければ(元文字列,'','')となり、常に3要素を受け取れます。",
  "prompt": "次のコードの実行結果は？",
  "kind": "output",
  "alts": [],
  "example": "print('a=b=c'.partition('='))"
 },
 {
  "id": "p185",
  "chapter": 6,
  "title": "splitのmaxsplit",
  "code": "print('a,b,c'.split(',',1))",
  "answer": "['a', 'b,c']",
  "choices": [
   "['a', 'b,c']",
   "['a', 'b', 'c']",
   "['a,b', 'c']",
   "['a']"
  ],
  "explain": "split(',',1)では最初のカンマ1個だけを区切りに使うためaとb,cが残ります。CSVの引用符を理解して分割する機能ではないので、CSV処理はcsvモジュールを使います。",
  "prompt": "次のコードの実行結果は？",
  "kind": "output",
  "alts": [],
  "example": "print('a,b,c'.split(',',1))"
 },
 {
  "id": "p186",
  "chapter": 6,
  "title": "f文字列の書式",
  "code": "print(f'{3.14159:.2f}')",
  "answer": "3.14",
  "choices": [
   "3.14",
   "3.1",
   "3.14159",
   "3.15"
  ],
  "explain": "{値:.2f}は数値を小数点以下2桁で文字列に整形します。3.14159は3.14と表示されます。元の浮動小数点値は変わりません。数値の丸めと表示形式の指定を区別しましょう。",
  "prompt": "次のコードの実行結果は？",
  "kind": "output",
  "alts": [],
  "example": "print(f'{3.14159:.2f}')"
 },
 {
  "id": "p187",
  "chapter": 6,
  "title": "Unicode正規化NFKC",
  "code": "import unicodedata\nprint(unicodedata.normalize('NFKC', 'Ａ１'))",
  "answer": "A1",
  "choices": [
   "A1",
   "Ａ１",
   "a1",
   "Error"
  ],
  "explain": "NFKCは互換正規化で全角Ａと１を半角Aと1へ変換します。文字入力の揺れを揃えられますが、丸数字なども変換するため原文保持が必要なデータでは別の検索用値として管理する方法があります。",
  "prompt": "次のコードの実行結果は？",
  "kind": "output",
  "alts": [],
  "example": "import unicodedata\nprint(unicodedata.normalize('NFKC', 'Ａ１'))"
 },
 {
  "id": "p188",
  "chapter": 8,
  "title": "dateのreplace",
  "code": "from datetime import date\nx=date(2026,12,20)\nprint(x.replace(day=1), x)",
  "answer": "2026-12-01 2026-12-20",
  "choices": [
   "2026-12-01 2026-12-20",
   "2026-12-01 2026-12-01",
   "2026-12-20 2026-12-20",
   "Error"
  ],
  "explain": "dateはイミュータブルなためreplace(day=1)は新しい日付を返し、x自身は12月20日のままです。月初日を求めるときに便利です。存在しない日付に置換するとValueErrorになります。",
  "prompt": "次のコードの実行結果は？",
  "kind": "output",
  "alts": [],
  "example": "from datetime import date\nx=date(2026,12,20)\nprint(x.replace(day=1), x)"
 },
 {
  "id": "p189",
  "chapter": 8,
  "title": "timedeltaの正規化",
  "code": "from datetime import timedelta\nt=timedelta(hours=25)\nprint(t.days,t.seconds)",
  "answer": "1 3600",
  "choices": [
   "1 3600",
   "0 90000",
   "1 90000",
   "25 0"
  ],
  "explain": "timedelta(hours=25)は1日と1時間に正規化されます。daysは1、secondsは日未満の3600秒です。総秒数が必要ならtotal_secondsで90000を取得します。",
  "prompt": "次のコードの実行結果は？",
  "kind": "output",
  "alts": [],
  "example": "from datetime import timedelta\nt=timedelta(hours=25)\nprint(t.days,t.seconds)"
 },
 {
  "id": "p190",
  "chapter": 8,
  "title": "月末をまたぐ日付",
  "code": "from datetime import date,timedelta\nprint(date(2024,2,28)+timedelta(days=2))",
  "answer": "2024-03-01",
  "choices": [
   "2024-03-01",
   "2024-03-02",
   "2024-02-30",
   "2024-02-29"
  ],
  "explain": "2024年はうるう年なので2月29日があります。2月28日に1日足すと29日、さらに1日足すと3月1日です。月の日数を手計算せずdatetimeで日付を加算すると境界条件を正しく扱えます。",
  "prompt": "次のコードの実行結果は？",
  "kind": "output",
  "alts": [],
  "example": "from datetime import date,timedelta\nprint(date(2024,2,28)+timedelta(days=2))"
 },
 {
  "id": "p191",
  "chapter": 10,
  "title": "argparseのstore_true",
  "code": "",
  "answer": "action='store_true'",
  "choices": [
   "action='store_true'",
   "type=bool",
   "default=True",
   "action='append'"
  ],
  "explain": "argparseのaction='store_true'はオプションを指定したかどうかをTrue/Falseで管理します。--verbose trueのような値は不要で、--verboseだけを指定します。既定では未指定時Falseです。",
  "prompt": "--verboseを値なしで指定するオプションの設定は？",
  "kind": "knowledge",
  "alts": [],
  "example": "import argparse\np = argparse.ArgumentParser()\np.add_argument('--verbose', action='store_true')\nprint(p.parse_args(['--verbose']).verbose)"
 },
 {
  "id": "p192",
  "chapter": 10,
  "title": "subprocessのエラー検出",
  "code": "",
  "answer": "check=True",
  "choices": [
   "check=True",
   "shell=True",
   "text=True",
   "capture_output=True"
  ],
  "explain": "subprocess.run(...,check=True)は外部プログラムが非ゼロの終了コードを返すとCalledProcessErrorを送出します。コマンドが起動できない場合やタイムアウトも別の例外になるため、適切に処理します。",
  "prompt": "subprocess.runで失敗時に例外を出す指定は？",
  "kind": "knowledge",
  "alts": [],
  "example": "import subprocess\nimport sys\ntry:\n    subprocess.run([sys.executable, '-c', 'raise SystemExit(1)'], check=True)\nexcept subprocess.CalledProcessError as e:\n    print(e.returncode)  # 1"
 },
 {
  "id": "p193",
  "chapter": 11,
  "title": "Pathのsuffix",
  "code": "from pathlib import PurePosixPath\np=PurePosixPath('/tmp/a.tar.gz')\nprint(p.suffix,p.stem)",
  "answer": ".gz a.tar",
  "choices": [
   ".gz a.tar",
   ".tar.gz a",
   ".gz a",
   "tar.gz a.tar"
  ],
  "explain": "suffixは最後の拡張子だけを返すため.gzです。stemは最後の.gzだけを除いたa.tarです。複合拡張子を全部取得するならsuffixesを使います。拡張子だけでファイルの安全性を判断しないようにします。",
  "prompt": "次のコードの実行結果は？",
  "kind": "output",
  "alts": [],
  "example": "from pathlib import PurePosixPath\np=PurePosixPath('/tmp/a.tar.gz')\nprint(p.suffix,p.stem)"
 },
 {
  "id": "p194",
  "chapter": 11,
  "title": "Pathのsuffixes",
  "code": "from pathlib import PurePosixPath\nprint(PurePosixPath('a.tar.gz').suffixes)",
  "answer": "['.tar', '.gz']",
  "choices": [
   "['.tar', '.gz']",
   "['.gz']",
   "['tar.gz']",
   "'.tar.gz'"
  ],
  "explain": "suffixesはa.tar.gzの拡張子部分を一覧にして['.tar','.gz']を返します。suffixは最後の.gzだけです。複数の拡張子を持つアーカイブを判定する用途で違いが役立ちます。",
  "prompt": "次のコードの実行結果は？",
  "kind": "output",
  "alts": [],
  "example": "from pathlib import PurePosixPath\nprint(PurePosixPath('a.tar.gz').suffixes)"
 },
 {
  "id": "p195",
  "chapter": 11,
  "title": "ファイルの追記",
  "code": "",
  "answer": "'a'",
  "choices": [
   "'a'",
   "'w'",
   "'r'",
   "'x'"
  ],
  "explain": "'a'モードは既存内容を維持して末尾に書き込みます。writeには必要に応じて改行を含めます。'w'モードは既存内容を消すため、ログや追記用途で取り違えないようにします。",
  "prompt": "openの追記モードは？",
  "kind": "knowledge",
  "alts": [],
  "example": "with open('log.txt', 'a', encoding='utf-8') as f:\n    f.write('new line\\n')"
 },
 {
  "id": "p196",
  "chapter": 13,
  "title": "JSONのキー型",
  "code": "import json\nprint(json.loads(json.dumps({1:'a'})))",
  "answer": "{'1': 'a'}",
  "choices": [
   "{'1': 'a'}",
   "{1: 'a'}",
   "['a']",
   "TypeError"
  ],
  "explain": "JSONのオブジェクトのキーは文字列です。Pythonの辞書{1:'a'}をdumpsするとキー1は文字列化され、loadsしても整数には自動で戻らないため{'1':'a'}になります。往復で型が変わることに注意します。",
  "prompt": "次のコードの実行結果は？",
  "kind": "output",
  "alts": [],
  "example": "import json\nprint(json.loads(json.dumps({1:'a'})))"
 },
 {
  "id": "p197",
  "chapter": 13,
  "title": "JSONのUnicode",
  "code": "",
  "answer": "ensure_ascii=False",
  "choices": [
   "ensure_ascii=False",
   "indent=False",
   "sort_keys=True",
   "default=str"
  ],
  "explain": "json.dumps(...,ensure_ascii=False)にすると日本語などを\\u形式へエスケープせず、そのままの文字で出力できます。ファイル保存時はencoding='utf-8'も指定しましょう。既定のエスケープ形式も正しいJSONです。",
  "prompt": "json.dumpsで日本語をUnicodeエスケープしない指定は？",
  "kind": "knowledge",
  "alts": [],
  "example": "import json\nprint(json.dumps({'name': '田中'}, ensure_ascii=False))"
 },
 {
  "id": "p198",
  "chapter": 13,
  "title": "TOMLの読み込み",
  "code": "import tomllib\nprint(tomllib.loads('port = 5432')['port'])",
  "answer": "5432",
  "choices": [
   "5432",
   "'5432'",
   "{'port': 5432}",
   "Error"
  ],
  "explain": "tomllibはPython 3.11以降の標準ライブラリで、TOML設定をPythonの辞書として読み込みます。loadsは文字列を受け取り、port = 5432は整数5432になります。tomllibは読み込み専用で書き出し機能はありません。",
  "prompt": "次のコードの実行結果は？",
  "kind": "output",
  "alts": [],
  "example": "import tomllib\nprint(tomllib.loads('port = 5432')['port'])"
 },
 {
  "id": "p199",
  "chapter": 13,
  "title": "TOMLのファイルモード",
  "code": "",
  "answer": "'rb'",
  "choices": [
   "'rb'",
   "'r'",
   "'w'",
   "'a'"
  ],
  "explain": "tomllib.loadはバイナリモードで開いたファイルを受け取ります。open(...,'rb')で読み込むとtomllibがUTF-8のデコードを扱います。文字列を既に持っている場合はtomllib.loadsを使います。",
  "prompt": "tomllib.load用にopenするモードは？",
  "kind": "knowledge",
  "alts": [],
  "example": "import tomllib\nwith open('settings.toml', 'rb') as f:\n    config = tomllib.load(f)"
 },
 {
  "id": "p200",
  "chapter": 13,
  "title": "CSVの行分割",
  "code": "import csv\nprint(next(csv.reader(['a,\"b,c\",d'])))",
  "answer": "['a', 'b,c', 'd']",
  "choices": [
   "['a', 'b,c', 'd']",
   "['a', '\"b', 'c\"', 'd']",
   "['a,b,c,d']",
   "Error"
  ],
  "explain": "CSVでは引用符で囲まれたフィールド内のカンマは区切りとして扱いません。csv.readerはa、b,c、dの3列として解析します。split(',')では4列と誤認するため、実務のCSVは専用モジュールで扱いましょう。",
  "prompt": "次のコードの実行結果は？",
  "kind": "output",
  "alts": [],
  "example": "import csv\nprint(next(csv.reader(['a,\"b,c\",d'])))"
 },
 {
  "id": "p201",
  "chapter": 14,
  "title": "URLのquote_plus",
  "code": "from urllib.parse import quote_plus\nprint(quote_plus('a b+c'))",
  "answer": "a+b%2Bc",
  "choices": [
   "a+b%2Bc",
   "a%20b+c",
   "a+b+c",
   "a%20b%2Bc"
  ],
  "explain": "quote_plusは空白を+へ変換し、元から存在する+を%2Bへエンコードします。a b+cはa+b%2Bcになります。フォーム形式のクエリパラメータで使い、パス用のquoteと区別します。",
  "prompt": "次のコードの実行結果は？",
  "kind": "output",
  "alts": [],
  "example": "from urllib.parse import quote_plus\nprint(quote_plus('a b+c'))"
 },
 {
  "id": "p202",
  "chapter": 14,
  "title": "URLのunquote_plus",
  "code": "from urllib.parse import unquote_plus\nprint(unquote_plus('a+b%2Bc'))",
  "answer": "a b+c",
  "choices": [
   "a b+c",
   "a+b+c",
   "a b c",
   "a%20b+c"
  ],
  "explain": "unquote_plusは+を空白にし、%2Bなどのパーセントエンコードを元の文字へ戻します。a+b%2Bcはa b+cになります。unquoteは+を空白に変えないので用途に応じて選びます。",
  "prompt": "次のコードの実行結果は？",
  "kind": "output",
  "alts": [],
  "example": "from urllib.parse import unquote_plus\nprint(unquote_plus('a+b%2Bc'))"
 },
 {
  "id": "p203",
  "chapter": 14,
  "title": "URLのクエリ解析",
  "code": "from urllib.parse import parse_qs\nprint(parse_qs('a=1&a=2'))",
  "answer": "{'a': ['1', '2']}",
  "choices": [
   "{'a': ['1', '2']}",
   "{'a': '2'}",
   "{'a': [1, 2]}",
   "['1', '2']"
  ],
  "explain": "parse_qsは同じキーが複数回出るクエリを値のリストとして扱います。a=1&a=2は{'a':['1','2']}です。DjangoのQueryDict.getlistに近い考え方で複数選択フォームに便利です。",
  "prompt": "次のコードの実行結果は？",
  "kind": "output",
  "alts": [],
  "example": "from urllib.parse import parse_qs\nprint(parse_qs('a=1&a=2'))"
 },
 {
  "id": "p204",
  "chapter": 16,
  "title": "Mockの呼び出し引数",
  "code": "from unittest.mock import Mock\nm=Mock()\nm(1);m(2)\nprint(m.call_count)",
  "answer": "2",
  "choices": [
   "2",
   "1",
   "0",
   "None"
  ],
  "explain": "Mockは呼び出されるごとに履歴を保存します。m(1)とm(2)でcall_countは2です。具体的な引数はcall_args_list、最後の呼び出しはcall_argsで確認できます。",
  "prompt": "次のコードの実行結果は？",
  "kind": "output",
  "alts": [],
  "example": "from unittest.mock import Mock\nm=Mock()\nm(1);m(2)\nprint(m.call_count)"
 },
 {
  "id": "p205",
  "chapter": 16,
  "title": "Mockのside_effect",
  "code": "from unittest.mock import Mock\nm=Mock(side_effect=[10,20])\nprint(m(),m())",
  "answer": "10 20",
  "choices": [
   "10 20",
   "20 10",
   "10 10",
   "Error"
  ],
  "explain": "Mock(side_effect=[10,20])では呼び出すたびに順に10、20が返ります。printの引数は左から評価されるので10 20です。再試行など複数回で結果が変わる処理をテストできます。",
  "prompt": "次のコードの実行結果は？",
  "kind": "output",
  "alts": [],
  "example": "from unittest.mock import Mock\nm=Mock(side_effect=[10,20])\nprint(m(),m())"
 },
 {
  "id": "p206",
  "chapter": 16,
  "title": "patchの対象",
  "code": "",
  "answer": "利用側のモジュール名.名前",
  "choices": [
   "利用側のモジュール名.名前",
   "常に定義元の名前",
   "常にbuiltins",
   "クラス名のみ"
  ],
  "explain": "viewsがfrom services import sendとして読み込んだ名前はviewsの名前空間に存在します。そのためviews.sendをpatchするのが原則です。定義元だけを変更しても利用側が既に保持する参照は置き換わらない場合があります。",
  "prompt": "from services import sendをviews.pyで使用する場合、原則どこをpatchする？",
  "kind": "knowledge",
  "alts": [],
  "example": "# views.py: from services import send\nfrom unittest.mock import patch\n# views モジュールが存在する環境で使用\nwith patch('views.send') as mock_send:\n    pass"
 },
 {
  "id": "p207",
  "chapter": 16,
  "title": "assert_called_once_with",
  "code": "",
  "answer": "assert_called_once_with(1)",
  "choices": [
   "assert_called_once_with(1)",
   "assert_called_once(1)",
   "assertEqual(1)",
   "assert_called(1)"
  ],
  "explain": "assert_called_once_with(1)はMockが1回だけ、かつ引数1で呼び出されたことを確認します。assert_called_onceは回数だけ、assert_called_withは最後の呼び出し引数を確認します。重要な外部処理の呼び出し仕様をテストできます。",
  "prompt": "Mockが引数1で1回だけ呼ばれたことを確認するメソッドは？",
  "kind": "knowledge",
  "alts": [],
  "example": "from unittest.mock import Mock\nm = Mock()\nm(1)\nm.assert_called_once_with(1)"
 },
 {
  "id": "p208",
  "chapter": 17,
  "title": "loggingの例外情報",
  "code": "",
  "answer": "logger.exception('failed')",
  "choices": [
   "logger.exception('failed')",
   "logger.info('failed')",
   "logger.debug('failed')",
   "logger.setLevel('failed')"
  ],
  "explain": "logger.exceptionはexcept内で使うとエラーのメッセージと現在の例外のトレースバックをログに残します。logger.error(...,exc_info=True)に相当します。個人情報や秘密情報をログへ含めないようにしましょう。",
  "prompt": "except内で例外情報をログに出すコードは？",
  "kind": "knowledge",
  "alts": [],
  "example": "import logging\nlogger = logging.getLogger(__name__)\ntry:\n    int('abc')\nexcept ValueError:\n    logger.exception('failed')"
 },
 {
  "id": "p209",
  "chapter": 18,
  "title": "ハッシュのダイジェスト長",
  "code": "import hashlib\nprint(len(hashlib.sha256(b'abc').hexdigest()))",
  "answer": "64",
  "choices": [
   "64",
   "32",
   "256",
   "16"
  ],
  "explain": "sha256のdigest()は32バイト、hexdigest()はそのバイト列を16進数64文字で表現します。入力が短くても出力長は固定です。ファイルの整合性検証に使えますが、ハッシュ値だけで送信者の真正性は保証できません。",
  "prompt": "次のコードの実行結果は？",
  "kind": "output",
  "alts": [],
  "example": "import hashlib\nprint(len(hashlib.sha256(b'abc').hexdigest()))"
 },
 {
  "id": "p210",
  "chapter": 18,
  "title": "Base64の変換",
  "code": "import base64\nprint(base64.b64encode(b'abc'))",
  "answer": "b'YWJj'",
  "choices": [
   "b'YWJj'",
   "'YWJj'",
   "b'abc'",
   "b'616263'"
  ],
  "explain": "Base64はバイナリを文字で表せる形式へ変換します。b64encode(b'abc')はb'YWJj'というbytesを返し、文字列にするにはdecode('ascii')を使います。誰でも復号できるので秘密の暗号化にはなりません。",
  "prompt": "次のコードの実行結果は？",
  "kind": "output",
  "alts": [],
  "example": "import base64\nprint(base64.b64encode(b'abc'))"
 },
 {
  "id": "p211",
  "chapter": 18,
  "title": "HMACの比較",
  "code": "",
  "answer": "hmac.compare_digest(a, b)",
  "choices": [
   "hmac.compare_digest(a, b)",
   "hmac.new(a,b)",
   "a is b",
   "hash(a)==hash(b)"
  ],
  "explain": "hmac.compare_digest(a,b)は比較内容による実行時間差を抑えるよう設計されています。受信署名と自分で計算したHMACを比較する場面で使います。秘密鍵の保護と同じ型・適切な署名形式の確認も必要です。",
  "prompt": "HMACの検証で用いる比較関数は？",
  "kind": "knowledge",
  "alts": [],
  "example": "import hmac\nkey = b'example-only'\nexpected = hmac.digest(key, b'data', 'sha256')\nreceived = expected\nprint(hmac.compare_digest(expected, received))"
 },
 {
  "id": "p212",
  "chapter": 1,
  "title": "pipを実行するPython",
  "code": "",
  "answer": "python -m pip install requests",
  "choices": [
   "python -m pip install requests",
   "pip -m python install requests",
   "python install requests",
   "python -m requests"
  ],
  "explain": "python -m pipは、pythonコマンドで選ばれたインタープリタのpipを起動します。複数Pythonや仮想環境がある場合に別のpipへ誤インストールするリスクを減らせます。python -m pip --versionで対象環境を確認できます。",
  "prompt": "特定のPython環境でpipを実行するコマンドは？",
  "kind": "knowledge",
  "alts": [],
  "example": "python -m pip --version\npython -m pip install requests"
 },
 {
  "id": "p213",
  "chapter": 2,
  "title": "空コンテナの判定",
  "code": "",
  "answer": "if items:",
  "choices": [
   "if items:",
   "if items is True:",
   "if len(items) is True:",
   "if items == True:"
  ],
  "explain": "空のリストや辞書、文字列などは条件式で偽、空でないものは真として扱われます。if items:で非空を判定できます。items is Trueはリストが真偽値Trueそのものかを調べるため別の意味です。",
  "prompt": "リストが空でないことを判定する推奨表現は？",
  "kind": "knowledge",
  "alts": [],
  "example": "items = [1, 2]\nif items:\n    print('データあり')"
 }
];

window.PYTHON_WORK_GROUPS={"01":["基礎・データ操作","変数、条件分岐、for、辞書、リストを組み合わせて業務データを処理する。"],"02":["関数・例外・イテレータ","入力と出力、処理の分割、コールバック、後処理、遅延評価を身につける。"],"03":["クラス設計・継承","インスタンス、継承、オーバーライド、データクラスを現場の設計につなげる。"],"04":["型ヒント・インターフェース","型を読むだけでなく関数の契約を設計し、型検査の対象を明確にする。"],"05":["文字列・正規表現・日時","入力値の正規化、改行、日付、形式チェックを扱う。"],"06":["ファイル・CSV・JSON・設定","ファイル入出力と安全なデータ変換を学ぶ。"],"07":["標準ライブラリ・集計","collections、itertools、functools、Decimalなどの使い分けを学ぶ。"],"08":["Web・DB・非同期","URL、APIの応答、SQLパラメータ、トランザクション、asyncを学ぶ。"],"09":["テスト・保守・セキュリティ","テストの設計、ログ、設定、測定、秘密情報の扱いを学ぶ。"]};
window.PYTHON_WORK_LESSONS=[
 {
  "id": "pywork1",
  "group": "01",
  "title": "予約一覧から有効な予約を抽出",
  "task": "削除フラグが0の予約番号だけをリストにしてください。",
  "hint": "forで辞書を1件ずつ取り出し、ifでフラグを比較します。",
  "code": "rows = [\n    {\"id\": \"A001\", \"del_flg\": 0},\n    {\"id\": \"A002\", \"del_flg\": 1},\n    {\"id\": \"A003\", \"del_flg\": 0},\n]\nresult = []\nfor row in rows:\n    if row[\"del_flg\"] == 0:\n        result.append(row[\"id\"])\nprint(result)",
  "output": "['A001', 'A003']",
  "explain": "rowには各辞書が入ります。条件が成立する場合だけappendが実行されるのでA002は追加されません。辞書アクセスはキー名を指定し、フラグが数値0なのか文字列'0'なのかも確認します。",
  "challenge": "内包表記に書き換える。"
 },
 {
  "id": "pywork2",
  "group": "01",
  "title": "ネストした辞書の値を安全に取得",
  "task": "staffの中のnameを取り出し、staffがない場合は未設定と表示してください。",
  "hint": "getの第2引数で既定値を指定できます。null相当のNoneにも注意。",
  "code": "row = {\"staff\": {\"id\": 1, \"name\": \"田中\"}}\ndef staff_name(row):\n    staff = row.get(\"staff\")\n    if not isinstance(staff, dict):\n        return \"未設定\"\n    return staff.get(\"name\") or \"未設定\"\nprint(staff_name(row))\nprint(staff_name({}))\nprint(staff_name({\"staff\": None}))",
  "output": "田中\n未設定\n未設定",
  "explain": "getでキーの欠落を扱い、isinstanceで内側の値が辞書か確かめます。nameが空文字の場合も未設定扱いする仕様です。0などを有効とする項目ではorの使い方に注意しましょう。",
  "challenge": "nameが空文字なら空文字のまま返す仕様に変更する。"
 },
 {
  "id": "pywork3",
  "group": "01",
  "title": "重複除去と順序の維持",
  "task": "重複する予約番号を消し、最初に現れた順番は維持してください。",
  "hint": "dictのキーは重複せず、挿入順を保持します。",
  "code": "ids = [\"B\", \"A\", \"B\", \"C\", \"A\"]\nunique = list(dict.fromkeys(ids))\nprint(unique)",
  "output": "['B', 'A', 'C']",
  "explain": "dict.fromkeysは値をキーにする辞書を作ります。重複キーは1件にまとまり、挿入順は最初の出現順です。setだけではこの順序を保証できません。",
  "challenge": "通常のforとsetを使う実装に変える。"
 },
 {
  "id": "pywork4",
  "group": "01",
  "title": "複数条件によるソート",
  "task": "部署の昇順、同じ部署なら点数の降順に並べてください。",
  "hint": "sortedのkeyはタプルを返せます。数値の符号を反転します。",
  "code": "rows = [(\"B\", 80), (\"A\", 60), (\"A\", 90)]\nresult = sorted(rows, key=lambda row: (row[0], -row[1]))\nprint(result)",
  "output": "[('A', 90), ('A', 60), ('B', 80)]",
  "explain": "タプル比較は最初の要素から行い、同じなら次の要素を比較します。-90は-60より小さいので点数が高い行が先に来ます。sortedは新しいリストを返します。",
  "challenge": "点数が同じ場合は名前でソートする。"
 },
 {
  "id": "pywork5",
  "group": "01",
  "title": "辞書の値を更新する",
  "task": "複数の削除フラグを指定されたキーだけ1に更新してください。",
  "hint": "キーのリストをforで回して、存在するキーを確認します。",
  "code": "flags = {\"plan1\": 0, \"plan2\": 0, \"plan3\": 0}\ntargets = [\"plan1\", \"plan3\", \"unknown\"]\nfor key in targets:\n    if key in flags:\n        flags[key] = 1\nprint(flags)",
  "output": "{'plan1': 1, 'plan2': 0, 'plan3': 1}",
  "explain": "keyという変数に入った文字列をflags[key]で参照します。存在しないキーを意図せず追加しないようinで確認します。DB更新の場合も更新対象の許可リストを持つと安全です。",
  "challenge": "不明なキーを別リストに集める。"
 },
 {
  "id": "pywork6",
  "group": "02",
  "title": "関数を引数に渡す（Callable）",
  "task": "整数を処理する関数を受け取り、処理結果を文字列として返すexecuteを作ってください。",
  "hint": "Callable[[int], int] はintを受け取ってintを返す関数です。executeの戻り値は別に指定します。",
  "code": "from collections.abc import Callable\n\ndef double(x: int) -> int:\n    return x * 2\n\ndef execute(func: Callable[[int], int]) -> str:\n    return str(func(10))\n\nprint(execute(double))\nprint(type(execute(double)).__name__)",
  "output": "20\nstr",
  "explain": "execute(double) → funcにdoubleの参照が入る → func(10)がdouble(10)を実行 → intの20が戻る → str(20)で文字列に変換。Callable内の[int]はdoubleの引数、次のintはdoubleの戻り値、外側の-> strはexecute自身の戻り値です。",
  "challenge": "triple関数を渡して結果を30にする。"
 },
 {
  "id": "pywork7",
  "group": "02",
  "title": "引数のデフォルト値を安全にする",
  "task": "呼び出すたびに独立したエラー一覧を作る関数を実装してください。",
  "hint": "可変なリストを既定値にせず、Noneから初期化します。",
  "code": "def add_error(message, errors=None):\n    if errors is None:\n        errors = []\n    errors.append(message)\n    return errors\n\nprint(add_error(\"A\"))\nprint(add_error(\"B\"))",
  "output": "['A']\n['B']",
  "explain": "defの既定値は定義時に評価されます。Noneを既定値にし、呼び出すたびに必要なら[]を作れば前回の結果が混ざりません。既存のリストを渡した場合はそのリストを変更します。",
  "challenge": "渡されたリストも変更しない関数にする。"
 },
 {
  "id": "pywork8",
  "group": "02",
  "title": "例外を業務エラーへ変換",
  "task": "数値にできない入力を分かりやすいValueErrorに変換し、原因を保持してください。",
  "hint": "try/except と raise ... from e を使います。",
  "code": "def parse_count(raw):\n    try:\n        return int(raw)\n    except (TypeError, ValueError) as e:\n        raise ValueError(\"件数は整数で入力してください\") from e\n\ntry:\n    parse_count(\"abc\")\nexcept ValueError as e:\n    print(e)\n    print(type(e.__cause__).__name__)",
  "output": "件数は整数で入力してください\nValueError",
  "explain": "intが発生させる例外を捕捉して、業務上の意味を持つ例外へ変換します。from eにより元の原因が__cause__に残ります。広すぎるexceptでプログラムのバグまで隠さないことが重要です。",
  "challenge": "負の整数も入力エラーとして扱う。"
 },
 {
  "id": "pywork9",
  "group": "02",
  "title": "ジェネレータで1件ずつ処理",
  "task": "有効な予約番号だけを遅延生成してください。",
  "hint": "returnで全件のリストを作らず、yieldで1件返します。",
  "code": "def active_ids(rows):\n    for row in rows:\n        if not row[\"deleted\"]:\n            yield row[\"id\"]\n\nrows = [{\"id\": \"A\", \"deleted\": False},\n        {\"id\": \"B\", \"deleted\": True},\n        {\"id\": \"C\", \"deleted\": False}]\ng = active_ids(rows)\nprint(next(g))\nprint(list(g))",
  "output": "A\n['C']",
  "explain": "関数の呼び出しはジェネレータを作るだけです。nextでAを得て一時停止し、listで再開するとBを飛ばしCだけ返します。大きなCSVやQuerySetの逐次処理に応用できますが、消費済みデータは再取得できません。",
  "challenge": "全件を再度処理するためジェネレータを作り直す。"
 },
 {
  "id": "pywork10",
  "group": "02",
  "title": "デコレータで処理ログを追加",
  "task": "関数の引数・戻り値を維持したまま開始と終了のログを追加してください。",
  "hint": "wraps、*args、**kwargs、try/finallyを組み合わせます。",
  "code": "from functools import wraps\n\ndef trace(func):\n    @wraps(func)\n    def wrapper(*args, **kwargs):\n        print(\"start\")\n        try:\n            return func(*args, **kwargs)\n        finally:\n            print(\"end\")\n    return wrapper\n\n@trace\ndef add(a, b):\n    return a + b\n\nprint(add(2, 3))",
  "output": "start\nend\n5",
  "explain": "@traceはadd=trace(add)と同じです。wrapperが任意の引数を受け取り元のaddを実行し、finallyでログを出して結果を返します。wrapsは名前等を維持します。",
  "challenge": "例外が起きた場合にもendが出ることを確認する。"
 },
 {
  "id": "pywork11",
  "group": "03",
  "title": "親クラスの一部だけ変更する",
  "task": "共通取込クラスのrunはそのまま利用し、子クラスではvalidateだけ上書きしてください。",
  "hint": "同じ名前のメソッドを子で再定義します。",
  "code": "class BaseImporter:\n    def validate(self, row):\n        return bool(row.get(\"name\"))\n    def run(self, row):\n        return \"OK\" if self.validate(row) else \"NG\"\n\nclass BookingImporter(BaseImporter):\n    def validate(self, row):\n        return super().validate(row) and bool(row.get(\"date\"))\n\nprint(BookingImporter().run({\"name\": \"A\"}))\nprint(BookingImporter().run({\"name\": \"A\", \"date\": \"2026-12-01\"}))",
  "output": "NG\nOK",
  "explain": "runは親の定義を継承しますが、self.validateは実際のインスタンスの子メソッドを呼びます。super().validateで親の共通チェックを再利用し、子の要件だけ追加します。Djangoの共通処理クラスにも応用できます。",
  "challenge": "子クラスに予約番号の必須チェックを追加する。"
 },
 {
  "id": "pywork12",
  "group": "03",
  "title": "インスタンス属性とproperty",
  "task": "件数を保持するクラスを作り、負数を設定できないようにしてください。",
  "hint": "setterで検証し、内部属性に保存します。",
  "code": "class BookingCount:\n    def __init__(self, count):\n        self.count = count\n    @property\n    def count(self):\n        return self._count\n    @count.setter\n    def count(self, value):\n        if value < 0:\n            raise ValueError(\"negative\")\n        self._count = value\n\nc = BookingCount(3)\nprint(c.count)\ntry:\n    c.count = -1\nexcept ValueError:\n    print(\"NG\")",
  "output": "3\nNG",
  "explain": "self.countへの代入はsetterを通ります。内部では別の属性_countへ値を保存し、getterで返します。setter内でself.countへ再代入すると再帰するため注意します。",
  "challenge": "整数以外も拒否する。"
 },
 {
  "id": "pywork13",
  "group": "03",
  "title": "dataclassで予約データを定義",
  "task": "予約番号と担当者リストを持ち、リストをインスタンス間で共有しないクラスを作ってください。",
  "hint": "field(default_factory=list)を使います。",
  "code": "from dataclasses import dataclass, field\n\n@dataclass\nclass Booking:\n    id: str\n    staff: list[str] = field(default_factory=list)\n\na = Booking(\"A\")\nb = Booking(\"B\")\na.staff.append(\"田中\")\nprint(a.staff, b.staff)",
  "output": "['田中'] []",
  "explain": "dataclassはフィールドから初期化処理などを生成します。default_factoryはインスタンスごとにlist()を呼ぶためa.staffとb.staffは別々のリストです。型ヒントは実行時検証ではありません。",
  "challenge": "削除フラグのフィールドを追加する。"
 },
 {
  "id": "pywork14",
  "group": "03",
  "title": "クラスメソッドで辞書から生成",
  "task": "辞書からBookingインスタンスを生成するfrom_dictを作ってください。",
  "hint": "classmethodはclsを受け取るのでcls(...)で生成できます。",
  "code": "from dataclasses import dataclass\n\n@dataclass\nclass Booking:\n    id: str\n    qty: int\n\n    @classmethod\n    def from_dict(cls, row):\n        return cls(id=row[\"id\"], qty=int(row[\"qty\"]))\n\nprint(Booking.from_dict({\"id\": \"A\", \"qty\": \"3\"}))",
  "output": "Booking(id='A', qty=3)",
  "explain": "from_dictは代替コンストラクタです。clsが呼び出し元のクラスを参照するため、適切な継承先でも生成できます。入力の変換処理を1箇所にまとめられます。",
  "challenge": "qtyが空欄ならValueErrorを発生させる。"
 },
 {
  "id": "pywork15",
  "group": "04",
  "title": "Optionalとデフォルト引数を区別",
  "task": "Noneなら全件、数値なら指定件数を返す関数を作ってください。",
  "hint": "int | None は値の型、=Noneは引数の省略を許可する指定です。",
  "code": "def select_rows(rows: list[str], limit: int | None = None) -> list[str]:\n    if limit is None:\n        return rows.copy()\n    return rows[:limit]\n\nprint(select_rows([\"A\", \"B\"]))\nprint(select_rows([\"A\", \"B\"], 0))",
  "output": "['A', 'B']\n[]",
  "explain": "Noneと0をis Noneで区別します。limit=0は空リストを返す仕様です。if not limitだと0もNone扱いするため誤りになります。",
  "challenge": "負のlimitを拒否する。"
 },
 {
  "id": "pywork16",
  "group": "04",
  "title": "TypedDictで辞書の構造を表す",
  "task": "予約番号が文字列、件数が整数の辞書を型ヒントで定義してください。",
  "hint": "typing.TypedDictは決まったキー構造を静的に記述します。",
  "code": "from typing import TypedDict\n\nclass BookingRow(TypedDict):\n    id: str\n    qty: int\n\ndef total(rows: list[BookingRow]) -> int:\n    return sum(row[\"qty\"] for row in rows)\n\nrows: list[BookingRow] = [{\"id\": \"A\", \"qty\": 2}, {\"id\": \"B\", \"qty\": 3}]\nprint(total(rows))",
  "output": "5",
  "explain": "TypedDictは普通の辞書のキーと値の型を静的に表します。エディタや型検査がキーの誤字や型違いを検出しやすくなります。実行時の入力検証は別に必要です。",
  "challenge": "担当者名を追加し、NotRequiredで任意項目にする。"
 },
 {
  "id": "pywork17",
  "group": "04",
  "title": "TypeVarとジェネリック関数",
  "task": "リストの先頭を取り出す関数に、入力要素と戻り値が同じ型になる注釈を付けてください。",
  "hint": "T=TypeVar('T')で同じ型変数を使います。",
  "code": "from typing import TypeVar\n\nT = TypeVar(\"T\")\n\ndef first(values: list[T]) -> T:\n    return values[0]\n\nprint(first([1, 2]))\nprint(first([\"A\", \"B\"]))",
  "output": "1\nA",
  "explain": "Tは呼び出しごとに入力の要素型に対応する型変数です。list[int]なら戻り値int、list[str]ならstrと型検査が推論できます。空リストの場合はIndexErrorになるので契約を明確にします。",
  "challenge": "空ならNoneを返す -> T | None に変える。"
 },
 {
  "id": "pywork18",
  "group": "04",
  "title": "Protocolで必要な操作だけ定義",
  "task": "saveメソッドを持つ任意のオブジェクトを関数の引数にできる型を作ってください。",
  "hint": "Protocolは継承関係より必要なメソッドの形を記述します。",
  "code": "from typing import Protocol\n\nclass Saver(Protocol):\n    def save(self, value: str) -> None: ...\n\nclass ConsoleSaver:\n    def save(self, value: str) -> None:\n        print(value)\n\ndef execute(saver: Saver) -> None:\n    saver.save(\"予約A\")\n\nexecute(ConsoleSaver())",
  "output": "予約A",
  "explain": "ConsoleSaverはSaverを明示的に継承していませんが、saveの型が合うので静的にはSaverとして扱えます。依存をインターフェースに向けるとテスト用の代替実装も渡せます。",
  "challenge": "リストへ保存するMemorySaverを追加する。"
 },
 {
  "id": "pywork19",
  "group": "04",
  "title": "SequenceとIterableの違い",
  "task": "リストだけでなくタプルやジェネレータも集計できる型注釈を付けてください。",
  "hint": "反復だけ必要ならcollections.abc.Iterableを使います。",
  "code": "from collections.abc import Iterable\n\ndef total(values: Iterable[int]) -> int:\n    return sum(values)\n\nprint(total([1, 2]))\nprint(total((3, 4)))\nprint(total(x for x in range(3)))",
  "output": "3\n7\n3",
  "explain": "Iterableはforで値を取り出せるものを表します。Sequenceは添字や長さなどの操作も想定します。必要な機能だけを型に要求すると使えるデータが広がります。",
  "challenge": "先頭の値を添字で取る関数をSequenceで型付けする。"
 },
 {
  "id": "pywork20",
  "group": "05",
  "title": "文字列の改行とバックスラッシュ",
  "task": "実際の改行と、バックスラッシュ+nの2文字を区別して置換してください。",
  "hint": "reprを使うと見えない文字を確認できます。",
  "code": "actual = \"A\\nB\"\nliteral = r\"A\\nB\"\nprint(repr(actual))\nprint(repr(literal))\nprint(actual.replace(\"\\n\", \" \"))\nprint(literal.replace(r\"\\n\", \" \"))",
  "output": "'A\\nB'\n'A\\\\nB'\nA B\nA B",
  "explain": "ソースコードの '\\n' は実際の改行1文字、r'\\n' はバックスラッシュとnの2文字です。replaceの対象を実データに合わせる必要があります。CSVとExcel間の変換で特に重要です。",
  "challenge": "literalを実際の改行へ変換する。"
 },
 {
  "id": "pywork21",
  "group": "05",
  "title": "全角・半角と空白の入力揺れ",
  "task": "全角英数字と前後の空白を正規化して予約IDにしてください。",
  "hint": "unicodedata.normalizeとstripを組み合わせます。",
  "code": "import unicodedata\n\ndef normalize_id(raw: str) -> str:\n    return unicodedata.normalize(\"NFKC\", raw).strip()\n\nprint(normalize_id(\"  Ａ００１　\"))",
  "output": "A001",
  "explain": "NFKCで互換文字を変換し、stripで両端の空白を消します。文字列は不変なので処理結果を返して利用します。意味のある文字の違いまで消すことがあるため適用範囲は要件で決めます。",
  "challenge": "小文字も大文字へ統一する。"
 },
 {
  "id": "pywork22",
  "group": "05",
  "title": "正規表現で予約IDを検証",
  "task": "英大文字1文字＋ASCII数字3文字のIDだけを許可してください。",
  "hint": "re.fullmatchで文字列全体を判定します。",
  "code": "import re\ndef valid_id(value):\n    return re.fullmatch(r\"[A-Z][0-9]{3}\", value) is not None\nfor value in [\"A001\", \"A01\", \"a001\", \"A001X\"]:\n    print(value, valid_id(value))",
  "output": "A001 True\nA01 False\na001 False\nA001X False",
  "explain": "[A-Z]は大文字1文字、[0-9]{3}は数字3文字です。fullmatchで余分な文字があっても拒否できます。\\dはUnicode数字も含むためASCII限定なら[0-9]が明確です。",
  "challenge": "接頭辞をAまたはBのみに限定する。"
 },
 {
  "id": "pywork23",
  "group": "05",
  "title": "月初と翌月初を求める",
  "task": "指定された月の検索範囲を月初以上・翌月初未満で作ってください。",
  "hint": "date.replaceとtimedeltaで12月の年越しも扱います。",
  "code": "from datetime import date, timedelta\n\nd = date(2026, 12, 23)\nstart = d.replace(day=1)\nend = (start.replace(day=28) + timedelta(days=4)).replace(day=1)\nprint(start, end)",
  "output": "2026-12-01 2027-01-01",
  "explain": "まず月初へ置換し、同じ月の28日から4日進めると必ず翌月に入ります。その日を1日に置換します。日時の検索では終了時刻を翌月初未満にすると秒以下の取りこぼしも避けられます。",
  "challenge": "2月・うるう年で試す。"
 },
 {
  "id": "pywork24",
  "group": "05",
  "title": "日付文字列の検証と変換",
  "task": "日付文字列をdateに変換し、存在しない日付を拒否してください。",
  "hint": "date.fromisoformatはISO形式を解析し、不正な日付でValueErrorです。",
  "code": "from datetime import date\nfor raw in [\"2026-12-01\", \"2026-02-30\"]:\n    try:\n        print(date.fromisoformat(raw))\n    except ValueError:\n        print(\"invalid\")",
  "output": "2026-12-01\ninvalid",
  "explain": "文字列の形式だけでなく実在する日付か確認できます。日付の比較や加算を文字列ではなくdateで行うと安全です。厳密にYYYY-MM-DDだけを許すなら形式の追加検証も検討します。",
  "challenge": "開始日と終了日の前後関係も検証する。"
 },
 {
  "id": "pywork25",
  "group": "06",
  "title": "CSVのヘッダーと型変換",
  "task": "CSVから予約番号と件数を読み、件数を整数にしてください。",
  "hint": "DictReaderとintを使い、引用符はcsvに任せます。",
  "code": "import csv\nfrom io import StringIO\n\ntext = \"id,qty\\nA,2\\nB,3\\n\"\nrows = []\nfor row in csv.DictReader(StringIO(text)):\n    rows.append({\"id\": row[\"id\"], \"qty\": int(row[\"qty\"])})\nprint(rows)",
  "output": "[{'id': 'A', 'qty': 2}, {'id': 'B', 'qty': 3}]",
  "explain": "DictReaderはヘッダーをキーにします。CSVのセルは基本的に文字列なので数値列はintで変換します。実ファイルではencodingとnewline=''を指定し、必須ヘッダーを検証します。",
  "challenge": "qtyが空欄の行をエラーとして集める。"
 },
 {
  "id": "pywork26",
  "group": "06",
  "title": "CSV取込で全行のエラーを集める",
  "task": "行番号付きで不正な件数を検出し、正常データとエラー一覧を分けてください。",
  "hint": "enumerate(start=2)とtry/exceptで各行を処理します。",
  "code": "import csv\nfrom io import StringIO\n\ntext = \"id,qty\\nA,2\\nB,x\\nC,-1\\n\"\nvalid, errors = [], []\nfor line, row in enumerate(csv.DictReader(StringIO(text)), start=2):\n    try:\n        qty = int(row[\"qty\"])\n        if qty < 0:\n            raise ValueError()\n        valid.append((row[\"id\"], qty))\n    except (ValueError, TypeError):\n        errors.append(f\"{line}行目: 件数不正\")\nprint(valid)\nprint(errors)",
  "output": "[('A', 2)]\n['3行目: 件数不正', '4行目: 件数不正']",
  "explain": "ヘッダーを1行目として論理レコード番号を2から付けます。各行の検証失敗を集約するため全件を確認できます。セル内改行がある場合、実ファイルの物理行番号とは異なる点に注意します。DB更新はエラーの有無を確認してから行います。",
  "challenge": "必須IDが空欄の場合もエラーにする。"
 },
 {
  "id": "pywork27",
  "group": "06",
  "title": "CSVのセル内改行を扱う",
  "task": "引用符付きの改行を含むセルを正しく読み取ってください。",
  "hint": "csv.readerに文字列をファイルとして渡します。",
  "code": "import csv\nfrom io import StringIO\n\ntext = 'id,name\\n1,\"予約\\nA\"\\n'\nrows = list(csv.DictReader(StringIO(text)))\nprint(repr(rows[0][\"name\"]))",
  "output": "'予約\\nA'",
  "explain": "CSVの引用符内の改行は同じフィールドの一部です。splitlinesやsplit(',')で自力分割すると構造を壊します。csvモジュールは引用符を解釈してセルの値を復元します。",
  "challenge": "csv.writerで同じ値を書き出し、再度読み込む。"
 },
 {
  "id": "pywork28",
  "group": "06",
  "title": "JSON応答とネストの型",
  "task": "JSON文字列から予約一覧を読み、合計を計算してJSONとして返してください。",
  "hint": "loadsで変換し、dumpsで文字列へ戻します。",
  "code": "import json\n\nraw = '{\"rows\":[{\"qty\":2},{\"qty\":3}]}'\ndata = json.loads(raw)\ntotal = sum(row[\"qty\"] for row in data[\"rows\"])\nprint(json.dumps({\"合計\": total}, ensure_ascii=False))",
  "output": "{\"合計\": 5}",
  "explain": "loadsで辞書とリストを作り、rowsキーの中の各辞書からqtyを取り出します。dumpsはレスポンスに利用できるJSON文字列を作ります。外部JSONの構造・型を前提にしすぎないよう検証します。",
  "challenge": "qtyが文字列だった場合の仕様を決める。"
 },
 {
  "id": "pywork29",
  "group": "06",
  "title": "pathlibでファイルを読み書き",
  "task": "一時ディレクトリ内でUTF-8ファイルを作成し、読み戻してください。",
  "hint": "TemporaryDirectoryとPath.write_text/read_textを使います。",
  "code": "from pathlib import Path\nfrom tempfile import TemporaryDirectory\n\nwith TemporaryDirectory() as folder:\n    path = Path(folder) / \"report.txt\"\n    path.write_text(\"予約A\", encoding=\"utf-8\")\n    print(path.read_text(encoding=\"utf-8\"))\n    print(path.suffix)",
  "output": "予約A\n.txt",
  "explain": "withが一時フォルダを管理し、/でパスを作ります。文字コードを明示して読み書きします。実ファイルのwrite_textは上書きするため既存データの保護を検討します。",
  "challenge": "複数ファイルを作りglobで一覧を取得する。"
 },
 {
  "id": "pywork30",
  "group": "06",
  "title": "TOMLで設定を読み込む",
  "task": "TOMLの設定からDBポートを整数として取り出してください。",
  "hint": "Python3.11以降のtomllib.loadsを使います。",
  "code": "import tomllib\n\nconfig = tomllib.loads(\"[database]\\nport = 5432\\n\")\nprint(config[\"database\"][\"port\"])\nprint(type(config[\"database\"][\"port\"]).__name__)",
  "output": "5432\nint",
  "explain": "TOMLのセクションはネストした辞書になり、整数などは対応するPython型で読み込まれます。tomllibは読み込み専用です。パスワードなどの秘密値を公開設定ファイルへ含めないようにしましょう。",
  "challenge": "timeoutという整数設定を追加する。"
 },
 {
  "id": "pywork31",
  "group": "07",
  "title": "部署別の件数を集計する",
  "task": "部署ごとに件数を加算した辞書を作ってください。",
  "hint": "defaultdict(int)は初回アクセスで0を作ります。",
  "code": "from collections import defaultdict\nrows = [(\"A\", 2), (\"B\", 3), (\"A\", 4)]\ntotals = defaultdict(int)\nfor dept, qty in rows:\n    totals[dept] += qty\nprint(dict(totals))",
  "output": "{'A': 6, 'B': 3}",
  "explain": "タプルをdeptとqtyにアンパックします。最初のAは0+2、Bは0+3、次のAは2+4です。SQLのGROUP BYとSUMに似た集計をPythonで実装しています。",
  "challenge": "件数の合計ではなく行数を集計する。"
 },
 {
  "id": "pywork32",
  "group": "07",
  "title": "グループごとに予約一覧を作る",
  "task": "部署ごとに予約番号をリストにまとめてください。",
  "hint": "defaultdict(list)で部署別のリストを自動生成します。",
  "code": "from collections import defaultdict\nrows = [(\"A\", \"R1\"), (\"B\", \"R2\"), (\"A\", \"R3\")]\ngroups = defaultdict(list)\nfor dept, booking_id in rows:\n    groups[dept].append(booking_id)\nprint(dict(groups))",
  "output": "{'A': ['R1', 'R3'], 'B': ['R2']}",
  "explain": "未登録の部署にアクセスすると独立したリストが生成されます。既存部署では同じリストへappendします。辞書に値を1個ずつ上書きする場合と違い、複数予約を保持できます。",
  "challenge": "各リストの長さを部署別辞書として作る。"
 },
 {
  "id": "pywork33",
  "group": "07",
  "title": "Decimalで金額を計算する",
  "task": "0.1と0.2を十進数として正確に足してください。",
  "hint": "Decimalは文字列から生成します。",
  "code": "from decimal import Decimal\na = Decimal(\"0.1\")\nb = Decimal(\"0.2\")\nprint(a + b)\nprint(0.1 + 0.2)",
  "output": "0.3\n0.30000000000000004",
  "explain": "floatは二進浮動小数点なので一部の十進小数を正確に表現できません。Decimalを文字列から生成すると意図した十進数を保持できます。金額の端数処理では丸め規則も明示します。",
  "challenge": "quantizeで小数点以下2桁へ丸める。"
 },
 {
  "id": "pywork34",
  "group": "07",
  "title": "isliceで先頭だけ取得する",
  "task": "多数の値を生成するイテレータから最初の3件だけ取り出してください。",
  "hint": "itertools.isliceは全件をリストにする必要がありません。",
  "code": "from itertools import islice, count\nvalues = count(100, 10)\nprint(list(islice(values, 3)))\nprint(next(values))",
  "output": "[100, 110, 120]\n130",
  "explain": "countは無限イテレータですがisliceで消費する件数を制限できます。3件取り出した後の次の値は130です。無限イテレータを直接listへ変換してはいけません。",
  "challenge": "開始値とステップを変える。"
 },
 {
  "id": "pywork35",
  "group": "07",
  "title": "Enumで状態を表現する",
  "task": "予約の状態を文字列コード付きのEnumにして、生の入力から状態へ変換してください。",
  "hint": "Enumクラスを値で呼び出します。",
  "code": "from enum import Enum\n\nclass Status(Enum):\n    OPEN = \"open\"\n    CLOSED = \"closed\"\n\nstatus = Status(\"open\")\nprint(status.name, status.value)\nprint(status is Status.OPEN)",
  "output": "OPEN open\nTrue",
  "explain": "Enumで許可された状態を名前付きで表現します。Status('open')は既存のメンバーを取得し、未定義値ならValueErrorになります。DB保存には通常valueを用いるなど仕様を揃えます。",
  "challenge": "CANCELLEDを追加し、不正状態の入力を捕捉する。"
 },
 {
  "id": "pywork36",
  "group": "08",
  "title": "URLクエリを安全に組み立てる",
  "task": "担当者名に空白や&が含まれても検索URLを正しく作ってください。",
  "hint": "urllib.parse.urlencodeで値をエンコードします。",
  "code": "from urllib.parse import urlencode, parse_qs\nquery = urlencode({\"name\": \"A & B\", \"page\": 2})\nprint(query)\nprint(parse_qs(query))",
  "output": "name=A+%26+B&page=2\n{'name': ['A & B'], 'page': ['2']}",
  "explain": "urlencodeは空白や&を適切にエンコードします。&を値の一部として送るため%26になります。parse_qsで元の文字列が得られ、数値もクエリ上は文字列です。",
  "challenge": "複数担当者をdoseq=Trueで送る。"
 },
 {
  "id": "pywork37",
  "group": "08",
  "title": "API応答から必要な項目を取得する",
  "task": "模擬API応答のstatusとbodyを検証し、予約一覧を返してください。",
  "hint": "ステータスを先に確認し、JSONを解析して型を確かめます。",
  "code": "import json\n\ndef read_response(status: int, body: str) -> list:\n    if not 200 <= status < 300:\n        raise ValueError(f\"HTTP {status}\")\n    data = json.loads(body)\n    if not isinstance(data, dict) or not isinstance(data.get(\"rows\"), list):\n        raise ValueError(\"invalid response\")\n    return data[\"rows\"]\n\nprint(read_response(200, '{\"rows\":[{\"id\":\"A\"}]}'))",
  "output": "[{'id': 'A'}]",
  "explain": "通信結果の成功とデータ形式の正しさは別問題です。まずHTTPステータスを判定し、次にJSONを解析してrowsがリストか確認します。この教材は実際のAPIへ通信しません。",
  "challenge": "HTTP 500や壊れたJSONで例外を確認する。"
 },
 {
  "id": "pywork38",
  "group": "08",
  "title": "SQLパラメータで検索する",
  "task": "SQLiteの一時DBで、文字列連結を使わず予約IDを検索してください。",
  "hint": "executeの第2引数にパラメータを渡します。SQLiteは?を使います。",
  "code": "import sqlite3\nfrom contextlib import closing\n\nwith closing(sqlite3.connect(\":memory:\")) as conn:\n    conn.execute(\"CREATE TABLE booking (id TEXT, qty INTEGER)\")\n    conn.execute(\"INSERT INTO booking VALUES (?, ?)\", (\"A\", 2))\n    row = conn.execute(\"SELECT qty FROM booking WHERE id = ?\", (\"A\",)).fetchone()\n    print(row[0])",
  "output": "2",
  "explain": "SQL文字列と値を分けることで、入力値をSQL構文として連結しない形になります。単一要素タプルは('A',)です。PostgreSQLのpsycopgではプレースホルダの書式が異なるので利用するドライバの仕様に従います。",
  "challenge": "存在しないIDならNoneを返すようにする。"
 },
 {
  "id": "pywork39",
  "group": "08",
  "title": "トランザクションで一括更新",
  "task": "2件目の更新が失敗したら1件目も取り消されることを確認してください。",
  "hint": "SQLiteのconnectionをwithで使い、例外時のrollbackを利用します。",
  "code": "import sqlite3\nfrom contextlib import closing\n\nwith closing(sqlite3.connect(\":memory:\")) as conn:\n    conn.execute(\"CREATE TABLE t (id INTEGER PRIMARY KEY)\")\n    try:\n        with conn:\n            conn.execute(\"INSERT INTO t VALUES (1)\")\n            conn.execute(\"INSERT INTO t VALUES (1)\")\n    except sqlite3.IntegrityError:\n        print(\"rollback\")\n    print(conn.execute(\"SELECT COUNT(*) FROM t\").fetchone()[0])",
  "output": "rollback\n0",
  "explain": "同じ主キー1を2回INSERTすると2回目に整合性エラーが発生します。with connの退出時に例外が伝わるためトランザクションがロールバックされ、1件目も残りません。Djangoではtransaction.atomicが関連する仕組みです。",
  "challenge": "2件目を別のIDに変更して成功時の件数を確認する。"
 },
 {
  "id": "pywork40",
  "group": "08",
  "title": "async/awaitの基本",
  "task": "非同期関数を呼び、awaitで結果を得てください。",
  "hint": "async defの呼び出しはコルーチンを作り、asyncio.runで開始します。",
  "code": "import asyncio\n\nasync def fetch_count():\n    await asyncio.sleep(0.01)\n    return 3\n\nasync def main():\n    result = await fetch_count()\n    print(result)\n\nasyncio.run(main())",
  "output": "3",
  "explain": "async defはコルーチン関数を定義します。awaitで処理完了を待ち、その間イベントループが他の処理を進められます。sleepは待ち時間の模擬で、外部通信はしません。Jupyterでは既存ループがあるのでawait main()を使う場合があります。",
  "challenge": "2つの処理をasyncio.gatherでまとめて待つ。"
 },
 {
  "id": "pywork41",
  "group": "08",
  "title": "非同期処理をまとめる",
  "task": "2つの独立した非同期処理を並行に開始し、結果を受け取ってください。",
  "hint": "asyncio.gatherは引数順に結果をまとめます。",
  "code": "import asyncio\n\nasync def task(n):\n    await asyncio.sleep(0.01)\n    return n * 2\n\nasync def main():\n    result = await asyncio.gather(task(2), task(3))\n    print(result)\n\nasyncio.run(main())",
  "output": "[4, 6]",
  "explain": "gatherは複数のawaitableを並行に進め、結果を渡した順番で返します。I/O待ちを重ねられますがCPU負荷の高い処理を自動で高速化するわけではありません。例外やキャンセルの扱いも設計します。",
  "challenge": "1つのtaskが例外になる場合を調べる。"
 },
 {
  "id": "pywork42",
  "group": "09",
  "title": "unittestで正常系・異常系を確認する",
  "task": "入力件数を整数化する関数の成功と失敗をテストしてください。",
  "hint": "assertEqualとassertRaisesを使います。",
  "code": "import unittest\n\ndef parse_qty(raw):\n    value = int(raw)\n    if value < 0:\n        raise ValueError(\"negative\")\n    return value\n\nclass TestQty(unittest.TestCase):\n    def test_valid(self):\n        self.assertEqual(parse_qty(\"2\"), 2)\n\n    def test_invalid(self):\n        with self.assertRaises(ValueError):\n            parse_qty(\"-1\")\n\nsuite = unittest.defaultTestLoader.loadTestsFromTestCase(TestQty)\nresult = unittest.TestResult()\nsuite.run(result)\nprint(result.testsRun, result.wasSuccessful())",
  "output": "2 True",
  "explain": "正常入力で値を検証し、不正入力では指定例外が起こることを確認します。テストは内部の実装より外から観察できる仕様を検証するようにします。",
  "challenge": "空文字と0のテストを追加する。"
 },
 {
  "id": "pywork43",
  "group": "09",
  "title": "Mockで外部通信を切り離す",
  "task": "送信関数を外部に依存させず、呼び出し引数と結果を確認してください。",
  "hint": "関数を引数として渡し、Mockで代用します。",
  "code": "from unittest.mock import Mock\n\ndef notify(send, booking_id):\n    return send(booking_id)\n\nsend = Mock(return_value=\"OK\")\nprint(notify(send, \"A001\"))\nsend.assert_called_once_with(\"A001\")\nprint(send.call_count)",
  "output": "OK\n1",
  "explain": "notifyは送信処理の実体を知らず、渡されたcallableを呼びます。Mockで戻り値と呼び出しを検証すれば、実際のメールやAPIを呼ばずに業務ロジックをテストできます。",
  "challenge": "side_effect=TimeoutError()で失敗時を検証する。"
 },
 {
  "id": "pywork44",
  "group": "09",
  "title": "ログと例外情報を記録する",
  "task": "エラー発生時にトレースバックを含むログを残すコードを作ってください。",
  "hint": "except内のlogger.exceptionを利用します。",
  "code": "import logging\nlogger = logging.getLogger(__name__)\ntry:\n    int(\"abc\")\nexcept ValueError:\n    logger.exception(\"入力変換に失敗\")",
  "output": "エラーメッセージとValueErrorのトレースバック（環境依存）",
  "explain": "exceptionは処理中の例外情報をログへ付加します。単にprintするより障害調査に使いやすくなります。実際の表示先や書式はlogging設定に依存します。機密情報をログへ出さないことが重要です。",
  "challenge": "正常系はlogger.infoで記録する。"
 },
 {
  "id": "pywork45",
  "group": "09",
  "title": "環境変数から設定を読む",
  "task": "環境変数が未設定なら既定ポートを使い、整数へ変換してください。",
  "hint": "os.getenvの第2引数は既定値です。",
  "code": "import os\nfrom unittest.mock import patch\n\nwith patch.dict(os.environ, {}, clear=True):\n    port = int(os.getenv(\"APP_PORT\", \"8000\"))\n    print(port, type(port).__name__)",
  "output": "8000 int",
  "explain": "os.getenvは値がなければ指定した既定値を返します。環境変数は文字列なのでintで変換します。patch.dictはテスト中だけ環境変数を変更し終了後に戻します。",
  "challenge": "ポートが不正な文字列だった場合のエラーを処理する。"
 },
 {
  "id": "pywork46",
  "group": "09",
  "title": "処理時間を比較する",
  "task": "リスト検索とset検索を同じ条件で比較する準備をしてください。",
  "hint": "timeitに対象処理と実行回数を渡します。",
  "code": "from timeit import timeit\nvalues = list(range(1000))\nvalue_set = set(values)\na = timeit(lambda: 999 in values, number=1000)\nb = timeit(lambda: 999 in value_set, number=1000)\nprint(a, b)",
  "output": "2つの秒数（実行環境によって変化）",
  "explain": "リストのinは通常先頭から探索するのに対しsetはハッシュを利用します。ここではset生成コストを測定外にしています。実際の性能比較では入力規模や生成コスト、計測のばらつきも考慮しましょう。",
  "challenge": "値の件数を変えて結果の傾向を見る。"
 },
 {
  "id": "pywork47",
  "group": "09",
  "title": "ハッシュと安全な比較",
  "task": "同じデータのHMACを比較して、改変されたデータでは一致しないことを確認してください。",
  "hint": "hmac.digestとcompare_digestを使います。",
  "code": "import hmac\n\nkey = b\"example-only\"\noriginal = hmac.digest(key, b\"booking=A\", \"sha256\")\nreceived = hmac.digest(key, b\"booking=B\", \"sha256\")\nprint(hmac.compare_digest(original, original))\nprint(hmac.compare_digest(original, received))",
  "output": "True\nFalse",
  "explain": "HMACは秘密鍵とメッセージから認証用の値を生成します。データが変わると通常は異なる値になります。compare_digestで比較時間の差を抑えます。この鍵は学習用で、実務では安全な鍵管理が必要です。",
  "challenge": "データを同じにして比較結果を確認する。"
 },
 {
  "id": "pywork48",
  "group": "09",
  "title": "総合演習：CSVから予約件数を集計",
  "task": "CSVを読み、削除されていない行だけ部署別に合計してください。",
  "hint": "DictReader、型変換、if、defaultdictを組み合わせます。",
  "code": "import csv\nfrom io import StringIO\nfrom collections import defaultdict\n\ntext = \"dept,qty,deleted\\nA,2,0\\nA,9,1\\nB,3,0\\nA,4,0\\n\"\ntotals = defaultdict(int)\nfor row in csv.DictReader(StringIO(text)):\n    if int(row[\"deleted\"]) == 0:\n        totals[row[\"dept\"]] += int(row[\"qty\"])\nprint(dict(totals))",
  "output": "{'A': 6, 'B': 3}",
  "explain": "CSVの各値は文字列なので数値化します。削除フラグで対象を選び、部署別の合計を更新します。実務では先にヘッダー・全行・権限の検証を行い、エラー時はDB更新を中止するなどの要件を決めます。",
  "challenge": "不正行のエラー一覧とJSON出力を追加する。"
 }
];
