import type { AnyEvent } from '../protocol';

export interface SSEClientOptions {
  url: string;
  onEvent: (event: AnyEvent) => void;
  onError?: (error: Event) => void;
  onOpen?: () => void;
  resumeSeq?: number;
  maxReconnectDelay?: number;
}

export class SSEClient {
  source: EventSource | null = null;
  lastSeq = 0;
  options: SSEClientOptions;

  constructor(options: SSEClientOptions) {
    this.options = options;
    this.lastSeq = options.resumeSeq ?? 0;
  }

  connect(): void {
    const url = new URL(this.options.url);
    if (this.lastSeq > 0) {
      url.searchParams.set('after_seq', String(this.lastSeq));
    }

    this.source = new EventSource(url.toString());

    this.source.onopen = () => {
      this.options.onOpen?.();
    };

    this.source.onmessage = (e) => {
      try {
        const event = JSON.parse(e.data) as AnyEvent;
        if (event.seq > this.lastSeq) {
          this.lastSeq = event.seq;
        }
        this.options.onEvent(event);
      } catch {
        // skip malformed events
      }
    };

    this.source.onerror = (e) => {
      this.options.onError?.(e);
    };
  }

  disconnect(): void {
    this.source?.close();
    this.source = null;
  }

  get connected(): boolean {
    return this.source?.readyState === EventSource.OPEN;
  }
}
