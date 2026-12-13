import { Test } from '@nestjs/testing';
import { PrismaService } from '../prisma/prisma.service.js';
import { HealthService } from './health.service.js';
import { ServiceUnavailableException } from '@nestjs/common';

describe('HealthService', () => {
  let service: HealthService;
  let prisma: { $queryRaw: ReturnType<typeof vi.fn> };

  beforeEach(async () => {
    prisma = { $queryRaw: vi.fn() };

    const moduleRef = await Test.createTestingModule({
      providers: [HealthService, { provide: PrismaService, useValue: prisma }],
    }).compile();

    service = moduleRef.get(HealthService);
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  it('returns ok when the database responds', async () => {
    // Arrange
    prisma.$queryRaw.mockResolvedValue([{ '?column?': 1 }]);

    // Act
    const result = await service.check();

    // Assert
    expect(result).toEqual({ status: 'ok', database: 'up' });
    expect(prisma.$queryRaw).toHaveBeenCalledOnce();
  });

  it('throws 503 when the database query fails', async () => {
    // Arrange
    prisma.$queryRaw.mockRejectedValue(new Error('connection refused'));

    //Act & Assert
    await expect(service.check()).rejects.toBeInstanceOf(
      ServiceUnavailableException,
    );
    await expect(service.check()).rejects.toMatchObject({
      status: 503,
      response: { status: 'error', database: 'down' },
    });
  });

  it('throws 503 when the database does not respond in time', async () => {
    // Arrange
    vi.useFakeTimers();
    prisma.$queryRaw.mockReturnValue(new Promise(() => {}));
    // Act
    const result = service.check();
    // Attach the assertion before advancing timers to avoid an unhandled rejection.
    const assertion = expect(result).rejects.toBeInstanceOf(
      ServiceUnavailableException,
    );
    await vi.advanceTimersByTimeAsync(1500);
    // Assert
    await assertion;
  });
});
