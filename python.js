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
 }
];
