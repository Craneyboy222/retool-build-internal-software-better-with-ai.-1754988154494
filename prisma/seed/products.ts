import { prisma } from '../src/lib/database';

export async function seedTools() {
  await prisma.tool.createMany({
    data: [
      { user_id: 1, name: 'Tool A', config: {} },
      { user_id: 2, name: 'Tool B', config: {} }
    ]
  });
}