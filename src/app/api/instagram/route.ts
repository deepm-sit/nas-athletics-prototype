import { NextRequest, NextResponse } from "next/server";

export type InstagramPost = {
  shortcode: string;
  image: string;
  permalink: string;
};

export type InstagramProfilePayload = {
  username: string;
  fullName: string;
  followers: number | null;
  postsCount: number | null;
  profilePicUrl: string;
  posts: InstagramPost[];
};

function decodeInstagramEscapes(raw: string): string {
  return raw
    .replace(/\\+"/g, '"')
    .replace(/\\+\//g, "/")
    .replace(/\\+u0026/g, "&")
    .replace(/\\+u0025/g, "%");
}

function proxyImageUrl(rawUrl: string): string {
  return `/api/instagram/image?url=${encodeURIComponent(rawUrl)}`;
}

export async function GET(request: NextRequest) {
  const handle = request.nextUrl.searchParams.get("handle") ?? "";
  if (!/^[a-zA-Z0-9_][a-zA-Z0-9._]{0,29}$/.test(handle)) {
    return NextResponse.json(
      { error: "Invalid Instagram handle" },
      { status: 400 },
    );
  }

  try {
    const res = await fetch(`https://www.instagram.com/${handle}/embed/`, {
      headers: {
        "User-Agent": "Mozilla/5.0",
      },
      next: { revalidate: 300 },
    });

    if (!res.ok) {
      return NextResponse.json(
        { error: `Instagram returned ${res.status}` },
        { status: 502 },
      );
    }

    const html = await res.text();
    const unescaped = decodeInstagramEscapes(html);

    const fullNameMatch = unescaped.match(/"full_name":"([^"]+)"/);
    const followersMatch = unescaped.match(
      /"edge_followed_by":\{"count":(\d+)\}/,
    );
    const postsCountMatch = unescaped.match(
      /"edge_owner_to_timeline_media":\{"count":(\d+)\}/,
    );
    const profilePicMatch = unescaped.match(/"profile_pic_url":"([^"]+)"/);

    const posts: InstagramPost[] = [];
    const seenImages = new Set<string>();
    const seenShortcodes = new Set<string>();
    const itemRegex = /"shortcode":"([^"]+)".{0,1400}?"display_url":"([^"]+)"/g;

    for (const match of unescaped.matchAll(itemRegex)) {
      const shortcode = match[1];
      const displayUrl = match[2];
      if (!shortcode || !displayUrl) continue;
      if (seenShortcodes.has(shortcode) || seenImages.has(displayUrl)) continue;
      seenShortcodes.add(shortcode);
      seenImages.add(displayUrl);
      posts.push({
        shortcode,
        image: proxyImageUrl(displayUrl),
        permalink: `https://www.instagram.com/p/${shortcode}/`,
      });
      if (posts.length >= 18) break;
    }

    const payload: InstagramProfilePayload = {
      username: handle,
      fullName: fullNameMatch?.[1] ?? handle,
      followers: followersMatch ? Number(followersMatch[1]) : null,
      postsCount: postsCountMatch ? Number(postsCountMatch[1]) : null,
      profilePicUrl: profilePicMatch?.[1]
        ? proxyImageUrl(profilePicMatch[1])
        : "",
      posts,
    };

    return NextResponse.json(payload, {
      headers: {
        "Cache-Control": "public, s-maxage=1800, stale-while-revalidate=3600",
      },
    });
  } catch (err) {
    return NextResponse.json(
      {
        error: err instanceof Error ? err.message : "Failed to fetch Instagram",
      },
      { status: 500 },
    );
  }
}
