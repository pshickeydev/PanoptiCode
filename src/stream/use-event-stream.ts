import { useEffect, useRef } from 'react';
import { useAgentsStore } from '../store/agents-store';
import { useTasksStore } from '../store/tasks-store';
import { useEventsStore } from '../store/events-store';
import { useConnectionStore } from '../store/connection-store';
import { SSEClient } from './sse-client';
import { startMockSource } from '../mock/mock-source';
import type { AnyEvent } from '../protocol';

export type EventSource_ = 'mock' | { url: string };

export function useEventStream(source: EventSource_): void {
  const dispatchAgent = useAgentsStore((s) => s.dispatch);
  const dispatchTask = useTasksStore((s) => s.dispatch);
  const pushEvent = useEventsStore((s) => s.push);
  const setConnected = useConnectionStore((s) => s.setConnected);
  const setEps = useConnectionStore((s) => s.setEventsPerSecond);

  const eventCountRef = useRef(0);

  useEffect(() => {
    eventCountRef.current = 0;
    const epsInterval = setInterval(() => {
      setEps(eventCountRef.current);
      eventCountRef.current = 0;
    }, 1000);

    const handleEvent = (event: AnyEvent) => {
      eventCountRef.current++;
      pushEvent(event);

      if (event.type.startsWith('agent.')) {
        dispatchAgent(event);
      }
      if (event.type.startsWith('task.')) {
        dispatchTask(event);
      }
    };

    let cleanup: () => void;

    if (source === 'mock') {
      const stop = startMockSource(handleEvent);
      setConnected(true);
      cleanup = () => {
        stop();
        setConnected(false);
      };
    } else {
      const client = new SSEClient({
        url: source.url,
        onEvent: handleEvent,
        onOpen: () => setConnected(true),
        onError: () => setConnected(false),
      });
      client.connect();
      cleanup = () => {
        client.disconnect();
        setConnected(false);
      };
    }

    return () => {
      clearInterval(epsInterval);
      cleanup();
    };
  }, [source, dispatchAgent, dispatchTask, pushEvent, setConnected, setEps]);
}
