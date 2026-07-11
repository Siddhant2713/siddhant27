import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // mermaid rendering needs playwright at runtime (publish-time compile);
  // keep the chain external so builds don't require it installed.
  serverExternalPackages: ["rehype-mermaid", "mermaid-isomorphic", "playwright"],
  images: {
    // covers/gallery/media live in Supabase Storage (public buckets)
    remotePatterns: [{ protocol: "https", hostname: "**.supabase.co" }],
  },
};

export default nextConfig;
