import { defineModule } from "@rasenganjs/server";
import { HelloController } from "./hello/hello.controller";
import todoModule from "./todo/todo.module";

/** Root module — registers top-level controllers and imports feature modules. */
export default defineModule({
    name: "AppModule",
    controllers: [HelloController],
    imports: [todoModule]
});
