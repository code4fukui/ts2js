# ts2js

[deno_emit](https://github.com/denoland/deno_emit) を利用した、TypeScriptをJavaScriptにトランスパイルするシンプルなコマンドラインユーティリティです。

## 例

以下のTypeScriptファイルがあるとします：

**入力 (`test.ts`):**
```ts
const a: number = 3;
console.log(a);
```

このスクリプトを実行すると、次のJavaScriptファイルが生成されます：

**出力 (`test.js`):**
```js
const a = 3;
console.log(a);
```

## 特徴

- **シンプル:** 単一の自己完結型Denoスクリプト。
- **堅牢:** 正確なトランスパイルを行うため、Deno公式の `emit` モジュールを使用。
- **ゼロコンフィグ:** `tsconfig.json` などの設定ファイルは一切不要。

## 要件

- [Deno](https://deno.land/) ランタイム（v1.35以上を推奨）
- 初回実行時のみ、依存関係をキャッシュするためのインターネット接続。

## 使い方

### 1. スクリプトの保存

以下のコードを `ts2js.js` として保存してください：

```js
import { transpile } from "jsr:@deno/emit";

if (Deno.args.length === 0) {
  console.error("Error: Please provide a TypeScript file to transpile.");
  console.log("Usage: deno run --allow-read --allow-write --allow-net ts2js.js <file.ts>");
  Deno.exit(1);
}

const tsfn = Deno.args[0];
const jsfn = tsfn.substring(0, tsfn.lastIndexOf(".")) + ".js";

try {
  const url = new URL(tsfn, import.meta.url);
  const result = await transpile(url);
  const code = result.get(url.href);

  if (code) {
    await Deno.writeTextFile(jsfn, code);
    console.log(`Successfully transpiled ${tsfn} to ${jsfn}`);
  } else {
    console.error(`Error: Failed to transpile ${tsfn}`);
  }
} catch (e) {
  console.error(e.message);
}
```
*(注: 上記のスクリプトは、基本的なエラーハンドリングを追加するため、リポジトリのバージョンからわずかに拡張されています。)*

### 2. トランスパイラの実行

ターミナルからスクリプトを実行し、TypeScriptファイルのパスを指定します。

```sh
deno run --allow-read --allow-write --allow-net ts2js.js test.ts
```

このコマンドには3つのパーミッションが必要です：
- `--allow-read`: 入力となる `.ts` ファイルを読み取るため。
- `--allow-write`: 出力となる `.js` ファイルを作成するため。
- `--allow-net`: JSRから `@deno/emit` モジュールをダウンロードするため。

便宜上、`-A` フラグを使用してすべてのパーミッションを付与することもできます：
```sh
deno run -A ts2js.js test.ts
```

## ライセンス

MIT License.
