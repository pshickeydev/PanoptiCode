import { Routes, Route } from 'react-router-dom';
import { Shell } from './components/layout/Shell';
import { AgentActivityView } from './views/AgentActivityView';
import { WorkFlowView } from './views/WorkFlowView';
import { useEventStream } from './stream/use-event-stream';

export default function App() {
  useEventStream('mock');

  return (
    <Shell>
      <Routes>
        <Route path="/" element={<AgentActivityView />} />
        <Route path="/work" element={<WorkFlowView />} />
      </Routes>
    </Shell>
  );
}
