const test = require("node:test");
const assert = require("node:assert/strict");
const { createServer } = require("../server");

test("the home page responds with a greeting", async (t) => {
  const server = createServer();

  await new Promise((resolve) => {
    server.listen(0, "127.0.0.1", resolve);
  });

  t.after(() => new Promise((resolve) => server.close(resolve)));

  const { port } = server.address();
  const response = await fetch(`http://127.0.0.1:${port}/`);

  assert.equal(response.status, 200);
  assert.equal(await response.text(), "Hello from the Node.js demo app!");
});
