import { seedUsers } from './seed/users';
import { seedTools } from './seed/tools';

async function main() {
  await seedUsers();
  await seedTools();
}

main().catch(e => console.error(e)).finally(() => process.exit());