
export function generateUserPayload(overrides = {}) {
  return {
    name: 'Test User',
    email: 'test@example.com',
    ...overrides,
  };
}

export function generateToolPayload(overrides = {}) {
  return {
    name: 'Test Tool',
    description: 'A tool for testing',
    ...overrides,
  };
}
