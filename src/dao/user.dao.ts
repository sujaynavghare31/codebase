import { logger } from '../utils/logger';

export class UserDAO {
  static getTestUser() {
    return {
      username: 'student',
      password: 'Password123'
    };
  }
}