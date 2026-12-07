import { describe, expect, it } from "vitest";
import { GET } from "./route";

describe("GET /healthz", () => {
  it("given the server is up, when asked, then it answers ok", async () => {
    const response = GET();

    expect(response.status).toBe(200);
    expect(await response.text()).toBe("ok");
  });
});
