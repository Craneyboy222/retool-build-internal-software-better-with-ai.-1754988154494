import DatabaseService from './DatabaseService';

class SeedingService {
  private dbService: DatabaseService;

  constructor(dbService: DatabaseService) {
    this.dbService = dbService;
  }

  async seedDatabase(): Promise<void> {
    try {
      const seedData = [ /* seed data here */ ];
      for (const data of seedData) {
        await this.dbService.validateAndInsert('myCollection', data);
      }
    } catch (err) {
      console.error('Seeding error', err);
      throw err;
    }
  }
}

export default SeedingService;