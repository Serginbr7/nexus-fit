import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: 'export',
  images: {
    unoptimized: true,
  },
  // Se o deploy for em um subdiretório (ex: Serginbr7.github.io/nexus-fit), 
  // descomente as linhas abaixo e substitua 'nexus-fit' pelo nome do repositório.
  // basePath: '/nexus-fit',
  // assetPrefix: '/nexus-fit',
};

export default nextConfig;
