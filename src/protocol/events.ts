import type { EventEnvelope } from './envelope';
import type {
  AgentStartedPayload,
  AgentStoppedPayload,
  AgentCrashedPayload,
  AgentStateChangedPayload,
  AgentHeartbeatPayload,
  TaskCreatedPayload,
  TaskStatusChangedPayload,
  TaskAssignedPayload,
  TaskUpdatedPayload,
  MessageSentPayload,
  MessageReadPayload,
  SystemHealthPayload,
  StreamConnectedPayload,
} from './payloads';

export interface EventTypeMap {
  'agent.started': AgentStartedPayload;
  'agent.stopped': AgentStoppedPayload;
  'agent.crashed': AgentCrashedPayload;
  'agent.state_changed': AgentStateChangedPayload;
  'agent.heartbeat': AgentHeartbeatPayload;
  'task.created': TaskCreatedPayload;
  'task.status_changed': TaskStatusChangedPayload;
  'task.assigned': TaskAssignedPayload;
  'task.updated': TaskUpdatedPayload;
  'message.sent': MessageSentPayload;
  'message.read': MessageReadPayload;
  'system.health': SystemHealthPayload;
  'stream.connected': StreamConnectedPayload;
}

export type EventType = keyof EventTypeMap;

export type TypedEvent<T extends EventType = EventType> = EventEnvelope<T, EventTypeMap[T]>;

export type AnyEvent = { [K in EventType]: TypedEvent<K> }[EventType];
