export type Seq = number;
export type ISOTimestamp = string;

export interface EventEnvelope<T extends string = string, P = unknown> {
  seq: Seq;
  type: T;
  ts: ISOTimestamp;
  actor: string;
  subject?: string;
  message?: string;
  payload: P;
  source?: string;
}
