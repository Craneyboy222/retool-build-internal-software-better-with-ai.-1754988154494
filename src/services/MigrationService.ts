import { migrate } from '../lib/migrations';

class MigrationService {
  async applyMigrations(): Promise<void> {
    try {
      await migrate();
    } catch (err) {
      console.error('Migration error', err);
      throw err;
    }
  }
}

export default MigrationService;