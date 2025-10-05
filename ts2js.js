import { transpile } from "jsr:@deno/emit";

const tsfn = Deno.args[0];
const jsfn = tsfn.substring(0, tsfn.length - 2) + "js";

const url = new URL(tsfn, import.meta.url);
const result = await transpile(url);
const code = result.get(url.href);
await Deno.writeTextFile(jsfn, code);
