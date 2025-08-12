import { prisma } from '../src/lib/database';

export async function seedConnections() {
  await prisma.connection.createMany({
    data: [
      { tool_id: 1, type: 'SQL', settings: {} },
      { tool_id: 2, type: 'API', settings: {} }
    ]
  });
}