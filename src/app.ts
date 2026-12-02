import { App } from "@modelcontextprotocol/ext-apps";
import { createRecord, formatRecord, positiveInt, recordEvent } from "./qualification.ts";

const app = new App({ name: "jipiti.xd", version: "0.1.0" });
function get<T extends HTMLElement>(id: string): T {
  const element = document.getElementById(id);
  if (!element) throw new Error("Missing element " + id);
  return element as T;
}
const manual = get<HTMLButtonElement>("manual");
const delayed = get<HTMLButtonElement>("delayed");
const series = get<HTMLButtonElement>("series");
const stop = get<HTMLButtonElement>("stop");
const download = get<HTMLButtonElement>("download");
const log = get<HTMLElement>("log");
const status = get<HTMLElement>("status");
const prompt = get<HTMLTextAreaElement>("prompt");
const delayInput = get<HTMLInputElement>("delay");
const iterationsInput = get<HTMLInputElement>("iterations");
const record = createRecord();
let busy = false;
let cancelled = false;
let pendingDelay: ReturnType<typeof setTimeout> | undefined;
let stopPending: (() => void) | undefined;

function write(type: string, details: Record<string, string | number | boolean> = {}): void {
  recordEvent(record, type, details);
  log.textContent = formatRecord(record);
}
function setBusy(value: boolean): void {
  busy = value;
  for (const button of [manual, delayed, series]) button.disabled = value;
  stop.disabled = !value;
}
function sleep(ms: number): Promise<void> {
  return new Promise(resolve => {
    stopPending = resolve;
    pendingDelay = setTimeout(() => {
      pendingDelay = undefined;
      stopPending = undefined;
      resolve();
    }, ms);
  });
}
async function send(iteration: number): Promise<boolean> {
  const message = prompt.value.trim() + "\niteration=" + iteration;
  if (message.length > 8192) throw new RangeError("Message too long");
  write("SUBMITTING", { iteration });
  try {
    const result = await app.sendMessage({
      role: "user",
      content: [{ type: "text", text: message }]
    });
    if (result.isError) {
      write("REJECTED", { iteration, reason: "Host returned isError" });
      return false;
    }
    write("ACCEPTED", {
      iteration,
      note: "Host acceptance only; model acknowledgement unverified"
    });
    return true;
  } catch (error) {
    write("ERROR", { iteration, reason: String(error) });
    return false;
  }
}
async function run(mode: "manual" | "delayed" | "series"): Promise<void> {
  if (busy) return;
  cancelled = false;
  setBusy(true);
  try {
    const delaySeconds = positiveInt(delayInput.value, 1, 60);
    const count = mode === "series" ? positiveInt(iterationsInput.value, 1, 3) : 1;
    for (let i = 1; i <= count && !cancelled; i++) {
      if (mode !== "manual") {
        write("WAITING", { iteration: i, delay_seconds: delaySeconds });
        await sleep(delaySeconds * 1000);
      }
      if (cancelled || !(await send(i))) break;
    }
    if (cancelled) write("STOPPED");
    else write("FINISHED", { note: "Inspect chat for JIPITI_ACK; automatic ACK verification is unavailable" });
  } catch (error) {
    write("ERROR", { reason: String(error) });
  } finally {
    setBusy(false);
  }
}
manual.addEventListener("click", () => { void run("manual"); });
delayed.addEventListener("click", () => { void run("delayed"); });
series.addEventListener("click", () => { void run("series"); });
stop.addEventListener("click", () => {
  cancelled = true;
  if (pendingDelay !== undefined) clearTimeout(pendingDelay);
  pendingDelay = undefined;
  stopPending?.();
  stopPending = undefined;
});
download.addEventListener("click", () => {
  const file = new Blob([formatRecord(record)], { type: "text/plain" });
  const url = URL.createObjectURL(file);
  const link = document.createElement("a");
  link.href = url;
  link.download = "jipiti-qualification.log";
  link.click();
  setTimeout(() => URL.revokeObjectURL(url), 0);
});
write("INITIALIZING");
app.connect().then(() => {
  record.host = app.getHostVersion()?.name ?? "unknown";
  write("CONNECTED", { host: record.host });
  status.textContent = "Connected to " + record.host + ". Start tests explicitly.";
  setBusy(false);
}).catch(error => {
  write("ERROR", { reason: "Host initialization: " + String(error) });
  status.textContent = "Host unavailable";
});
