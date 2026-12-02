export const QUALIFICATION_SCHEMA = 1;

export function positiveInt(value: unknown, minimum: number, maximum: number): number {
  const number = Number(value);
  if (!Number.isSafeInteger(number) || number < minimum || number > maximum) {
    throw new RangeError("Expected an integer between " + minimum + " and " + maximum);
  }
  return number;
}
export interface EventRecord {
  index: number;
  type: string;
  [key: string]: string | number | boolean;
}
export interface QualificationRecord {
  schema: number;
  qualification: string;
  host: string;
  events: EventRecord[];
  status: "PENDING" | "PARTIAL" | "FAILED";
}
export function createRecord(host = "unknown"): QualificationRecord {
  return {
    schema: QUALIFICATION_SCHEMA,
    qualification: "mcp-chat-continuation",
    host,
    events: [],
    status: "PENDING"
  };
}
export function recordEvent(
  record: QualificationRecord,
  type: string,
  details: Record<string, string | number | boolean> = {}
): QualificationRecord {
  if (!/^[A-Z][A-Z_]*$/.test(type)) throw new Error("Invalid event type");
  record.events.push({ index: record.events.length + 1, type, ...details });
  if (type === "REJECTED" || type === "ERROR") record.status = "FAILED";
  if (type === "ACCEPTED" && record.status === "PENDING") record.status = "PARTIAL";
  return record;
}
export function formatRecord(record: QualificationRecord): string {
  return [
    "BEGIN_QUALIFICATION",
    "schema=" + record.schema,
    "qualification=" + record.qualification,
    "host=" + record.host,
    "[EVENTS]",
    ...record.events.map(({ index, type, ...rest }) => index + " " + type + " " + JSON.stringify(rest)),
    "[RESULT]",
    "status=" + record.status,
    "END_QUALIFICATION",
    ""
  ].join("\n");
}
