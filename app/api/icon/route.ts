const MAX_RETRIES = 3;

const cache = new Map<string, string>();

async function fetchWithRetry(url: string) {
  for (let i = 0; i < MAX_RETRIES; i++) {
    try {
      const res = await fetch(url);
      if (res.ok) {
        return res.text();
      }
    } catch (error) {
      // retry again
    }
  }
  return null;
}

function svgResponse(svg: string): Response {
  return new Response(svg, {
    headers: {
      "Content-Type": "image/svg+xml",
      "Cache-Control": "public, max-age=86400, s-maxage=86400",
    },
  });
}

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);
  const url = searchParams.get("url");
  if (!url) {
    return new Response("URL parameter is required", { status: 400 });
  }

  try {
    new URL(url);
  } catch (error) {
    return new Response("Invalid URL", { status: 400 });
  }

  const cachedSvg = cache.get(url);
  if (cachedSvg) {
    return svgResponse(cachedSvg);
  }

  const svg = await fetchWithRetry(url);

  if (!svg) {
    return new Response("Icon not found", { status: 404 });
  }

  cache.set(url, svg);

  return svgResponse(svg);
}
