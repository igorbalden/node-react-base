import { DataSource } from 'typeorm';
import config from './config/config';
import { User } from './models/user';
import { errorHandler, AppError } from './utils/error-handling';
import { logger } from './utils/logger';

let dataSource: DataSource;

export const initializeDatabase = async (): Promise<DataSource> => {
  try {
    dataSource = new DataSource({
      type: 'sqlite',
      database: config.DB.URI || 'database.sqlite',
      entities: [User],
      synchronize: true,
      logging: false,
    });

    await dataSource.initialize();
    logger.info('SQLite Connection established');
    return dataSource;
  } catch (err) {
    errorHandler.handleError(
      new AppError('database-connection-error', 'Failed to connect to database', 500, false, err)
    );
    process.exit(1);
  }
};

export const getUserRepository = () => {
  if (!dataSource) {
    throw new Error('Database not initialized');
  }
  return dataSource.getRepository(User);
};
