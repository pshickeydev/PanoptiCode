export const AGENT_DEFS = [
  { id: 'architect', model: 'claude-opus-4', provider: 'anthropic', pool: 'planning' },
  { id: 'coder-alpha', model: 'claude-sonnet-4', provider: 'anthropic', pool: 'coding' },
  { id: 'coder-beta', model: 'claude-sonnet-4', provider: 'anthropic', pool: 'coding' },
  { id: 'reviewer', model: 'claude-opus-4', provider: 'anthropic', pool: 'review' },
  { id: 'tester', model: 'claude-sonnet-4', provider: 'anthropic', pool: 'testing' },
] as const;

export const TASK_DEFS = [
  { id: 'TASK-001', title: 'Design authentication module', type: 'workflow' as const, priority: 'high' as const, labels: ['auth', 'design'] },
  { id: 'TASK-002', title: 'Implement JWT token service', type: 'task' as const, priority: 'high' as const, labels: ['auth', 'backend'], parent_id: 'TASK-001' },
  { id: 'TASK-003', title: 'Create login API endpoint', type: 'task' as const, priority: 'high' as const, labels: ['auth', 'api'], dependency_ids: ['TASK-002'] },
  { id: 'TASK-004', title: 'Build login form component', type: 'task' as const, priority: 'medium' as const, labels: ['auth', 'frontend'] },
  { id: 'TASK-005', title: 'Add rate limiting middleware', type: 'task' as const, priority: 'medium' as const, labels: ['security', 'middleware'] },
  { id: 'TASK-006', title: 'Write integration tests for auth flow', type: 'task' as const, priority: 'medium' as const, labels: ['auth', 'testing'], dependency_ids: ['TASK-003', 'TASK-004'] },
  { id: 'TASK-007', title: 'Set up CI pipeline', type: 'workflow' as const, priority: 'high' as const, labels: ['infra', 'ci'] },
  { id: 'TASK-008', title: 'Configure Docker build stage', type: 'step' as const, priority: 'medium' as const, labels: ['infra', 'docker'], parent_id: 'TASK-007' },
  { id: 'TASK-009', title: 'Refactor database connection pool', type: 'task' as const, priority: 'low' as const, labels: ['backend', 'performance'] },
  { id: 'TASK-010', title: 'Update API documentation', type: 'task' as const, priority: 'low' as const, labels: ['docs'] },
];
