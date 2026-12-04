// The service owns the authorized tool catalog. Validate transport names here.
export const isBusinessOperation = operation =>
  typeof operation === 'string' && /^[a-z][a-z0-9_]*$/.test(operation) &&
  operation !== 'workspace_action';
