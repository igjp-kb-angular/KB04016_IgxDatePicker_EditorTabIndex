# IgxDatePicker で tabindex を設定する

IgxDatePicker に `editorTabIndex` を設定して、Tab キーでフォーカスが当たる順番を制御するサンプルです。
3 つの IgxDatePicker のうち、中段の IgxDatePicker には `editorTabIndex="-1"` を指定して、Tab キーによる移動でフォーカスが当たらないようにしています。
最後の IgxDatePicker からフォーカスが外れたときは、先頭の IgxDatePicker の入力欄にフォーカスを戻しています。

詳しい解説は、KB 記事「[IgxDatePicker で tabindex を設定する](https://kb.jp.infragistics.com/?p=4016)」を参照してください。

このサンプルは、作成時点 (Ignite UI for Angular 10.1) の版のまま保存してあります。

## ポイント

- [src/app/datepicker-sample-1/datepicker-sample-1.component.html](src/app/datepicker-sample-1/datepicker-sample-1.component.html): 3 つの `igx-date-picker` に `editorTabIndex` を指定しています。中段は `-1` です。
- [src/app/datepicker-sample-1/datepicker-sample-1.component.ts](src/app/datepicker-sample-1/datepicker-sample-1.component.ts): 最後の IgxDatePicker の `focusout` で、先頭の IgxDatePicker の入力欄にフォーカスを戻しています。

## 実行方法

Node.js と npm が必要です。以下のコマンドで実行できます。

```powershell
npm ci
npm start
```

## ライセンス

このリポジトリは Unlicense で公開されています。詳細は [LICENSE](LICENSE) を参照してください。
