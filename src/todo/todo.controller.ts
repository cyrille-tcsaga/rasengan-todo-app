import { Controller, type Router } from "@rasenganjs/server";
import { requireTitle } from "./middlewares/validate-todo-body.middleware";
import { TodoService } from "./todo.service";

/** CRUD routes for todos, mounted under the `/api` prefix by `TodoModule`. */
export class TodoController extends Controller {
  constructor(private todoService: TodoService) {
    super();
  }

  /** Registers the `/todos` CRUD routes. */
  routes(router: Router): void {
    router.get("/todos", this.list);
    router.get("/todos/:id", this.getOne);
    router.post("/todos", requireTitle, this.create);
    router.patch("/todos/:id", this.update);
    router.delete("/todos/:id", this.remove);
  }

  /** `GET /todos` — returns every todo. */
  private list = async () => {
    return Response.json(this.todoService.list());
  };

  /** `GET /todos/:id` — returns a single todo, or 404 if it doesn't exist. */
  private getOne = async (ctx: any) => {
    const id = Number(ctx.params.id);
    const todo = this.todoService.getById(id);

    if (!todo) {
      return ctx.res.status(404).json({ error: "Todo not found" });
    }

    return ctx.res.json(todo);
  };

  /**
   * `POST /todos` — creates a todo from `{ title }`.
   * `title` is guaranteed present by the `requireTitle` route middleware.
   */
  private create = async (ctx: any) => {
    const { title } = ctx.body;
    const todo = this.todoService.create(title);

    return ctx.res.status(201).json(todo);
  };

  /** `PATCH /todos/:id` — updates `title` and/or `done`, or 404 if the todo doesn't exist. */
  private update = async (ctx: any) => {
    const id = Number(ctx.params.id);
    const { title, done } = ctx.body ?? {};

    const todo = this.todoService.update(id, { title, done });

    if (!todo) {
      return ctx.res.status(404).json({ error: "Todo not found" });
    }

    return ctx.res.json(todo);
  };

  /** `DELETE /todos/:id` — removes a todo, or 404 if it doesn't exist. */
  private remove = async (ctx: any) => {
    const id = Number(ctx.params.id);
    const removed = this.todoService.remove(id);

    if (!removed) {
      return ctx.res.status(404).json({ error: "Todo not found" });
    }

    return ctx.res.status(204).send("");
  };
}
