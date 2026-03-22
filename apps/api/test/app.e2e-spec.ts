import { Test } from '@nestjs/testing';
import { INestApplication } from '@nestjs/common';
import request from 'supertest';
import { AppModule } from '../src/app.module';

describe('App (e2e)', () => {
  let app: INestApplication;

  beforeAll(async () => {
    const moduleFixture = await Test.createTestingModule({ imports: [AppModule] }).compile();
    app = moduleFixture.createNestApplication();
    app.setGlobalPrefix('api');
    await app.init();
  });

  afterAll(async () => {
    await app.close();
  });

  it('/api/health (GET)', async () => {
    const response = await request(app.getHttpServer()).get('/api/health').expect(200);
    expect(response.body.ok).toBe(true);
    expect(response.body.redis).toBe('PONG');
  });

  it('/api/roles (GET)', async () => {
    const response = await request(app.getHttpServer()).get('/api/roles').expect(200);
    expect(Array.isArray(response.body)).toBe(true);
    expect(response.body[0].permissionCodes.length).toBeGreaterThan(0);
  });
});
