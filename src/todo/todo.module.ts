import { defineModule } from '@rasenganjs/server';
import { TodoController } from './todo.controller';
import { TodoService } from './todo.service';

/** Todo feature module — mounts `TodoController` under `/api`. */
export default defineModule({
  name: 'TodoModule',
  prefix: '/api',
  controllers: [TodoController],
  providers: [TodoService],
});
