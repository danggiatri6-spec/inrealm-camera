import { describe, expect, it, vi } from "vitest";
import { ReplicateKimodoClient, type FetchLike } from "../packages/replicate-kimodo/src/client.js";
function response(payload: unknown, status = 200): Response {
  return new Response(JSON.stringify(payload), { status, headers: { "Content-Type": "application/json" } });
}
describe("ReplicateKimodoClient", () => {
  it("creates a pinned-version asynchronous prediction", async () => {
    const fetcher = vi.fn<FetchLike>().mockResolvedValue(response({ id: "prediction_123", status: "starting", output: null }));
    const client = new ReplicateKimodoClient({ apiToken: "test-token", version: "version-sha" }, fetcher);
    const job = await client.create({ prompt: "A person walks forward, stops, and turns left.", duration: 3.5, output_format: "bvh", preview: false });
    expect(job.id).toBe("prediction_123");
    expect(job.status).toBe("starting");
    expect(fetcher).toHaveBeenCalledWith("https://api.replicate.com/v1/predictions", expect.objectContaining({
      method: "POST", headers: expect.objectContaining({ Authorization: "Bearer test-token" }),
    }));
    const init = fetcher.mock.calls[0]?.[1];
    expect(JSON.parse(String(init?.body))).toMatchObject({ version: "version-sha", input: { output_format: "bvh", preview: false } });
  });
  it("normalizes output URLs from a completed prediction", async () => {
    const fetcher = vi.fn<FetchLike>().mockResolvedValue(response({
      id: "prediction_456", status: "succeeded",
      output: [{ url: "https://replicate.delivery/files/motion.bvh" }, "https://replicate.delivery/files/preview.mp4"],
      metrics: { predict_time: 6.2 },
    }));
    const client = new ReplicateKimodoClient({ apiToken: "test-token", version: "version-sha" }, fetcher);
    const job = await client.get("prediction_456");
    expect(job.status).toBe("succeeded");
    expect(job.outputUrls).toEqual(["https://replicate.delivery/files/motion.bvh", "https://replicate.delivery/files/preview.mp4"]);
    expect(job.metrics?.predict_time).toBe(6.2);
  });
  it("rejects invalid inputs before making a request", async () => {
    const fetcher = vi.fn<FetchLike>();
    const client = new ReplicateKimodoClient({ apiToken: "test-token", version: "version-sha" }, fetcher);
    await expect(client.create({ prompt: "walk", duration: 45 })).rejects.toThrow("duration");
    expect(fetcher).not.toHaveBeenCalled();
  });
  it("does not expose credentials in job data", async () => {
    const fetcher = vi.fn<FetchLike>().mockResolvedValue(response({ id: "prediction_789", status: "failed", error: "model failed" }));
    const client = new ReplicateKimodoClient({ apiToken: "secret-token", version: "version-sha" }, fetcher);
    const job = await client.get("prediction_789");
    expect(JSON.stringify(job)).not.toContain("secret-token");
  });
});
