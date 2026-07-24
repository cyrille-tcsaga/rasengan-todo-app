import { Controller, type Router } from '@rasenganjs/server';

/** Root-level welcome and health-check routes. */
export class HelloController extends Controller {
  /** Registers `GET /` and `GET /health`. */
  routes(router: Router): void {
    router.get('/', async () => new Response('Welcome to your Rasengan Server app!'));
    router.get('/health', async () => Response.json({ status: 'ok' }));
  }
}
