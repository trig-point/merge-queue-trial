const needs = JSON.parse(process.env.NEEDS ?? "");
const onQueue = process.env.ON_QUEUE;
if (onQueue !== "true" && onQueue !== "false") throw new Error("ON_QUEUE must be true or false");

const required = onQueue === "true" ? ["quick", "full-linux", "full-windows", "full-macos"] : ["quick"];
const later = onQueue === "true" ? [] : ["full-linux", "full-windows", "full-macos"];
for (const job of later) console.log(`${job}: left for the queue`);

let red = false;
for (const job of required) {
  const result = needs[job]?.result ?? "missing";
  console.log(`${job}: ${result}`);
  if (result !== "success") red = true;
}
process.exit(red ? 1 : 0);
