import { Test } from '@nestjs/testing';
import { healthResponseSchema } from '@repo/contracts/health';
import request from 'supertest';
import { AppModule } from '../../app.module.js';

describe('GET /health', () => {
  it('returns a body that matches the contract', async () => {
    const moduleRef = await Test.createTestingModule({
      imports: [AppModule],
    }).compile();
    const app = moduleRef.createNestApplication();
    await app.init();

    const res = await request(app.getHttpServer()).get('/health').expect(200);
    expect(healthResponseSchema.parse(res.body)).toEqual({ status: 'ok' });

    await app.close();
  });
});
