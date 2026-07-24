import { bootstrap } from "@rasenganjs/server";
import appModule from "./app.module";

/** Server entry point — compiles and starts the app defined by `appModule`. */
bootstrap((app) => {
  app.registerModule(appModule);
});
