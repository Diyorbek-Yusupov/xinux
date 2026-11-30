import type { ReleaseType } from "@/data/releases";

const HYDRA = "https://hydra.xinux.uz";

export type HydraReleaseType = Extract<ReleaseType, "stable" | "unstable">;

export interface Iso {
  name: string;
  url: string;
}

async function hydraFetch<T>(path: string): Promise<T> {
  const res = await fetch(`${HYDRA}${path}`, {
    headers: {
      Accept: "application/json",
    },
  });
  if (!res.ok) throw new Error("Failed to fetch from Hydra");
  return await res.json();
}

export async function latestIso(
  hydraReleaseType: HydraReleaseType,
): Promise<Iso | null> {
  const buildInfo = await hydraFetch<{ builds?: number[] }>(
    `/jobset/installer/${hydraReleaseType}/latest-eval`,
  );
  const buildId = buildInfo.builds?.[0];
  if (buildId === undefined) return null;

  const build = await hydraFetch<{ nixname?: string }>(`/build/${buildId}`);
  const nixname = build.nixname;
  if (!nixname) return null;

  const version = nixname.match(/\d+\.\d+/)?.[0];
  const system = nixname.match(/-([a-z\d_]+)-/)?.[1];
  const date = nixname
    .match(/\d{8}/)?.[0]
    ?.replace(/(\d{4})(\d{2})(\d{2})/, "$3.$2.$1");

  return {
    name: `Xinux ${version} ${system} (${date})`,
    url: `${HYDRA}/build/${buildId}/download/1/${nixname}`,
  };
}
