window.DJANGO_CHAPTERS={"1":["クラス設計・継承",1],"2":["Excel取込",1],"3":["バリデーション",1],"4":["検索・コンボボックス",1],"5":["DB更新・トランザクション",1],"6":["性能・Excel出力",1],"7":["テスト・デバッグ",1],"8":["openpyxl・Excelの内部データ",1],"9":["総合改修・サービス設計",1]};
window.DJANGO_QUESTIONS=[
 {
  "id": "d1",
  "chapter": 1,
  "title": "共通取込処理を作る",
  "prompt": "予約と顧客のExcel取込で、ファイルの読込処理は共通、行の検証だけ個別にしたい。",
  "code": "class BaseImporter:\n    def run(self, rows):\n        return [self.validate(row) for row in rows]\n\nclass BookingImporter(BaseImporter):\n    def validate(self, row):\n        return row['id']\n\nprint(BookingImporter().run([{'id': 1}, {'id': 2}]))",
  "answer": "[1, 2]",
  "choices": [
   "[1, 2]",
   "AttributeError",
   "[{'id': 1}, {'id': 2}]"
  ],
  "explain": "親のrunから呼ぶself.validateは、実際のインスタンスの子クラスで解決される。共通処理と差分処理を分離できる。",
  "kind": "fill",
  "alts": []
 },
 {
  "id": "d2",
  "chapter": 1,
  "title": "親の初期化を利用する",
  "prompt": "取込元のファイルと実行ユーザーを保持したい。子クラスの空欄を埋めよう。",
  "code": "class BaseImporter:\n    def __init__(self, file):\n        self.file = file\n\nclass BookingImporter(BaseImporter):\n    def __init__(self, file, user):\n        _____\n        self.user = user",
  "answer": "super().__init__(file)",
  "choices": [
   "super().__init__(file)",
   "super().__init__(self, file)",
   "BaseImporter(file)"
  ],
  "explain": "super()で親の初期化を呼ぶ。子の__init__を定義すると親の__init__は自動実行されない。",
  "kind": "fill",
  "alts": []
 },
 {
  "id": "d3",
  "chapter": 1,
  "title": "コンポジション",
  "prompt": "Excel読込と検証ルールを交換可能にしたい。継承せず部品を注入する。",
  "code": "class ImportService:\n    def __init__(self, reader, validator):\n        self.reader = reader\n        self.validator = validator\n    def run(self, file):\n        rows = self.reader.read(file)\n        return _____",
  "answer": "[self.validator.validate(row) for row in rows]",
  "choices": [
   "[self.validator.validate(row) for row in rows]",
   "self.reader.validate(file)",
   "super().validate(rows)"
  ],
  "explain": "部品を属性として持つのがコンポジション。ExcelからCSVへ変更してもreaderを差し替えられる。",
  "kind": "fill",
  "alts": []
 },
 {
  "id": "d4",
  "chapter": 1,
  "title": "早期returnと内部関数",
  "prompt": "検索結果が空ならExcel出力を中断する。空の時にconvertは実行される？",
  "code": "def export(records):\n    if not records:\n        return []\n    def convert(row):\n        return row['name']\n    return list(map(convert, records))\n\nprint(export([]))",
  "answer": "[]",
  "choices": [
   "[]",
   "None",
   "NameError"
  ],
  "explain": "早期returnに到達すると内部関数の定義もmapも実行されない。mapの各呼び出しにrecordsの各要素が渡る。",
  "kind": "fill",
  "alts": []
 },
 {
  "id": "d5",
  "chapter": 2,
  "title": "アップロードの受け取り",
  "prompt": "HTMLのfile inputのnameは excel。Djangoでファイルを受け取る。",
  "code": "def upload(request):\n    file = _____\n    if file is None:\n        return JsonResponse({'error': 'ファイルなし'}, status=400)",
  "answer": "request.FILES.get('excel')",
  "choices": [
   "request.FILES.get('excel')",
   "request.POST.get('excel')",
   "request.GET.get('excel')"
  ],
  "explain": "multipart/form-dataで送信されたファイルはrequest.FILESへ。通常のPOST項目とは別。",
  "kind": "fill",
  "alts": []
 },
 {
  "id": "d6",
  "chapter": 2,
  "title": "値だけ取り出す",
  "prompt": "openpyxlで1行目の見出しを飛ばし、各行のセルの値をタプルとして取得する。",
  "code": "from openpyxl import load_workbook\nwb = load_workbook(file, read_only=True, data_only=True)\nws = wb.active\nfor row in ws.iter_rows(_____):\n    print(row)",
  "answer": "min_row=2, values_only=True",
  "choices": [
   "min_row=2, values_only=True",
   "max_row=2, values_only=True",
   "min_row=1, values_only=False"
  ],
  "explain": "min_row=2でデータ行から開始。values_only=TrueでCellオブジェクトではなく値を取得する。data_onlyは保存済みの数式計算結果を読む設定で、再計算はしない。",
  "kind": "fill",
  "alts": []
 },
 {
  "id": "d7",
  "chapter": 2,
  "title": "日付の表示と内部値",
  "prompt": "セルに令和8年12月と表示される。実際の値がdatetimeなら日付を月初に統一する。",
  "code": "from datetime import datetime\nvalue = datetime(2026, 12, 20)\nresult = value.replace(day=1)\nprint(result.strftime('%Y-%m-%d'))",
  "answer": "2026-12-01",
  "choices": [
   "2026-12-01",
   "2026-12-20",
   "R8.12"
  ],
  "explain": "Excelの表示形式と内部値は別。cell.valueとcell.number_formatを確認してから変換する。",
  "kind": "fill",
  "alts": []
 },
 {
  "id": "d8",
  "chapter": 2,
  "title": "空欄の判定",
  "prompt": "数量0は有効値。Noneと空白文字だけを欠損とするには？",
  "code": "def is_blank(value):\n    return _____",
  "answer": "value is None or (isinstance(value, str) and not value.strip())",
  "choices": [
   "value is None or (isinstance(value, str) and not value.strip())",
   "not value",
   "value == 0"
  ],
  "explain": "not valueでは0やFalseも欠損扱いになる。型と値を分けて判定する。",
  "kind": "fill",
  "alts": []
 },
 {
  "id": "d9",
  "chapter": 2,
  "title": "日付文字列を変換",
  "prompt": "2026/12という文字列からdateを作成する。",
  "code": "from datetime import datetime\nvalue = '2026/12'\nmonth = datetime.strptime(value, _____).date()",
  "answer": "'%Y/%m'",
  "choices": [
   "'%Y/%m'",
   "'%y/%M'",
   "'%Y-%m-%d'"
  ],
  "explain": "strptimeは指定フォーマットで解析する。日が指定されない場合は1日。%mは月、%Mは分。",
  "kind": "fill",
  "alts": []
 },
 {
  "id": "d10",
  "chapter": 2,
  "title": "行番号付きエラー",
  "prompt": "見出しの次、Excelの2行目から検証し、元の行番号をエラーに含めたい。",
  "code": "for row_no, row in enumerate(rows, _____):\n    try:\n        validate(row)\n    except ValueError as e:\n        errors.append((row_no, str(e)))",
  "answer": "start=2",
  "choices": [
   "start=2",
   "start=0",
   "stop=2"
  ],
  "explain": "enumerateのstartで番号の開始値を指定する。エラーを集約すると利用者がまとめて修正できる。",
  "kind": "fill",
  "alts": []
 },
 {
  "id": "d11",
  "chapter": 3,
  "title": "フォームの基本",
  "prompt": "入力データを検証後に型変換済みの値を取得したい。",
  "code": "form = BookingForm(request.POST)\nif form.is_valid():\n    start = _____['start']",
  "answer": "form.cleaned_data",
  "choices": [
   "form.cleaned_data",
   "request.FILES",
   "form.errors"
  ],
  "explain": "is_valid後にcleaned_dataから値を取得する。生のPOSTは原則文字列。",
  "kind": "fill",
  "alts": []
 },
 {
  "id": "d12",
  "chapter": 3,
  "title": "相関チェック",
  "prompt": "終了日が開始日より前なら拒否する。",
  "code": "class BookingForm(forms.Form):\n    start = forms.DateField()\n    end = forms.DateField()\n    def clean(self):\n        data = _____\n        start, end = data.get('start'), data.get('end')\n        if start and end and end < start:\n            raise forms.ValidationError('期間が不正')\n        return data",
  "answer": "super().clean()",
  "choices": [
   "super().clean()",
   "self.save()",
   "self.errors"
  ],
  "explain": "cleanで複数フィールドの整合性を確認する。個別フィールドのエラーで値が欠けることがあるのでgetを使う。",
  "kind": "fill",
  "alts": []
 },
 {
  "id": "d13",
  "chapter": 3,
  "title": "更新時の重複判定",
  "prompt": "予約番号の重複を調べる。ただし編集対象のレコード自身は除外する。",
  "code": "duplicates = Booking.objects.filter(code=code)\nif instance.pk:\n    duplicates = duplicates._____ (pk=instance.pk)\nif duplicates.exists():\n    raise ValidationError('重複')",
  "answer": "exclude",
  "choices": [
   "exclude",
   "filter",
   "get"
  ],
  "explain": "更新時は自分自身を除外する。競合対策としてDBにもUniqueConstraintを設定する。",
  "kind": "fill",
  "alts": []
 },
 {
  "id": "d14",
  "chapter": 3,
  "title": "モデルの検証",
  "prompt": "Modelインスタンスを直接更新する時、保存前にモデルの検証を実行する。",
  "code": "booking.name = name\nbooking._____\nbooking.save()",
  "answer": "full_clean()",
  "choices": [
   "full_clean()",
   "is_valid()",
   "cleaned_data()"
  ],
  "explain": "Model.save()は自動的にfull_clean()を呼ばない。ModelFormとは異なる。DB制約も必要。",
  "kind": "fill",
  "alts": []
 },
 {
  "id": "d15",
  "chapter": 3,
  "title": "金額の桁数",
  "prompt": "DecimalField(max_digits=12, decimal_places=8) の整数部分は最大何桁？",
  "code": "amount = models.DecimalField(\n    max_digits=12,\n    decimal_places=8,\n)",
  "answer": "4",
  "choices": [
   "4",
   "8",
   "12"
  ],
  "explain": "全体12桁のうち小数8桁。整数は最大4桁。金額などはDecimalを使う。",
  "kind": "fill",
  "alts": []
 },
 {
  "id": "d16",
  "chapter": 3,
  "title": "権限の検証",
  "prompt": "画面のコンボボックスを改変されても他部署の予約を更新させたくない。",
  "code": "booking = get_object_or_404(\n    Booking,\n    pk=pk,\n    _____,\n)",
  "answer": "department=request.user.department",
  "choices": [
   "department=request.user.department",
   "department=request.POST['department']",
   "is_active=True"
  ],
  "explain": "画面上の選択制限だけでは不十分。サーバー側で認可された範囲に絞る。",
  "kind": "fill",
  "alts": []
 },
 {
  "id": "d17",
  "chapter": 4,
  "title": "期間の任意条件",
  "prompt": "開始月だけ指定した時は、その月以降を検索する。",
  "code": "qs = Booking.objects.all()\nif start and end:\n    qs = qs.filter(month__range=(start, end))\nelif start:\n    qs = qs.filter(_____)\nelif end:\n    qs = qs.filter(month__lte=end)",
  "answer": "month__gte=start",
  "choices": [
   "month__gte=start",
   "month__lte=start",
   "month=start"
  ],
  "explain": "gteは以上、lteは以下。月初DateFieldを前提とする。DateTimeFieldで月末まで検索するなら翌月初未満が扱いやすい。",
  "kind": "fill",
  "alts": []
 },
 {
  "id": "d18",
  "chapter": 4,
  "title": "関連するコンボ",
  "prompt": "部署に属する担当者だけ返す。",
  "code": "def staff_options(request):\n    department_id = request.GET.get('department')\n    qs = Staff.objects.filter(department_id=department_id)\n    return JsonResponse({'items': list(qs._____)})",
  "answer": "values('id', 'name')",
  "choices": [
   "values('id', 'name')",
   "all()",
   "get()"
  ],
  "explain": "valuesは辞書形式。JsonResponseに渡す前にlistへ。実務では部署の参照権限とIDの形式も検証する。",
  "kind": "fill",
  "alts": []
 },
 {
  "id": "d19",
  "chapter": 4,
  "title": "Select2のクリア",
  "prompt": "検索クリアボタンでSelect2の表示にも変更を反映させたい。",
  "code": "$('#staff').val(null)._____",
  "answer": "trigger('change')",
  "choices": [
   "trigger('change')",
   "html('change')",
   "prop('change')"
  ],
  "explain": "valだけではchangeイベントが発生しない。triggerでSelect2と関連イベントに通知する。別のchangeハンドラの副作用を確認する。",
  "kind": "fill",
  "alts": []
 },
 {
  "id": "d20",
  "chapter": 4,
  "title": "Ajax送信",
  "prompt": "ExcelファイルをFormDataでjQuery.ajaxへ送る。",
  "code": "$.ajax({\n    url: '/upload/',\n    method: 'POST',\n    data: formData,\n    processData: false,\n    contentType: _____\n})",
  "answer": "false",
  "choices": [
   "false",
   "'application/json'",
   "'text/plain'"
  ],
  "explain": "FormDataをブラウザにmultipartとして送らせる。processData:falseで変換を防ぎ、contentType:falseでboundaryを自動設定。CSRFトークンも必要。",
  "kind": "fill",
  "alts": []
 },
 {
  "id": "d21",
  "chapter": 4,
  "title": "CSRF",
  "prompt": "同一オリジンのAjax POSTでDjangoのCSRF保護を利用する。標準のヘッダーは？",
  "code": "headers: {\n    '_____': csrfToken\n}",
  "answer": "X-CSRFToken",
  "choices": [
   "X-CSRFToken",
   "Authorization-CSRF",
   "Content-CSRF"
  ],
  "explain": "CSRFトークンを適切に取得し、X-CSRFTokenで送る。csrf_exemptで保護を無効化しない。",
  "kind": "fill",
  "alts": []
 },
 {
  "id": "d22",
  "chapter": 5,
  "title": "全件成功か全件失敗",
  "prompt": "Excelから100件登録する。途中のDBエラーで全件取り消したい。",
  "code": "from django.db import transaction\nwith _____:\n    for row in validated_rows:\n        Booking.objects.create(**row)",
  "answer": "transaction.atomic()",
  "choices": [
   "transaction.atomic()",
   "transaction.commit()",
   "transaction.savepoint_commit()"
  ],
  "explain": "atomicで囲んだ処理は例外が外へ伝播するとロールバックする。検証を先に行い、DB制約でも守る。",
  "kind": "fill",
  "alts": []
 },
 {
  "id": "d23",
  "chapter": 5,
  "title": "登録または更新",
  "prompt": "一意制約のあるcodeが既存ならnameを更新、なければ登録したい。",
  "code": "obj, created = Booking.objects._____(\n    code=code,\n    defaults={'name': name},\n)",
  "answer": "update_or_create",
  "choices": [
   "update_or_create",
   "get_or_create",
   "bulk_create"
  ],
  "explain": "update_or_createは検索条件と更新値を分ける。get_or_createは既存レコードのdefaultsを更新しない。",
  "kind": "fill",
  "alts": []
 },
 {
  "id": "d24",
  "chapter": 5,
  "title": "更新件数",
  "prompt": "条件に合う予約を一括更新する。updateの戻り値は？",
  "code": "result = Booking.objects.filter(active=True).update(active=False)",
  "answer": "更新対象の行数",
  "choices": [
   "更新対象の行数",
   "更新後のQuerySet",
   "更新したModelのリスト"
  ],
  "explain": "updateはSQLのUPDATEを直接実行し、マッチした行数を返す。saveやpre_save/post_saveは呼ばれない。",
  "kind": "fill",
  "alts": []
 },
 {
  "id": "d25",
  "chapter": 5,
  "title": "競合する更新",
  "prompt": "同じ予約の残数を複数人が同時に減らしても負にならないようにする。",
  "code": "from django.db.models import F\ncount = Booking.objects.filter(pk=pk, remaining__gt=0).update(\n    remaining=_____\n)",
  "answer": "F('remaining') - 1",
  "choices": [
   "F('remaining') - 1",
   "booking.remaining - 1",
   "F('remaining') + 1"
  ],
  "explain": "条件付きUPDATEとF式でDB側で計算する。count=0なら残数不足または対象なしとして扱う。",
  "kind": "fill",
  "alts": []
 },
 {
  "id": "d26",
  "chapter": 5,
  "title": "一括更新の注意",
  "prompt": "検証済みのModelリストのstatusだけを一括更新する。",
  "code": "Booking.objects.bulk_update(bookings, _____)",
  "answer": "['status']",
  "choices": [
   "['status']",
   "'status'",
   "{'status': 'done'}"
  ],
  "explain": "bulk_updateのfieldsはフィールド名のリスト。saveやシグナルは実行されないので個別検証が必要。",
  "kind": "fill",
  "alts": []
 },
 {
  "id": "d27",
  "chapter": 5,
  "title": "例外処理の位置",
  "prompt": "IntegrityErrorでロールバックした後、エラー応答を返したい。",
  "code": "try:\n    with transaction.atomic():\n        save_rows(rows)\nexcept _____:\n    return JsonResponse({'error': '重複'}, status=409)",
  "answer": "IntegrityError",
  "choices": [
   "IntegrityError",
   "KeyError",
   "StopIteration"
  ],
  "explain": "django.db.IntegrityErrorをimportしてatomicの外で捕捉する。内部で握りつぶすと壊れたトランザクションを扱う危険がある。",
  "kind": "fill",
  "alts": []
 },
 {
  "id": "d28",
  "chapter": 6,
  "title": "N+1対策",
  "prompt": "予約一覧で各予約の外部キーstaffのnameを表示する。",
  "code": "qs = Booking.objects._____( 'staff' )\nfor booking in qs:\n    print(booking.staff.name)",
  "answer": "select_related",
  "choices": [
   "select_related",
   "distinct",
   "aggregate"
  ],
  "explain": "ForeignKeyやOneToOneにselect_relatedを使う。多対多・逆参照にはprefetch_related。",
  "kind": "fill",
  "alts": []
 },
 {
  "id": "d29",
  "chapter": 6,
  "title": "大量データ処理",
  "prompt": "1万件の予約を逐次処理し、QuerySetの結果キャッシュを避けたい。",
  "code": "for booking in qs._____(chunk_size=1000):\n    ws.append([booking.pk, booking.name])",
  "answer": "iterator",
  "choices": [
   "iterator",
   "all",
   "count"
  ],
  "explain": "iteratorはQuerySet結果キャッシュを使わない。DBドライバ等によってメモリ使用量は変わる。openpyxlのwrite_onlyも検討する。",
  "kind": "fill",
  "alts": []
 },
 {
  "id": "d30",
  "chapter": 6,
  "title": "集計",
  "prompt": "部署ごとの予約数を集計する。",
  "code": "from django.db.models import Count\nqs = Booking.objects.values('department_id').annotate(_____)",
  "answer": "total=Count('id')",
  "choices": [
   "total=Count('id')",
   "Count='id'",
   "total='COUNT(id)'"
  ],
  "explain": "valuesでグループ化のキーを指定し、annotateでグループ単位の集計を追加する。",
  "kind": "fill",
  "alts": []
 },
 {
  "id": "d31",
  "chapter": 6,
  "title": "Excelダウンロード",
  "prompt": "BytesIOに保存したExcelをダウンロードさせる。",
  "code": "buffer = io.BytesIO()\nwb.save(buffer)\nbuffer.seek(0)\nreturn _____(buffer, as_attachment=True, filename='bookings.xlsx')",
  "answer": "FileResponse",
  "choices": [
   "FileResponse",
   "JsonResponse",
   "redirect"
  ],
  "explain": "FileResponseはファイル応答。seek(0)で先頭に戻す。ファイル名やセル文字列の安全性も確認する。",
  "kind": "fill",
  "alts": []
 },
 {
  "id": "d32",
  "chapter": 7,
  "title": "正常系のテスト",
  "prompt": "正常な予約のPOSTが200を返すことを検証する。",
  "code": "class BookingTest(TestCase):\n    def test_upload(self):\n        response = self.client.post('/upload/', data)\n        self._____(response.status_code, 200)",
  "answer": "assertEqual",
  "choices": [
   "assertEqual",
   "assertIsNone",
   "assertRaises"
  ],
  "explain": "Django TestCaseとテストクライアントでビューやDBの挙動を検証できる。実際のテストではログインやURLの設定も必要。",
  "kind": "fill",
  "alts": []
 },
 {
  "id": "d33",
  "chapter": 7,
  "title": "不正データのテスト",
  "prompt": "不正な終了日で400が返り、DB件数が変化しないことを検証したい。",
  "code": "before = Booking.objects.count()\nresponse = self.client.post('/upload/', invalid_data)\nself.assertEqual(response.status_code, 400)\nself.assertEqual(_____, before)",
  "answer": "Booking.objects.count()",
  "choices": [
   "Booking.objects.count()",
   "response.status_code",
   "len(invalid_data)"
  ],
  "explain": "レスポンスだけでなくDBへの副作用も検証する。正常・異常・境界値を揃える。",
  "kind": "fill",
  "alts": []
 },
 {
  "id": "d34",
  "chapter": 7,
  "title": "ログの使い方",
  "prompt": "例外時にトレースバックを含めてログに残す。",
  "code": "try:\n    import_bookings(file)\nexcept Exception:\n    logger._____('import failed')\n    raise",
  "answer": "exception",
  "choices": [
   "exception",
   "debug",
   "setLevel"
  ],
  "explain": "logger.exceptionは例外処理中にトレースバックを付ける。個人情報やファイル内容をそのままログに出さない。",
  "kind": "fill",
  "alts": []
 },
 {
  "id": "d35",
  "chapter": 8,
  "title": "シート名で取得",
  "code": "wb = load_workbook(file)\nws = _____",
  "answer": "wb['予約一覧']",
  "choices": [
   "wb['予約一覧']",
   "wb.active()",
   "wb.sheet('予約一覧')",
   "wb.sheets[0]"
  ],
  "explain": "シート名でアクセスできる。存在しない場合はKeyError。",
  "prompt": "予約一覧シートを取得する。",
  "kind": "fill",
  "alts": []
 },
 {
  "id": "d36",
  "chapter": 8,
  "title": "シートの非表示状態",
  "code": "for ws in wb.worksheets:\n    print(ws.title, ws._____)",
  "answer": "sheet_state",
  "choices": [
   "sheet_state",
   "visible",
   "hidden",
   "state()"
  ],
  "explain": "sheet_stateはvisible、hidden、veryHiddenのいずれか。",
  "prompt": "隠しシートも含めて状態を調べたい。",
  "kind": "fill",
  "alts": []
 },
 {
  "id": "d37",
  "chapter": 8,
  "title": "セルの内部値と書式",
  "code": "cell = ws['B2']\nprint(cell.value, cell._____)",
  "answer": "number_format",
  "choices": [
   "number_format",
   "style_name",
   "display_value",
   "format()"
  ],
  "explain": "valueとnumber_formatを分けて見る。Excelの見た目と内部値が異なることがある。",
  "prompt": "年月の表示形式が異なる不具合を調べる。",
  "kind": "fill",
  "alts": []
 },
 {
  "id": "d38",
  "chapter": 8,
  "title": "数式の確認",
  "code": "wb = load_workbook(file, _____)\nprint(wb.active['A1'].value)",
  "answer": "data_only=False",
  "choices": [
   "data_only=False",
   "data_only=True",
   "read_only=False, data_only=True",
   "formula=False"
  ],
  "explain": "data_only=Falseは数式文字列を読み取る。",
  "prompt": "数式そのものを確認する。",
  "kind": "fill",
  "alts": []
 },
 {
  "id": "d39",
  "chapter": 8,
  "title": "保存済みの計算結果",
  "code": "wb = load_workbook(file, _____)",
  "answer": "data_only=True",
  "choices": [
   "data_only=True",
   "data_only=False",
   "calculate=True",
   "formula=True"
  ],
  "explain": "数式を再計算するのではなく、保存済みの計算値を取得する。結果がないとNoneになる場合がある。",
  "prompt": "Excelの数式計算結果を取得する設定は？",
  "kind": "fill",
  "alts": []
 },
 {
  "id": "d40",
  "chapter": 8,
  "title": "Excelの内部型",
  "code": "cell = ws['B2']\nprint(cell.value, type(cell.value), cell._____)",
  "answer": "data_type",
  "choices": [
   "data_type",
   "value_type",
   "python_type",
   "dtype"
  ],
  "explain": "data_typeでopenpyxlのセル型を調べられる。valueのPython型も確認する。",
  "prompt": "数値・日付・文字列の混在を調査する。",
  "kind": "fill",
  "alts": []
 },
 {
  "id": "d41",
  "chapter": 8,
  "title": "年月の正規化",
  "code": "from datetime import datetime\nv = datetime(2026, 12, 20, 8, 0)\nprint(v.date().replace(day=1))",
  "answer": "2026-12-01",
  "choices": [
   "2026-12-01",
   "2026-12-20",
   "2026-12-01 08:00:00",
   "2026/12"
  ],
  "explain": "月初dateに正規化すれば月単位の検索や更新に利用できる。",
  "prompt": "実行結果は？",
  "kind": "knowledge",
  "alts": []
 },
 {
  "id": "d42",
  "chapter": 8,
  "title": "Excel日付シリアル",
  "code": "from openpyxl.utils.datetime import from_excel\nvalue = from_excel(serial, _____)",
  "answer": "epoch=wb.epoch",
  "choices": [
   "epoch=wb.epoch",
   "epoch=ws.epoch",
   "format=cell.number_format",
   "base=1900"
  ],
  "explain": "ブックの1900/1904日付システムを考慮する。日付書式付きセルは既に変換済みの場合もある。",
  "prompt": "生のシリアル値を変換する。",
  "kind": "fill",
  "alts": []
 },
 {
  "id": "d43",
  "chapter": 8,
  "title": "ヘッダーの検証",
  "code": "expected = ('予約番号', '開始日', '終了日')\nactual = next(ws.iter_rows(max_row=1, values_only=True))\nif _____:\n    raise ValueError('列が不正')",
  "answer": "actual != expected",
  "choices": [
   "actual != expected",
   "actual == expected",
   "not expected",
   "len(expected) == 3"
  ],
  "explain": "ヘッダーの名称と順番を検証する。列追加を許容する仕様なら別設計。",
  "prompt": "指定の3列と一致するか確認する。",
  "kind": "fill",
  "alts": []
 },
 {
  "id": "d44",
  "chapter": 8,
  "title": "空行を飛ばす",
  "code": "for row in ws.iter_rows(min_row=2, values_only=True):\n    if all(is_blank(v) for v in row):\n        _____",
  "answer": "continue",
  "choices": [
   "continue",
   "break",
   "return",
   "pass"
  ],
  "explain": "continueは今回の行だけスキップ。is_blankはNoneと空白文字を判定し、0を有効にする。",
  "prompt": "途中の空行を無視して後続を取り込む。",
  "kind": "fill",
  "alts": []
 },
 {
  "id": "d45",
  "chapter": 8,
  "title": "行番号付きセル取得",
  "code": "for n, row in enumerate(ws.iter_rows(min_row=2, values_only=True), _____):\n    validate(n, row)",
  "answer": "start=2",
  "choices": [
   "start=2",
   "start=1",
   "start=0",
   "stop=2"
  ],
  "explain": "元のExcel行番号を返せるようにする。",
  "prompt": "エラーにExcelの行番号を記録する。",
  "kind": "fill",
  "alts": []
 },
 {
  "id": "d46",
  "chapter": 8,
  "title": "結合セル",
  "code": "ws.merge_cells('A1:B1')\nws['A1'] = '予約'\nprint(ws['B1'].value)",
  "answer": "None",
  "choices": [
   "None",
   "予約",
   "''",
   "KeyError"
  ],
  "explain": "結合範囲の値は左上セルにある。ほかはMergedCell。",
  "prompt": "実行結果は？",
  "kind": "knowledge",
  "alts": []
 },
 {
  "id": "d47",
  "chapter": 8,
  "title": "Excel入力規則",
  "code": "for rule in ws.data_validations.dataValidation:\n    print(rule.sqref, rule._____)",
  "answer": "formula1",
  "choices": [
   "formula1",
   "value",
   "choices",
   "expression"
  ],
  "explain": "formula1は入力規則の条件や候補リストの参照。入力規則はサーバー側の検証を代替しない。",
  "prompt": "コンボボックスの候補元を確認する。通常モードで読み込んだ場合。",
  "kind": "fill",
  "alts": []
 },
 {
  "id": "d48",
  "chapter": 8,
  "title": "出力時の年月書式",
  "code": "cell.value = date(2026, 12, 1)\ncell._____ = 'yyyy/mm'",
  "answer": "number_format",
  "choices": [
   "number_format",
   "value_format",
   "display_format",
   "data_type"
  ],
  "explain": "日付型を保持したまま見た目だけ年月に設定する。",
  "prompt": "セルの日付表示を年月にする。",
  "kind": "fill",
  "alts": []
 },
 {
  "id": "d49",
  "chapter": 8,
  "title": "列幅",
  "code": "ws.column_dimensions['A']._____ = 20",
  "answer": "width",
  "choices": [
   "width",
   "size",
   "length",
   "height"
  ],
  "explain": "column_dimensionsで列幅を設定する。",
  "prompt": "A列を広げる。",
  "kind": "fill",
  "alts": []
 },
 {
  "id": "d50",
  "chapter": 8,
  "title": "大量Excelの書き込み",
  "code": "wb = Workbook(_____)\nws = wb.create_sheet()\nfor row in rows:\n    ws.append(row)",
  "answer": "write_only=True",
  "choices": [
   "write_only=True",
   "read_only=True",
   "data_only=True",
   "optimized=False"
  ],
  "explain": "write_onlyモードで大量の行を順次出力。任意セル編集などは制約がある。",
  "prompt": "メモリ使用を抑えて大量出力する。",
  "kind": "fill",
  "alts": []
 },
 {
  "id": "d51",
  "chapter": 8,
  "title": "ワークブックの後処理",
  "code": "wb = load_workbook(file, read_only=True)\ntry:\n    process(wb)\nfinally:\n    wb._____",
  "answer": "close()",
  "choices": [
   "close()",
   "save()",
   "delete()",
   "commit()"
  ],
  "explain": "読み込み専用ブックはcloseでファイル資源を解放する。",
  "prompt": "例外時にもファイルを閉じる。",
  "kind": "fill",
  "alts": []
 },
 {
  "id": "d52",
  "chapter": 8,
  "title": "数式注入対策",
  "code": "cell.value = untrusted_text\ncell._____ = 's'",
  "answer": "data_type",
  "choices": [
   "data_type",
   "number_format",
   "style",
   "font"
  ],
  "explain": "ユーザー由来の文字列を明示的に文字列セルとして扱う。CSV出力では別途対策が必要。",
  "prompt": "=で始まる入力を数式として保存したくない。",
  "kind": "fill",
  "alts": []
 },
 {
  "id": "d53",
  "chapter": 9,
  "title": "アップロード容量制限",
  "code": "if file.size > MAX_BYTES:\n    raise ValidationError('容量超過')",
  "answer": "file.size",
  "choices": [
   "file.size",
   "len(file.name)",
   "file.content_type",
   "file.charset"
  ],
  "explain": "UploadedFile.sizeはバイト単位。拡張子・内容・展開後サイズ等も検査する。",
  "prompt": "容量判定に使用している属性は？",
  "kind": "knowledge",
  "alts": []
 },
 {
  "id": "d54",
  "chapter": 9,
  "title": "壊れたxlsxの例外",
  "code": "from zipfile import BadZipFile\ntry:\n    wb = load_workbook(file)\nexcept _____:\n    raise ValidationError('不正なファイル')",
  "answer": "BadZipFile",
  "choices": [
   "BadZipFile",
   "KeyError",
   "StopIteration",
   "ZeroDivisionError"
  ],
  "explain": "xlsxはZIP形式。BadZipFileは破損の一例で、他の想定例外も個別に扱う。",
  "prompt": "ZIPとして破損したファイルを検出する。",
  "kind": "fill",
  "alts": []
 },
 {
  "id": "d55",
  "chapter": 9,
  "title": "一括取込の重複",
  "code": "seen = set()\nfor row in rows:\n    code = row['code']\n    if code in seen:\n        raise ValidationError('ファイル内重複')\n    seen._____(code)",
  "answer": "add",
  "choices": [
   "add",
   "append",
   "extend",
   "update"
  ],
  "explain": "set.addで既出番号を保持し、同一ファイルの重複を検出。",
  "prompt": "重複チェックの空欄を埋める。",
  "kind": "fill",
  "alts": []
 },
 {
  "id": "d56",
  "chapter": 9,
  "title": "外部キーをまとめて解決",
  "code": "staff_map = Staff.objects.in_bulk(ids)\nfor row in rows:\n    staff = staff_map.get(row['staff_id'])",
  "answer": "in_bulk(ids)",
  "choices": [
   "in_bulk(ids)",
   "get(ids)",
   "filter(ids)",
   "values(ids)"
  ],
  "explain": "in_bulkは主キー等をキーとする辞書を返し、行ごとのDB検索を減らす。権限でQuerySetを絞ることも必要。",
  "prompt": "複数主キーのモデルを辞書として取得するメソッドは？",
  "kind": "knowledge",
  "alts": []
 },
 {
  "id": "d57",
  "chapter": 9,
  "title": "認可済み担当者の照合",
  "code": "staff_map = Staff.objects.filter(department=user.department).in_bulk(ids)\nif row['staff_id'] not in staff_map:\n    _____",
  "answer": "raise ValidationError('担当者が不正')",
  "choices": [
   "raise ValidationError('担当者が不正')",
   "pass",
   "return True",
   "Staff.objects.create()"
  ],
  "explain": "存在と認可を同時に確認する。ブラウザの選択肢だけを信用しない。",
  "prompt": "担当者が許可範囲外ならどうする？",
  "kind": "fill",
  "alts": []
 },
 {
  "id": "d58",
  "chapter": 9,
  "title": "検証結果の集約",
  "code": "errors = []\nfor n, row in enumerate(rows, 2):\n    try:\n        validate(row)\n    except ValidationError as e:\n        errors.append({'row': n, 'error': str(e)})\nif errors:\n    return JsonResponse({'errors': errors}, status=_____)",
  "answer": "400",
  "choices": [
   "400",
   "200",
   "302",
   "204"
  ],
  "explain": "入力不正を400として返す設計例。DB更新前に全件を検証する。",
  "prompt": "検証エラーのHTTPステータスを選ぶ。",
  "kind": "fill",
  "alts": []
 },
 {
  "id": "d59",
  "chapter": 9,
  "title": "更新対象のロック",
  "code": "with transaction.atomic():\n    booking = Booking.objects._____().get(pk=pk)\n    booking.status = 'done'\n    booking.save(update_fields=['status'])",
  "answer": "select_for_update",
  "choices": [
   "select_for_update",
   "select_related",
   "prefetch_related",
   "iterator"
  ],
  "explain": "対応DBではトランザクション中に対象行をロックし、競合更新を制御できる。",
  "prompt": "同一予約への競合更新を防ぎたい。",
  "kind": "fill",
  "alts": []
 },
 {
  "id": "d60",
  "chapter": 9,
  "title": "更新カラムの限定",
  "code": "booking.status = 'done'\nbooking.save(_____)",
  "answer": "update_fields=['status']",
  "choices": [
   "update_fields=['status']",
   "fields=['status']",
   "only=['status']",
   "status='done'"
  ],
  "explain": "更新対象を限定する。自動更新フィールドも必要に応じ含める。",
  "prompt": "statusだけを更新する。",
  "kind": "fill",
  "alts": []
 },
 {
  "id": "d61",
  "chapter": 9,
  "title": "再利用可能なサービス",
  "code": "class ImportService:\n    def __init__(self, reader, validator, repository):\n        self.reader = reader\n        self.validator = validator\n        self.repository = repository",
  "answer": "コンポジション",
  "choices": [
   "コンポジション",
   "多重継承",
   "デコレータ",
   "シングルトン"
  ],
  "explain": "読み込み・検証・保存を独立した部品として注入する。テストで置換しやすい。",
  "prompt": "このクラス設計で用いられている考え方は？",
  "kind": "knowledge",
  "alts": []
 },
 {
  "id": "d62",
  "chapter": 9,
  "title": "テスト用Excelを作成",
  "code": "buf = io.BytesIO()\nwb = Workbook()\nwb.active.append(['予約番号', '開始日'])\nwb.save(buf)\nbuf._____",
  "answer": "seek(0)",
  "choices": [
   "seek(0)",
   "close()",
   "truncate(0)",
   "flush()"
  ],
  "explain": "読み込み開始位置に戻す。テストではSimpleUploadedFileなどに渡す。",
  "prompt": "生成したExcelを最初から読み込めるようにする。",
  "kind": "fill",
  "alts": []
 },
 {
  "id": "d63",
  "chapter": 9,
  "title": "AJAXの二重送信",
  "code": "送信ボタンを無効化しても、直接HTTPリクエストは再送できる。",
  "answer": "DB制約や冪等性キーでサーバー側も守る",
  "choices": [
   "DB制約や冪等性キーでサーバー側も守る",
   "JavaScriptだけで完全に防げる",
   "CSRFを無効化する",
   "GETに変える"
  ],
  "explain": "ボタン無効化はUX対策。重複更新はサーバー側で防ぐ。",
  "prompt": "重複登録を防ぐため必要な対策は？",
  "kind": "knowledge",
  "alts": []
 }
];