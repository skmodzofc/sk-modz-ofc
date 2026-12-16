const { createServer } = require("http");
const next = require("next");
const port = Number(process.env.SERVER_PORT || process.env.PORT || 3000);
const app = next({ dev: false, dir: __dirname });
const handle = app.getRequestHandler();
app.prepare().then(() => {
  createServer((req, res) => handle(req, res)).listen(port, "0.0.0.0", () => {
    console.log("SK_MODZ_LIVE_ON_PORT_" + port);
  });
}).catch((e) => { console.error("BOOT_ERR:", e); process.exit(1); });
