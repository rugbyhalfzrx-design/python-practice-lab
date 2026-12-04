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
  "explain": "venv は独立したパッケージ環境を作る標準モジュールです。",
  "code": "",
  "kind": "knowledge",
  "alts": []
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
  "explain": "pip freeze は固定バージョンを含む一覧を出力します。",
  "code": "",
  "kind": "knowledge",
  "alts": []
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
  "explain": "-m はモジュール名を指定。-c はコード文字列を実行します。",
  "code": "",
  "kind": "knowledge",
  "alts": []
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
  "explain": "関数・変数は snake_case、クラスは CapWords、定数は大文字が基本です。",
  "code": "",
  "kind": "knowledge",
  "alts": []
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
  "explain": "1段につきスペース4個が基本です。",
  "code": "",
  "kind": "knowledge",
  "alts": []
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
  "explain": "各グループを空行で分けます。",
  "code": "",
  "kind": "knowledge",
  "alts": []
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
  "explain": "import this は Python の設計思想を表示します。",
  "code": "",
  "kind": "knowledge",
  "alts": []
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
  "explain": "None はシングルトン。is で同一性を確認します。",
  "code": "",
  "kind": "knowledge",
  "alts": []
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
  "explain": "PEP 8の原則は79文字。チームで合意した例外もあります。",
  "code": "",
  "kind": "knowledge",
  "alts": []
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
  "explain": "デフォルト引数は関数定義時に一度だけ評価されるので、同じリストを再利用します。",
  "code": "def f(x, a=[]):\n    a.append(x)\n    return a\nprint(f(1))\nprint(f(2))",
  "kind": "output",
  "alts": []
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
  "explain": "デフォルト値は定義時の n=3 を保持します。",
  "code": "n = 3\ndef f(x=n):\n    return x\nn = 8\nprint(f())",
  "kind": "output",
  "alts": []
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
  "explain": "* より後はキーワード専用引数です。",
  "code": "def f(a, *, b=2):\n    return a * b\nprint(f(3, b=4))",
  "kind": "output",
  "alts": []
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
  "explain": "/ より前は位置専用。b はキーワードでも渡せます。",
  "code": "def f(a, /, b):\n    return a+b\nprint(f(3, b=5))",
  "kind": "output",
  "alts": []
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
  "explain": "args はタプル、kwargs は辞書です。",
  "code": "def f(*args, **kwargs):\n    print(args, kwargs)\nf(1, 2, x=3)",
  "kind": "output",
  "alts": []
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
  "explain": "inner は外側の x を参照し続けます。",
  "code": "def outer(x):\n    def inner(y):\n        return x+y\n    return inner\nf = outer(5)\nprint(f(4))",
  "kind": "output",
  "alts": []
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
  "explain": "nonlocal は外側の関数スコープの変数へ代入します。",
  "code": "def f():\n    x=1\n    def g():\n        nonlocal x\n        x+=2\n    g()\n    return x\nprint(f())",
  "kind": "output",
  "alts": []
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
  "explain": "next は1件消費するため、残りは7だけです。",
  "code": "def g():\n    yield 3\n    yield 7\nx=g()\nprint(next(x))\nprint(list(x))",
  "kind": "output",
  "alts": []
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
  "explain": "ジェネレータは一度消費すると再利用できません。",
  "code": "g = (x*x for x in range(3))\nprint(list(g))\nprint(list(g))",
  "kind": "output",
  "alts": []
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
  "explain": "finally は例外処理後も実行されます。",
  "code": "try:\n    print(\"try\")\n    raise ValueError()\nexcept ValueError:\n    print(\"except\")\nfinally:\n    print(\"finally\")",
  "kind": "output",
  "alts": []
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
  "explain": "else は try が例外なく終了したときに実行されます。",
  "code": "try:\n    x=10//2\nexcept ZeroDivisionError:\n    print(\"error\")\nelse:\n    print(x)\nfinally:\n    print(\"end\")",
  "kind": "output",
  "alts": []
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
  "explain": "raise ... from e は元の例外を __cause__ に設定します。",
  "code": "try:\n    try:\n        int(\"x\")\n    except ValueError as e:\n        raise RuntimeError(\"bad\") from e\nexcept RuntimeError as e:\n    print(type(e.__cause__).__name__)",
  "kind": "output",
  "alts": []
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
  "explain": "@deco は f=deco(f) に相当します。",
  "code": "def deco(f):\n    def wrap():\n        return f()*2\n    return wrap\n@deco\ndef f():\n    return 5\nprint(f())",
  "kind": "output",
  "alts": []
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
  "explain": "wraps は元の関数の名前などのメタデータを引き継ぎます。",
  "code": "from functools import wraps\ndef deco(f):\n    @wraps(f)\n    def wrapper():\n        return f()\n    return wrapper\n@deco\ndef hello():\n    return 1\nprint(hello.__name__)",
  "kind": "output",
  "alts": []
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
  "explain": "yield 前が入場、yield 値が as に渡り、yield 後が正常退出時に実行されます。",
  "code": "from contextlib import contextmanager\n@contextmanager\ndef cm():\n    print(\"open\")\n    yield 9\n    print(\"close\")\nwith cm() as n:\n    print(n)",
  "kind": "output",
  "alts": []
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
  "explain": "map は各要素を順に関数に渡します。",
  "code": "def f(x):\n    return x+10\nprint(list(map(f,[1,2,3])))",
  "kind": "output",
  "alts": []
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
  "explain": "外側のリストだけコピーされ、内側のリストは共有されます。",
  "code": "a=[[1],[2]]\nb=a.copy()\nb[0].append(9)\nprint(a)",
  "kind": "output",
  "alts": []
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
  "explain": "*b は余った要素をリストとして受け取ります。",
  "code": "a, *b, c = range(5)\nprint(a,b,c)",
  "kind": "output",
  "alts": []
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
  "explain": "if の条件が真となる奇数のみ辞書を構築します。",
  "code": "print({x: x*x for x in range(4) if x%2})",
  "kind": "output",
  "alts": []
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
  "explain": "負のステップは末尾から逆方向に進みます。",
  "code": "print([0,1,2,3,4,5][::-2])",
  "kind": "output",
  "alts": []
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
  "explain": "and/or は真偽値そのものではなく評価したオペランドを返します。",
  "code": "print(0 or 7, \"ok\" and 3)",
  "kind": "output",
  "alts": []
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
  "explain": "| は新しい辞書を生成し、キー重複は右側が優先です。",
  "code": "a={\"x\":1,\"y\":2}\nb={\"x\":9,\"z\":3}\nprint(a|b)",
  "kind": "output",
  "alts": []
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
  "explain": "シーケンスパターンで先頭1に一致し、nに4を束縛します。",
  "code": "x=(1, 4)\nmatch x:\n    case (1, n):\n        print(n)\n    case _:\n        print(\"other\")",
  "kind": "output",
  "alts": []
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
  "explain": "filter は条件が真の要素だけ残します。",
  "code": "print(list(___(lambda x: x>2, [1,2,3,4])))",
  "kind": "fill",
  "alts": []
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
  "explain": "子クラスの __init__ が実行され、super() の呼び出し位置で親が実行されます。",
  "code": "class A:\n    def __init__(self):\n        print(\"A\")\nclass B(A):\n    def __init__(self):\n        print(\"B\")\n        super().__init__()\nB()",
  "kind": "output",
  "alts": []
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
  "explain": "子のメソッドが優先され、super() が次のクラスのメソッドを呼びます。",
  "code": "class A:\n    def f(self):\n        return 1\nclass B(A):\n    def f(self):\n        return super().f()+2\nprint(B().f())",
  "kind": "output",
  "alts": []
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
  "explain": "インスタンスへの代入は同名のクラス属性を隠します。",
  "code": "class A:\n    x=1\na=A(); b=A()\na.x=9\nprint(a.x,b.x,A.x)",
  "kind": "output",
  "alts": []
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
  "explain": "property はメソッドを属性のように参照できます。",
  "code": "class A:\n    @property\n    def value(self):\n        return 6\nprint(A().value)",
  "kind": "output",
  "alts": []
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
  "explain": "classmethod は呼び出したクラス B を cls として受け取ります。",
  "code": "class A:\n    n=3\n    @classmethod\n    def f(cls):\n        return cls.n\nclass B(A):\n    n=8\nprint(B.f())",
  "kind": "output",
  "alts": []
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
  "explain": "staticmethod には self や cls は自動で渡されません。",
  "code": "class A:\n    @staticmethod\n    def f(x):\n        return x*2\nprint(A.f(4))",
  "kind": "output",
  "alts": []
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
  "explain": "len() は __len__、str() は __str__ を呼びます。",
  "code": "class A:\n    def __len__(self):\n        return 4\n    def __str__(self):\n        return \"lab\"\na=A()\nprint(len(a),str(a))",
  "kind": "output",
  "alts": []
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
  "explain": "dataclass は初期化や repr などを自動生成します。",
  "code": "from dataclasses import dataclass\n@dataclass\nclass A:\n    x: int\n    y: int=3\nprint(A(2))",
  "kind": "output",
  "alts": []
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
  "explain": "__call__ によりインスタンスを関数のように呼べます。",
  "code": "class A:\n    def __call__(self,x):\n        return x+1\nprint(A()(4))",
  "kind": "output",
  "alts": []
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
  "explain": "list[int] は要素型を示します。実行時に型を強制するものではありません。",
  "code": "",
  "kind": "knowledge",
  "alts": []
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
  "explain": "通常のPythonでは型ヒントだけで実行時の型検査は行われません。",
  "code": "def f(x:int)->int:\n    return x\nprint(f(\"hello\"))",
  "kind": "output",
  "alts": []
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
  "explain": "| はユニオン型を表し、Optional[str] と同等です。",
  "code": "",
  "kind": "knowledge",
  "alts": []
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
  "explain": "None を返す関数は -> None と書きます。",
  "code": "",
  "kind": "knowledge",
  "alts": []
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
  "explain": "dict[キー型, 値型] の順です。",
  "code": "",
  "kind": "knowledge",
  "alts": []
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
  "explain": "Any は型検査で柔軟な型を示します。",
  "code": "",
  "kind": "knowledge",
  "alts": []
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
  "explain": ".2f は小数点以下2桁の固定小数点表示です。",
  "code": "x=12.3456\nprint(f\"{x:.2f}\")",
  "kind": "output",
  "alts": []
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
  "explain": "maxsplit=1 なので最初の区切りだけで分割します。",
  "code": "print(\"a,b,c\".split(\",\",1))",
  "kind": "output",
  "alts": []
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
  "explain": "strip は指定した文字集合を両端から繰り返し除きます。",
  "code": "print(\"xyhelloxy\".strip(\"xy\"))",
  "kind": "output",
  "alts": []
 },
 {
  "id": "p52",
  "chapter": 6,
  "title": "startswith",
  "prompt": "次のコードの実行結果は？",
  "answer": "True",
  "choices": [
   "True",
   "False",
   "csv",
   "TypeError"
  ],
  "explain": "endswith には候補のタプルを渡せます。",
  "code": "print(\"report.csv\".endswith((\".csv\",\".txt\")))",
  "kind": "output",
  "alts": []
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
  "explain": "search は文字列の任意の位置で最初に一致する部分を検索します。",
  "code": "import re\nm=re.search(r\"\\d+\",\"id=123\")\nprint(m.group())",
  "kind": "output",
  "alts": []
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
  "explain": "match は先頭から一致するかを調べるため None になります。",
  "code": "import re\nprint(re.match(r\"\\d+\",\"id=123\"))",
  "kind": "output",
  "alts": []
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
  "explain": "(?P<名前>...) で名前を付け、group(名前)で取り出せます。",
  "code": "import re\nm=re.search(r\"(?P<id>\\d+)\",\"x42\")\nprint(m.group(\"id\"))",
  "kind": "output",
  "alts": []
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
  "explain": "findall は重複しない一致を文字列のリストとして返します。",
  "code": "import re\nprint(re.findall(r\"\\d+\",\"a12b3\"))",
  "kind": "output",
  "alts": []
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
  "explain": "+ は連続する1個以上の数字をまとめて一致させます。",
  "code": "import re\nprint(re.sub(r\"\\d+\",\"#\",\"a12b3\"))",
  "kind": "output",
  "alts": []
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
  "explain": "NFKC は互換文字を正規化し、全角英数字も半角化します。",
  "code": "import unicodedata as u\nprint(u.normalize(\"NFKC\",\"ＡＢ１２\"))",
  "kind": "output",
  "alts": []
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
  "explain": "UTF-8では「あ」は3バイト e3 81 82 です。",
  "code": "print(\"あ\".encode(\"utf-8\").hex())",
  "kind": "output",
  "alts": []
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
  "explain": "join は文字列の要素を区切り文字で連結します。",
  "code": "print(\"-\".___([\"a\",\"b\",\"c\"]))",
  "kind": "fill",
  "alts": []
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
  "explain": "strptime は書式指定に従って文字列を datetime に変換します。",
  "code": "from datetime import datetime\nd=datetime.strptime(\"2026/12/04\",\"%Y/%m/%d\")\nprint(d.month,d.day)",
  "kind": "output",
  "alts": []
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
  "explain": "strftime は日時を指定書式の文字列に変換します。",
  "code": "from datetime import date\nprint(date(2026,12,4).strftime(\"%Y-%m\"))",
  "kind": "output",
  "alts": []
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
  "explain": "seconds は日数を除く秒、total_seconds() は期間全体の秒数です。",
  "code": "from datetime import timedelta\nt=timedelta(days=2,seconds=30)\nprint(t.seconds,int(t.total_seconds()))",
  "kind": "output",
  "alts": []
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
  "explain": "astimezone は同じ瞬間を別のタイムゾーンで表します。",
  "code": "from datetime import datetime,timezone,timedelta\nd=datetime(2026,1,1,0,tzinfo=timezone.utc)\nprint(d.astimezone(timezone(timedelta(hours=9))).hour)",
  "kind": "output",
  "alts": []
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
  "explain": "aware と naive を混ぜて減算することはできません。",
  "code": "",
  "kind": "knowledge",
  "alts": []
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
  "explain": "日付同士の差は timedelta になります。",
  "code": "from datetime import date\nprint((date(2026,12,4)-date(2026,12,1)).days)",
  "kind": "output",
  "alts": []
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
  "explain": "most_common(n) は出現回数上位の(要素, 回数)タプルのリストです。",
  "code": "from collections import Counter\nprint(Counter(\"abbccc\").most_common(1))",
  "kind": "output",
  "alts": []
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
  "explain": "存在しないキーを [] で参照すると list() を呼んで初期値を作ります。",
  "code": "from collections import defaultdict\nd=defaultdict(list)\nd[\"x\"].append(3)\nprint(dict(d))",
  "kind": "output",
  "alts": []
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
  "explain": "maxlen を超えると反対側の要素が捨てられます。",
  "code": "from collections import deque\nd=deque([1,2,3],maxlen=3)\nd.append(4)\nprint(list(d))",
  "kind": "output",
  "alts": []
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
  "explain": "名前でも添字でもアクセスできるタプルです。",
  "code": "from collections import namedtuple\nP=namedtuple(\"P\",\"x y\")\np=P(3,5)\nprint(p.y,p[0])",
  "kind": "output",
  "alts": []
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
  "explain": "chain は複数のイテラブルを順につなげます。",
  "code": "from itertools import chain\nprint(list(chain([1,2],[3,4])))",
  "kind": "output",
  "alts": []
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
  "explain": "product は直積で、すべての組み合わせを順に生成します。",
  "code": "from itertools import product\nprint(list(product([1,2],\"ab\")))",
  "kind": "output",
  "alts": []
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
  "explain": "combinations は順序違いを区別せず、同じ位置の要素を再使用しません。",
  "code": "from itertools import combinations\nprint(list(combinations([1,2,3],2)))",
  "kind": "output",
  "alts": []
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
  "explain": "groupby は連続する同一キーのグループを作ります。",
  "code": "from itertools import groupby\nprint([(k,len(list(g))) for k,g in groupby(\"aaba\")])",
  "kind": "output",
  "alts": []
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
  "explain": "count は10から2刻み、islice で最初の3件を取ります。",
  "code": "from itertools import islice,count\nprint(list(islice(count(10,2),3)))",
  "kind": "output",
  "alts": []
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
  "explain": "accumulate の既定は累積和です。",
  "code": "from itertools import accumulate\nprint(list(accumulate([2,3,4])))",
  "kind": "output",
  "alts": []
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
  "explain": "heapq は最小ヒープを扱い、heappop は最小要素を取り除きます。",
  "code": "import heapq\na=[8,2,5]\nheapq.heapify(a)\nprint(heapq.heappop(a))",
  "kind": "output",
  "alts": []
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
  "explain": "itemgetter(1) は各要素のインデックス1をキーとして取得します。",
  "code": "from operator import itemgetter\na=[(\"a\",3),(\"b\",1)]\nprint(sorted(a,key=itemgetter(1)))",
  "kind": "output",
  "alts": []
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
  "explain": "attrgetter は指定した属性を取り出す関数を返します。",
  "code": "from operator import attrgetter\nfrom types import SimpleNamespace\na=SimpleNamespace(score=7)\nprint(attrgetter(\"score\")(a))",
  "kind": "output",
  "alts": []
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
  "explain": "同じ引数の結果がキャッシュされるので2回目は本体を実行しません。",
  "code": "from functools import lru_cache\n@lru_cache()\ndef f(x):\n    print(\"run\")\n    return x*2\nf(3);f(3)",
  "kind": "output",
  "alts": []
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
  "explain": "長い方に合わせ、不足分を fillvalue で埋めます。",
  "code": "from itertools import zip_longest\nprint(list(zip_longest([1,2],[3],fillvalue=0)))",
  "kind": "output",
  "alts": []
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
  "explain": "argv[0] はスクリプト名、以降が引数です。",
  "code": "",
  "kind": "knowledge",
  "alts": []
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
  "explain": "store_true は指定ありで True、なしで False です。",
  "code": "import argparse\np=argparse.ArgumentParser()\np.add_argument(\"--verbose\",action=\"store_true\")\nprint(p.parse_args([\"--verbose\"]).verbose,p.parse_args([]).verbose)",
  "kind": "output",
  "alts": []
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
  "explain": "getenv は環境変数の文字列値を取得します。",
  "code": "import os\nos.environ[\"LAB_TEST\"]=\"42\"\nprint(os.getenv(\"LAB_TEST\"))",
  "kind": "output",
  "alts": []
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
  "explain": "run は CompletedProcess を返し、capture_output=True で出力を捕捉できます。",
  "code": "",
  "kind": "knowledge",
  "alts": []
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
  "explain": "SystemExit によって通常はインタープリタが終了します。",
  "code": "",
  "kind": "knowledge",
  "alts": []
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
  "explain": "getcwd は現在の作業ディレクトリを文字列で返します。",
  "code": "",
  "kind": "knowledge",
  "alts": []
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
  "explain": "name はファイル名、stem は拡張子なし、suffix はドット付き拡張子です。",
  "code": "from pathlib import PurePosixPath\np=PurePosixPath(\"/tmp/report.csv\")\nprint(p.name,p.stem,p.suffix)",
  "kind": "output",
  "alts": []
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
  "explain": "pathlib の / はパスを結合します。",
  "code": "from pathlib import PurePosixPath\nprint(PurePosixPath(\"/tmp\") / \"data\" / \"a.txt\")",
  "kind": "output",
  "alts": []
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
  "explain": "a は追記、w は切り詰め、r は読み取り、x は新規作成です。",
  "code": "",
  "kind": "knowledge",
  "alts": []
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
  "explain": "TemporaryDirectory は with 終了時にディレクトリを削除します。",
  "code": "from tempfile import TemporaryDirectory\nfrom pathlib import Path\nwith TemporaryDirectory() as d:\n    p=Path(d)/\"a.txt\"\n    p.write_text(\"lab\",encoding=\"utf-8\")\n    print(p.read_text(encoding=\"utf-8\"))\nprint(p.exists())",
  "kind": "output",
  "alts": []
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
  "explain": "copytree はディレクトリを再帰的にコピーします。",
  "code": "",
  "kind": "knowledge",
  "alts": []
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
  "explain": "glob はパターンで列挙。再帰検索には rglob などを利用します。",
  "code": "",
  "kind": "knowledge",
  "alts": []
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
  "explain": "JSON の true/null は Python の True/None に変換されます。",
  "code": "import json\nx=json.loads('{\"a\": true, \"b\": null}')\nprint(x[\"a\"],x[\"b\"])",
  "kind": "output",
  "alts": []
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
  "explain": "dumps は JSON 文字列を返し、separators で区切りを指定します。",
  "code": "import json\nprint(json.dumps({\"x\":3},separators=(\",\",\":\")))",
  "kind": "output",
  "alts": []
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
  "explain": "csv.reader は既定で各列を文字列とするリストを返します。",
  "code": "import csv,io\nr=csv.reader(io.StringIO(\"a,2\\nb,3\\n\"))\nprint(next(r))",
  "kind": "output",
  "alts": []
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
  "explain": "先頭行をキーに使い、各行を辞書として返します。値は文字列です。",
  "code": "import csv,io\nr=csv.DictReader(io.StringIO(\"name,score\\nA,9\\n\"))\nprint(next(r)[\"score\"])",
  "kind": "output",
  "alts": []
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
  "explain": "通常アクセスでは文字列、getint は整数として取得します。",
  "code": "import configparser\nc=configparser.ConfigParser()\nc.read_string(\"[app]\\nport=8000\\n\")\nprint(type(c[\"app\"][\"port\"]).__name__,c.getint(\"app\",\"port\"))",
  "kind": "output",
  "alts": []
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
  "explain": "loads は文字列を Python オブジェクトに変換します。",
  "code": "import json\nprint(json.___(\"[4,5]\")[0])",
  "kind": "fill",
  "alts": []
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
  "explain": "urlencode は既定で空白を + にしてクエリ文字列を作ります。",
  "code": "from urllib.parse import urlencode\nprint(urlencode({\"q\":\"a b\",\"n\":2}))",
  "kind": "output",
  "alts": []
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
  "explain": "quote は空白を %20 にし、既定で / はそのまま残します。",
  "code": "from urllib.parse import quote\nprint(quote(\"a b/c\"))",
  "kind": "output",
  "alts": []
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
  "explain": "scheme、path、fragment は別々の属性として取得できます。",
  "code": "from urllib.parse import urlparse\nu=urlparse(\"https://example.com/a?q=1#top\")\nprint(u.scheme,u.path,u.fragment)",
  "kind": "output",
  "alts": []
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
  "explain": "parse_qs は各キーの値を文字列のリストで返します。",
  "code": "from urllib.parse import parse_qs\nprint(parse_qs(\"x=1&x=2\"))",
  "kind": "output",
  "alts": []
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
  "explain": "EmailMessage はヘッダと本文を扱います。",
  "code": "from email.message import EmailMessage\nm=EmailMessage()\nm[\"Subject\"]=\"Lab\"\nm.set_content(\"hello\")\nprint(m[\"Subject\"],m.get_content().strip())",
  "kind": "output",
  "alts": []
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
  "explain": "urlopen はURLを開きます。実際のネット通信はこの教材では実行しません。",
  "code": "",
  "kind": "knowledge",
  "alts": []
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
  "explain": "setUp はテストごと、setUpClass はクラスごとに呼ばれます。",
  "code": "",
  "kind": "knowledge",
  "alts": []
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
  "explain": "with self.assertRaises(ValueError): などで期待する例外を検証します。",
  "code": "",
  "kind": "knowledge",
  "alts": []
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
  "explain": "return_value は戻り値、call_count は呼び出し回数です。",
  "code": "from unittest.mock import Mock\nm=Mock(return_value=7)\nprint(m(3),m.call_count)",
  "kind": "output",
  "alts": []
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
  "explain": "side_effect にイテラブルを与えると順に値を返します。",
  "code": "from unittest.mock import Mock\nm=Mock(side_effect=[2,4])\nprint(m(),m())",
  "kind": "output",
  "alts": []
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
  "explain": "patch は定義元ではなく、テスト対象が名前を参照する場所に適用します。",
  "code": "",
  "kind": "knowledge",
  "alts": []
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
  "explain": "assert_called_once は呼び出しが厳密に1回であることを検証します。",
  "code": "from unittest.mock import Mock\nm=Mock()\nm(1);m(2)\ntry:\n    m.assert_called_once()\nexcept AssertionError:\n    print(\"fail\")",
  "kind": "output",
  "alts": []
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
  "explain": "doctest.testmod はモジュールの docstring 内の対話例を検証します。",
  "code": "import doctest\nprint(doctest.testmod.__name__)",
  "kind": "output",
  "alts": []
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
  "explain": "pydoc はモジュールやオブジェクトのドキュメントを表示します。",
  "code": "",
  "kind": "knowledge",
  "alts": []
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
  "explain": "assertEqual は == 相当の等価性、assertIs は同一性です。",
  "code": "",
  "kind": "knowledge",
  "alts": []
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
  "explain": "n (next) は現在のフレームで次の行へ進み、s (step) は関数内部にも入ります。",
  "code": "",
  "kind": "knowledge",
  "alts": []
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
  "explain": "breakpoint() は既定で pdb を起動します。",
  "code": "",
  "kind": "knowledge",
  "alts": []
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
  "explain": "DEBUG < INFO < WARNING < ERROR < CRITICAL の順です。",
  "code": "",
  "kind": "knowledge",
  "alts": []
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
  "explain": "INFO=20、WARNING=30です。",
  "code": "import logging\nprint(logging.INFO,logging.WARNING)",
  "kind": "output",
  "alts": []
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
  "explain": "timeit は反復実行で処理時間を測定するためのモジュールです。",
  "code": "",
  "kind": "knowledge",
  "alts": []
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
  "explain": "c (continue) で実行を再開します。",
  "code": "",
  "kind": "knowledge",
  "alts": []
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
  "explain": "SHA-256 は256ビット=32バイト。16進文字列は64文字です。",
  "code": "import hashlib\nprint(len(hashlib.sha256(b\"lab\").hexdigest()))",
  "kind": "output",
  "alts": []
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
  "explain": "secrets は暗号学的に安全な乱数を利用します。",
  "code": "",
  "kind": "knowledge",
  "alts": []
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
  "explain": "compare_digest は内容による比較時間の差を抑えるための関数です。",
  "code": "",
  "kind": "knowledge",
  "alts": []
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
  "explain": "map はイテラブルの各要素に関数を適用します。",
  "code": "def f(x):\n    return x*2\nprint(list(map(f,[1,5])))",
  "kind": "output",
  "alts": []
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
  "explain": "map はイテラブルの各要素に関数を適用します。",
  "code": "def f(x):\n    return x*4\nprint(list(map(f,[1,7])))",
  "kind": "output",
  "alts": []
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
  "explain": "map はイテラブルの各要素に関数を適用します。",
  "code": "def f(x):\n    return x*6\nprint(list(map(f,[1,9])))",
  "kind": "output",
  "alts": []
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
  "explain": "map はイテラブルの各要素に関数を適用します。",
  "code": "def f(x):\n    return x*3\nprint(list(map(f,[1,8])))",
  "kind": "output",
  "alts": []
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
  "explain": "nameは名前、valueは値。",
  "prompt": "次のコードの実行結果は？",
  "kind": "output",
  "alts": []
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
  "explain": "値でメンバーを取得。未定義値はValueError。",
  "prompt": "次のコードの実行結果は？",
  "kind": "output",
  "alts": []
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
  "explain": "角括弧は名前で検索する。",
  "prompt": "次のコードの実行結果は？",
  "kind": "output",
  "alts": []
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
  "explain": "同値のBはAの別名となり、通常の列挙から除外される。",
  "prompt": "次のコードの実行結果は？",
  "kind": "output",
  "alts": []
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
  "explain": "通常のEnumは整数と等しくない。",
  "prompt": "次のコードの実行結果は？",
  "kind": "output",
  "alts": []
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
  "explain": "IntEnumはintの性質を持つ。",
  "prompt": "次のコードの実行結果は？",
  "kind": "output",
  "alts": []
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
  "explain": "通常のEnumでautoは1から割り当てる。",
  "prompt": "次のコードの実行結果は？",
  "kind": "output",
  "alts": []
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
  "explain": "getではdefault_factoryが呼ばれない。",
  "prompt": "次のコードの実行結果は？",
  "kind": "output",
  "alts": []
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
  "explain": "int()の初期値は0。",
  "prompt": "次のコードの実行結果は？",
  "kind": "output",
  "alts": []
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
  "explain": "キー別に独立したリストを持つ。",
  "prompt": "次のコードの実行結果は？",
  "kind": "output",
  "alts": []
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
  "explain": "減算演算子では正のカウントだけを残す。",
  "prompt": "次のコードの実行結果は？",
  "kind": "output",
  "alts": []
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
  "explain": "頻度上位のタプルのリストを返す。",
  "prompt": "次のコードの実行結果は？",
  "kind": "output",
  "alts": []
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
  "explain": "満杯なら反対側が落ちる。",
  "prompt": "次のコードの実行結果は？",
  "kind": "output",
  "alts": []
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
  "explain": "正の回転は右方向。",
  "prompt": "次のコードの実行結果は？",
  "kind": "output",
  "alts": []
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
  "explain": "属性と添字で取得できる。",
  "prompt": "次のコードの実行結果は？",
  "kind": "output",
  "alts": []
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
  "explain": "連続した同じキーをまとめる。",
  "prompt": "次のコードの実行結果は？",
  "kind": "output",
  "alts": []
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
  "explain": "順序を区別する2要素の順列。",
  "prompt": "次のコードの実行結果は？",
  "kind": "output",
  "alts": []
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
  "explain": "zipは短い側で終了する。",
  "prompt": "次のコードの実行結果は？",
  "kind": "output",
  "alts": []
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
  "explain": "initialから累積する。",
  "prompt": "次のコードの実行結果は？",
  "kind": "output",
  "alts": []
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
  "explain": "leftは同値の左、rightは右の挿入位置。",
  "prompt": "次のコードの実行結果は？",
  "kind": "output",
  "alts": []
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
  "explain": "最初の引数を10で固定する。",
  "prompt": "次のコードの実行結果は？",
  "kind": "output",
  "alts": []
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
  "explain": "累積結果と次の要素で演算する。",
  "prompt": "次のコードの実行結果は？",
  "kind": "output",
  "alts": []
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
  "explain": "複数指定ではタプルを返す。",
  "prompt": "次のコードの実行結果は？",
  "kind": "output",
  "alts": []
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
  "explain": "最初に一致したexceptが実行される。",
  "prompt": "次のコードの実行結果は？",
  "kind": "output",
  "alts": []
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
  "explain": "finallyのreturnが先のreturnを上書きする。実務では避ける。",
  "prompt": "次のコードの実行結果は？",
  "kind": "output",
  "alts": []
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
  "explain": "引数なしのraiseで処理中の例外を再送出。",
  "prompt": "空欄を埋めて例外を再送出する。",
  "kind": "fill",
  "alts": []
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
  "explain": "yield前は入場時、finallyは退出時に実行。",
  "prompt": "次のコードの実行結果は？",
  "kind": "output",
  "alts": []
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
  "explain": "__exit__が真を返すと例外を抑制する。",
  "prompt": "次のコードの実行結果は？",
  "kind": "output",
  "alts": []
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
  "explain": "ガードが偽なら次のcaseへ。",
  "prompt": "次のコードの実行結果は？",
  "kind": "output",
  "alts": []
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
  "explain": "辞書パターンは余分なキーを許容する。",
  "prompt": "次のコードの実行結果は？",
  "kind": "output",
  "alts": []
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
  "explain": "yield fromは要素の反復を委譲する。",
  "prompt": "次のコードの実行結果は？",
  "kind": "output",
  "alts": []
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
  "explain": "消費済みのジェネレータは再利用できない。",
  "prompt": "次のコードの実行結果は？",
  "kind": "output",
  "alts": []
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
  "explain": "startは番号の開始値。",
  "prompt": "次のコードの実行結果は？",
  "kind": "output",
  "alts": []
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
  "explain": "*で引数展開し、zipで転置する。",
  "prompt": "次のコードの実行結果は？",
  "kind": "output",
  "alts": []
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
  "explain": "同じキーの値は後の代入で上書きされる。",
  "prompt": "次のコードの実行結果は？",
  "kind": "output",
  "alts": []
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
  "explain": "浅いコピーは内側のリストを共有する。",
  "prompt": "次のコードの実行結果は？",
  "kind": "output",
  "alts": []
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
  "explain": "deepcopyはネストした可変要素も複製する。",
  "prompt": "次のコードの実行結果は？",
  "kind": "output",
  "alts": []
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
  "explain": "**はキー名に対応する引数へ展開する。",
  "prompt": "次のコードの実行結果は？",
  "kind": "output",
  "alts": []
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
  "explain": "適用は下から上へ。a(b(f))と同等。",
  "prompt": "次のコードの実行結果は？",
  "kind": "output",
  "alts": []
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
  "explain": "このMROではBがCより先。",
  "prompt": "次のコードの実行結果は？",
  "kind": "output",
  "alts": []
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
  "explain": "superはMRO上の次のクラスを参照する。",
  "prompt": "次のコードの実行結果は？",
  "kind": "output",
  "alts": []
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
  "explain": "クラスの可変属性はインスタンス間で共有される。",
  "prompt": "次のコードの実行結果は？",
  "kind": "output",
  "alts": []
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
  "explain": "インスタンス属性でクラス属性を隠す。",
  "prompt": "次のコードの実行結果は？",
  "kind": "output",
  "alts": []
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
  "explain": "clsには呼び出したクラスが渡される。",
  "prompt": "次のコードの実行結果は？",
  "kind": "output",
  "alts": []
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
  "explain": "setterのないpropertyは代入できない。",
  "prompt": "どの例外が発生する？",
  "kind": "output",
  "alts": []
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
  "explain": "インスタンスごとに新しいリストが作られる。",
  "prompt": "次のコードの実行結果は？",
  "kind": "output",
  "alts": []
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
  "explain": "既定でフィールド値による等価比較が生成される。",
  "prompt": "次のコードの実行結果は？",
  "kind": "output",
  "alts": []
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
  "explain": "print(a)はstr、リスト内の表現はrepr。",
  "prompt": "次のコードの実行結果は？",
  "kind": "output",
  "alts": []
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
  "explain": "Optional[int]はintまたはNone。省略可能な引数という意味とは異なる。",
  "prompt": "Optional[int]と等価なPython 3.10以降の型表記は？",
  "kind": "knowledge",
  "alts": []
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
  "explain": "型変数で引数と戻り値の型の関係を表せる。",
  "prompt": "typingからTypeVarをimport済み。型変数Tを作る式は？",
  "kind": "knowledge",
  "alts": []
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
  "explain": "Callableの第一要素は引数型リスト、第二要素は戻り値型。",
  "prompt": "intを1つ受け取りstrを返す関数の型ヒントは？",
  "kind": "knowledge",
  "alts": []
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
  "explain": "*は可能な限り長く一致する。",
  "prompt": "次のコードの実行結果は？",
  "kind": "output",
  "alts": []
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
  "explain": "*?は最短一致。",
  "prompt": "次のコードの実行結果は？",
  "kind": "output",
  "alts": []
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
  "explain": "文字列全体が一致する必要がある。",
  "prompt": "次のコードの実行結果は？",
  "kind": "output",
  "alts": []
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
  "explain": "複数の捕捉グループがあるとタプルを返す。",
  "prompt": "次のコードの実行結果は？",
  "kind": "output",
  "alts": []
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
  "explain": "置換に関数を渡すとMatchオブジェクトが引数になる。",
  "prompt": "次のコードの実行結果は？",
  "kind": "output",
  "alts": []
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
  "explain": "最初の区切り文字の前、区切り、後を返す。",
  "prompt": "次のコードの実行結果は？",
  "kind": "output",
  "alts": []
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
  "explain": "分割回数を1回に制限する。",
  "prompt": "次のコードの実行結果は？",
  "kind": "output",
  "alts": []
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
  "explain": "小数点以下2桁に丸めて表示。",
  "prompt": "次のコードの実行結果は？",
  "kind": "output",
  "alts": []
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
  "explain": "互換正規化で全角英数字等が半角になる。",
  "prompt": "次のコードの実行結果は？",
  "kind": "output",
  "alts": []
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
  "explain": "dateは不変。replaceは新しい値を返す。",
  "prompt": "次のコードの実行結果は？",
  "kind": "output",
  "alts": []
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
  "explain": "secondsは日未満の秒数。総秒数はtotal_seconds。",
  "prompt": "次のコードの実行結果は？",
  "kind": "output",
  "alts": []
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
  "explain": "2024年はうるう年。",
  "prompt": "次のコードの実行結果は？",
  "kind": "output",
  "alts": []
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
  "explain": "フラグ指定時True、未指定時Falseが既定。",
  "prompt": "--verboseを値なしで指定するオプションの設定は？",
  "kind": "knowledge",
  "alts": []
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
  "explain": "check=Trueなら非ゼロ終了コードでCalledProcessError。",
  "prompt": "subprocess.runで失敗時に例外を出す指定は？",
  "kind": "knowledge",
  "alts": []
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
  "explain": "suffixは最後の拡張子、stemは最後の拡張子を除く名前。",
  "prompt": "次のコードの実行結果は？",
  "kind": "output",
  "alts": []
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
  "explain": "suffixesは拡張子一覧。",
  "prompt": "次のコードの実行結果は？",
  "kind": "output",
  "alts": []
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
  "explain": "aは既存内容を残し末尾に書くモード。",
  "prompt": "openの追記モードは？",
  "kind": "knowledge",
  "alts": []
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
  "explain": "JSONのオブジェクトキーは文字列。",
  "prompt": "次のコードの実行結果は？",
  "kind": "output",
  "alts": []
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
  "explain": "ensure_ascii=Falseで非ASCII文字をそのまま出力できる。",
  "prompt": "json.dumpsで日本語をUnicodeエスケープしない指定は？",
  "kind": "knowledge",
  "alts": []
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
  "explain": "tomllib.loadsはTOML文字列を解析する（Python 3.11以降）。",
  "prompt": "次のコードの実行結果は？",
  "kind": "output",
  "alts": []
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
  "explain": "tomllib.loadはバイナリファイルオブジェクトを受け取る。",
  "prompt": "tomllib.load用にopenするモードは？",
  "kind": "knowledge",
  "alts": []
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
  "explain": "引用符内のカンマはフィールド区切りにならない。",
  "prompt": "次のコードの実行結果は？",
  "kind": "output",
  "alts": []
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
  "explain": "空白は+、元の+は%2Bに変換される。",
  "prompt": "次のコードの実行結果は？",
  "kind": "output",
  "alts": []
 },
 {
  "id": "p202",
  "chapter": 14,
  "title": "URLのunquote",
  "code": "from urllib.parse import unquote_plus\nprint(unquote_plus('a+b%2Bc'))",
  "answer": "a b+c",
  "choices": [
   "a b+c",
   "a+b+c",
   "a b c",
   "a%20b+c"
  ],
  "explain": "+を空白へ、%エンコードを元に戻す。",
  "prompt": "次のコードの実行結果は？",
  "kind": "output",
  "alts": []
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
  "explain": "同じキーの値をリストでまとめる。",
  "prompt": "次のコードの実行結果は？",
  "kind": "output",
  "alts": []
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
  "explain": "call_countは総呼び出し回数。",
  "prompt": "次のコードの実行結果は？",
  "kind": "output",
  "alts": []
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
  "explain": "反復可能なside_effectから順に値を返す。",
  "prompt": "次のコードの実行結果は？",
  "kind": "output",
  "alts": []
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
  "explain": "patchは実際に名前を参照する名前空間で置き換える。",
  "prompt": "from services import sendをviews.pyで使用する場合、原則どこをpatchする？",
  "kind": "knowledge",
  "alts": []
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
  "explain": "1回だけ呼ばれ、引数が一致したことも検証。",
  "prompt": "Mockが引数1で1回だけ呼ばれたことを確認するメソッドは？",
  "kind": "knowledge",
  "alts": []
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
  "explain": "例外処理中に使うとトレースバックも記録する。",
  "prompt": "except内で例外情報をログに出すコードは？",
  "kind": "knowledge",
  "alts": []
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
  "explain": "SHA-256は32バイト。16進文字列は64文字。",
  "prompt": "次のコードの実行結果は？",
  "kind": "output",
  "alts": []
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
  "explain": "Base64はバイト列をエンコードする。暗号化ではない。",
  "prompt": "次のコードの実行結果は？",
  "kind": "output",
  "alts": []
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
  "explain": "compare_digestはタイミング差を利用した攻撃への対策を意図した比較。",
  "prompt": "HMACの検証で用いる比較関数は？",
  "kind": "knowledge",
  "alts": []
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
  "explain": "選択したPythonのpipを実行できる。",
  "prompt": "特定のPython環境でpipを実行するコマンドは？",
  "kind": "knowledge",
  "alts": []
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
  "explain": "空のコンテナは偽。",
  "prompt": "リストが空でないことを判定する推奨表現は？",
  "kind": "knowledge",
  "alts": []
 }
];
