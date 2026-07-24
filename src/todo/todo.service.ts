import { Provider } from '@rasenganjs/server';
import type { Todo } from './todo.model';

/**
 * In-memory CRUD logic for todos.
 *
 * Registered as a singleton provider — state is shared by every
 * consumer that injects it, and is lost on server restart.
 */
export class TodoService extends Provider {
  private todos: Todo[] = [];
  private nextId = 1;

  /** Returns every todo currently in memory. */
  list(): Todo[] {
    return this.todos;
  }

  /** Returns the todo with the given id, or `undefined` if none exists. */
  getById(id: number): Todo | undefined {
    return this.todos.find((t) => t.id === id);
  }

  /** Creates a new todo with `done: false` and returns it. */
  create(title: string): Todo {
    const todo: Todo = { id: this.nextId++, title, done: false };
    this.todos.push(todo);
    return todo;
  }

  /**
   * Applies a partial update (`title` and/or `done`) to the todo with
   * the given id. Returns the updated todo, or `undefined` if no todo
   * with that id exists.
   */
  update(id: number, patch: Partial<Pick<Todo, 'title' | 'done'>>): Todo | undefined {
    const todo = this.getById(id);
    if (!todo) return undefined;

    if (patch.title !== undefined) todo.title = patch.title;
    if (patch.done !== undefined) todo.done = patch.done;

    return todo;
  }

  /** Removes the todo with the given id. Returns whether a todo was removed. */
  remove(id: number): boolean {
    const index = this.todos.findIndex((t) => t.id === id);
    if (index === -1) return false;

    this.todos.splice(index, 1);
    return true;
  }
}
