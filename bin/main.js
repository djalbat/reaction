"use strict";

const { App, StaticRouter } = require("subservience"),
      { createLiveReloadHandler } = require("lively-cli");

const app = new App(),
      staticRouter = new StaticRouter("."),
      liveReloadHandler = createLiveReloadHandler("./example.js");

app.use(staticRouter);

app.get("/live-reload", liveReloadHandler);

app.listen(8888);
