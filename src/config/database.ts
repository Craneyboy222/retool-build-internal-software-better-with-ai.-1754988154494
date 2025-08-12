/* Database configuration */
import { Sequelize } from 'sequelize';
import { DATABASE_URL, MONGO_URI } from './env';

export const sequelize = new Sequelize(DATABASE_URL);

export const mongoose = require('mongoose');
mongoose.connect(MONGO_URI, {
  useNewUrlParser: true,
  useUnifiedTopology: true
});