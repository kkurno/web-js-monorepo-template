import { Controller, Get } from '@nestjs/common';
import type { HealthResponse } from '@repo/contracts/health';

@Controller('health')
export class HealthController {
  @Get()
  check(): HealthResponse {
    return { status: 'ok' };
  }
}
