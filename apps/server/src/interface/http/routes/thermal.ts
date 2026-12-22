import type { FastifyInstance } from 'fastify';
import { z } from 'zod';
import type { ThermalExecutionGate } from '../../../application/ThermalExecutionGate.js';
import { parseWith } from '../errors.js';

export function thermalRoutes(app: FastifyInstance, gate: ThermalExecutionGate): void {
  app.get('/api/resources/performance', async () => gate.snapshot());
  app.put('/api/resources/performance', async (request) => {
    const body = parseWith(z.object({ thresholdC: z.number().min(35).max(50) }), request.body);
    return gate.setThreshold(body.thresholdC);
  });
}
