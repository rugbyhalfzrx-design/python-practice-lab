window.DJANGO_CHAPTERS={"1":["クラス設計・継承",1],"2":["Excel取込",1],"3":["バリデーション",1],"4":["検索・コンボボックス",1],"5":["DB更新・トランザクション",1],"6":["性能・Excel出力",1],"7":["テスト・デバッグ",1]};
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
 }
];