import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  poweredByHeader: false,
  images: {
    formats: ["image/avif", "image/webp"],
  },
  // O endereço automático da Vercel manda para o domínio oficial (evita conteúdo duplicado no Google).
  async redirects() {
    return [
      {
        source: "/:path*",
        has: [{ type: "host", value: "thiago-pires-fgts.vercel.app" }],
        destination: "https://fgts.thiagopiresadvocacia.com.br/:path*",
        permanent: true,
      },
    ];
  },
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
        ],
      },
    ];
  },
};

export default nextConfig;
