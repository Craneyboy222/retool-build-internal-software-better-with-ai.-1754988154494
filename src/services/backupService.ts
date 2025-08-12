import { exec } from 'child_process';

class BackupService {
  async backupPostgres(): Promise<void> {
    try {
      exec('pg_dump mydb > backup.sql', (error, stdout, stderr) => {
        if (error) {
          console.error('Backup error', error);
          throw error;
        }
        console.log('Backup successful:', stdout);
      });
    } catch (err) {
      console.error('Postgres backup error', err);
      throw err;
    }
  }

  async backupMongo(): Promise<void> {
    try {
      exec('mongodump --out /backup/mongo', (error, stdout, stderr) => {
        if (error) {
          console.error('Backup error', error);
          throw error;
        }
        console.log('Backup successful:', stdout);
      });
    } catch (err) {
      console.error('MongoDB backup error', err);
      throw err;
    }
  }
}

export default BackupService;