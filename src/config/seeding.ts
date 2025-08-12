/* Seeding configuration */
import { sequelize } from './database';

export const seedDatabase = async () => {
  try {
    await sequelize.sync({ force: true });
    // Add seeding logic here
    console.log('Database seeded successfully');
  } catch (error) {
    console.error('Seeding failed:', error);
  }
};