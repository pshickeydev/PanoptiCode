export interface MessageSentPayload {
  message_id: string;
  from: string;
  to: string;
  content?: string;
  channel?: string;
}

export interface MessageReadPayload {
  message_id: string;
  reader: string;
}
