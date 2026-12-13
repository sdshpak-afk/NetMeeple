import {
  Injectable,
  ServiceUnavailableException,
  Logger,
} from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service.js';
import type { HealthResponse } from '@netmeeple/shared';

@Injectable()
export class HealthService {
  private readonly logger = new Logger(HealthService.name);
  constructor(private readonly prisma: PrismaService) {}

  async check(): Promise<HealthResponse> {
    let timer: NodeJS.Timeout | undefined;

    try {
      await Promise.race([
        this.prisma.$queryRaw`SELECT 1`,
        new Promise((_, reject) => {
          timer = setTimeout(() => reject(new Error('DB timeout')), 1500);
        }),
      ]);

      return {
        status: 'ok',
        database: 'up',
      };
    } catch (error) {
      this.logger.error('Database health check failed', error);
      throw new ServiceUnavailableException({
        status: 'error',
        database: 'down',
      } satisfies HealthResponse);
    } finally {
      clearTimeout(timer);
    }
  }
}
