# ts2js

> 日本語のREADMEはこちらです: [README.ja.md](README.ja.md)

A simple command-line utility to transpile TypeScript to JavaScript, powered by [deno_emit](https://github.com/denoland/deno_emit).

## Example

Given the following TypeScript file:

**Input (`test.ts`):**
```ts
const a: number = 3;
console.log(a);
```

Running the script will produce this JavaScript file:

**Output (`test.js`):**
```js
const a = 3;
console.log(a);
```

## Features

- **Simple:** A single, self-contained Deno script.
- **Robust:** Uses Deno's official `emit` module for accurate transpilation.
- **Zero-Config:** No `tsconfig.json` or other configuration files needed.

## Requirements

- [Deno](https://deno.land/) runtime (v1.35+ recommended)
- Internet connection on first run to cache dependencies.

## Usage

### 1. Save the script

Save the following code as `ts2js.js`:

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
*(Note: The script above has been slightly enhanced from the repository version for basic error handling.)*

### 2. Run the transpiler

Execute the script from your terminal, providing the path to your TypeScript file.

```sh
deno run --allow-read --allow-write --allow-net ts2js.js test.ts
```

This command requires three permissions:
- `--allow-read`: To read the input `.ts` file.
- `--allow-write`: To create the output `.js` file.
- `--allow-net`: To download the `@deno/emit` module from JSR.

For convenience, you can use the `-A` flag to grant all permissions:
```sh
deno run -A ts2js.js test.ts
```

## License

MIT License.