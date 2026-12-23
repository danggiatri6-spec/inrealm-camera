export type KimodoOutputFormat = "glb" | "bvh" | "npz" | "fbx" | "all";
export interface KimodoInput {
  prompt: string; duration: number; model?: string; segment_durations?: string;
  seed?: number; num_samples?: number; diffusion_steps?: number; postprocess?: boolean;
  root_margin?: number; output_format?: KimodoOutputFormat;
  output_delivery?: "individual" | "bundle"; preview?: boolean;
  skeleton_mesh?: boolean; include_auxiliary?: boolean;
  image_size?: number; yaw_offset?: number; sample_index?: number;
  scale?: number; filename_prefix?: string; constraints_json?: string;
}
export type ReplicatePredictionStatus = "starting" | "processing" | "succeeded" | "failed" | "canceled";
export interface KimodoJob {
  id: string; status: ReplicatePredictionStatus; outputUrls: readonly string[];
  error?: string; metrics?: Readonly<Record<string, unknown>>;
  createdAt?: string; startedAt?: string; completedAt?: string;
}
interface ReplicatePredictionResponse {
  id: string; status: ReplicatePredictionStatus; output?: unknown; error?: string | null;
  metrics?: Record<string, unknown> | null; created_at?: string;
  started_at?: string | null; completed_at?: string | null;
}
export interface ReplicateKimodoConfig {
  apiToken: string;
  /** Pin a reviewed model version; do not silently follow latest. */
  version: string;
  baseUrl?: string;
}
export type FetchLike = (input: string, init?: RequestInit) => Promise<Response>;

function extractOutputUrls(output: unknown): string[] {
  if (!Array.isArray(output)) return [];
  return output.flatMap((item): string[] => {
    if (typeof item === "string" && /^https?:\/\//i.test(item)) return [item];
    if (item && typeof item === "object") {
      const candidate = item as { url?: unknown; uri?: unknown };
      const value = typeof candidate.url === "string" ? candidate.url : candidate.uri;
      if (typeof value === "string" && /^https?:\/\//i.test(value)) return [value];
    }
    return [];
  });
}
function toJob(response: ReplicatePredictionResponse): KimodoJob {
  return {
    id: response.id, status: response.status, outputUrls: extractOutputUrls(response.output),
    ...(response.error ? { error: response.error } : {}),
    ...(response.metrics ? { metrics: response.metrics } : {}),
    ...(response.created_at ? { createdAt: response.created_at } : {}),
    ...(response.started_at ? { startedAt: response.started_at } : {}),
    ...(response.completed_at ? { completedAt: response.completed_at } : {}),
  };
}

/** Server-side asynchronous client. It returns source asset URLs, not parsed MotionSegments. */
export class ReplicateKimodoClient {
  private readonly baseUrl: string;
  private readonly fetcher: FetchLike;
  constructor(private readonly config: ReplicateKimodoConfig, fetcher: FetchLike = fetch) {
    if (!config.apiToken.trim()) throw new Error("Replicate API token is required");
    if (!config.version.trim()) throw new Error("A pinned Kimodo version is required");
    this.baseUrl = (config.baseUrl ?? "https://api.replicate.com/v1").replace(/\/$/, "");
    this.fetcher = fetcher;
  }
  async create(input: KimodoInput, signal?: AbortSignal): Promise<KimodoJob> {
    this.validateInput(input);
    const response = await this.fetcher(`${this.baseUrl}/predictions`, {
      method: "POST",
      headers: { Authorization: `Bearer ${this.config.apiToken}`, "Content-Type": "application/json" },
      body: JSON.stringify({ version: this.config.version, input }),
      ...(signal ? { signal } : {}),
    });
    return this.readResponse(response);
  }
  async get(predictionId: string, signal?: AbortSignal): Promise<KimodoJob> {
    if (!/^[a-zA-Z0-9_-]+$/.test(predictionId)) throw new Error("Invalid Replicate prediction ID");
    const response = await this.fetcher(`${this.baseUrl}/predictions/${predictionId}`, {
      method: "GET",
      headers: { Authorization: `Bearer ${this.config.apiToken}` },
      ...(signal ? { signal } : {}),
    });
    return this.readResponse(response);
  }
  private validateInput(input: KimodoInput): void {
    if (!input.prompt.trim()) throw new Error("Kimodo prompt is required");
    if (!Number.isFinite(input.duration) || input.duration < 0.5 || input.duration > 30)
      throw new Error("Kimodo duration must be between 0.5 and 30 seconds per segment");
    if (input.num_samples !== undefined && (!Number.isInteger(input.num_samples) || input.num_samples < 1 || input.num_samples > 16))
      throw new Error("Kimodo num_samples must be an integer from 1 to 16");
    if (input.diffusion_steps !== undefined && (!Number.isInteger(input.diffusion_steps) || input.diffusion_steps < 10 || input.diffusion_steps > 500))
      throw new Error("Kimodo diffusion_steps must be an integer from 10 to 500");
    if (input.image_size !== undefined && (!Number.isInteger(input.image_size) || input.image_size < 256 || input.image_size > 1024))
      throw new Error("Kimodo image_size must be an integer from 256 to 1024");
    if (input.sample_index !== undefined && (!Number.isInteger(input.sample_index) || input.sample_index < 0 || input.sample_index > 15))
      throw new Error("Kimodo sample_index must be an integer from 0 to 15");
    if (input.yaw_offset !== undefined && (!Number.isFinite(input.yaw_offset) || input.yaw_offset < -180 || input.yaw_offset > 180))
      throw new Error("Kimodo yaw_offset must be between -180 and 180 degrees");
  }
  private async readResponse(response: Response): Promise<KimodoJob> {
    if (!response.ok) {
      const detail = await response.text();
      throw new Error(`Replicate API ${response.status}: ${detail.slice(0, 500)}`);
    }
    const payload = await response.json() as ReplicatePredictionResponse;
    if (!payload.id || !payload.status) throw new Error("Replicate returned an invalid prediction response");
    return toJob(payload);
  }
}
