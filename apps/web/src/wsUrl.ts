function resolveWindowHost(location: Pick<Location, "host" | "hostname" | "port">): string {
  if (location.host.length > 0) {
    return location.host;
  }
  return `${location.hostname}${location.port ? `:${location.port}` : ""}`;
}

function resolveSameOriginWsUrl(
  location: Pick<Location, "protocol" | "host" | "hostname" | "port" | "search">,
): string {
  const protocol = location.protocol === "https:" ? "wss:" : "ws:";
  const wsUrl = new URL(`${protocol}//${resolveWindowHost(location)}`);
  const pageToken = new URLSearchParams(location.search).get("token");
  if (pageToken) {
    wsUrl.searchParams.set("token", pageToken);
  }
  return wsUrl.toString();
}

export function resolveWsUrl(): string {
  if (typeof window === "undefined") {
    return "";
  }

  const bridgeUrl = window.desktopBridge?.getWsUrl?.();
  if (typeof bridgeUrl === "string" && bridgeUrl.length > 0) {
    return bridgeUrl;
  }

  const envUrl = import.meta.env.VITE_WS_URL as string | undefined;
  if (typeof envUrl === "string" && envUrl.length > 0) {
    return envUrl;
  }

  return resolveSameOriginWsUrl(window.location);
}

export function resolveWsHttpOrigin(): string {
  if (typeof window === "undefined") {
    return "";
  }

  const wsUrl = resolveWsUrl();
  if (wsUrl.length === 0) {
    return window.location.origin;
  }

  try {
    const url = new URL(wsUrl);
    const protocol =
      url.protocol === "wss:" ? "https:" : url.protocol === "ws:" ? "http:" : url.protocol;
    return `${protocol}//${url.host}`;
  } catch {
    return window.location.origin;
  }
}
