"use client";

function toInstagramEmbedUrl(rawUrl: string): string | null {
  try {
    const parsed = new URL(rawUrl);
    const parts = parsed.pathname.split("/").filter(Boolean);
    const handle = parts[0];
    if (!handle) return null;
    return `https://www.instagram.com/${handle}/embed`;
  } catch {
    return null;
  }
}

export function InstagramEmbed({
  url,
  schoolName,
}: {
  url: string;
  schoolName: string;
}) {
  const embedSrc = toInstagramEmbedUrl(url);
  if (!embedSrc) return null;

  return (
    <div className="ig-live-embed-wrap">
      <iframe
        className="ig-live-embed-frame"
        src={embedSrc}
        title={`${schoolName} Instagram Feed`}
        loading="lazy"
        allowTransparency
        scrolling="no"
      />
    </div>
  );
}


