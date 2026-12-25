import { execFileSync, spawnSync } from "child_process";
import path from "path";

const root = path.resolve(__dirname);

describe("built ESM package", () => {
  beforeAll(() => {
    execFileSync(
      process.execPath,
      [path.join(root, "node_modules/typescript/bin/tsc"), "-p", "tsconfig.esm.json"],
      { cwd: root, stdio: "pipe" }
    );
  });

  test("imports and runs from a plain Node ESM process", () => {
    const res = spawnSync(
      process.execPath,
      [
        "--input-type=module",
        "-e",
        "import('./dist/esm/index.js').then((m) => console.log(m.humanizeNumber(1234)))",
      ],
      { cwd: root, encoding: "utf8" }
    );

    expect(res.status).toBe(0);
    expect(res.stdout.trim()).toBe("1.23 K");
  });
});
