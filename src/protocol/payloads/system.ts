import type { Seq } from '../envelope';

export type HealthStatus = 'healthy' | 'degraded' | 'unhealthy';

export interface SystemHealthPayload {
  component: string;
  status: HealthStatus;
  details?: Record<string, unknown>;
}

export interface StreamConnectedPayload {
  stream_id: string;
  source: string;
  resume_seq?: Seq;
}
