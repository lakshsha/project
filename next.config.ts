import type { NextConfig } from 'next';
import { PHASE_DEVELOPMENT_SERVER } from 'next/constants';

export default function nextConfig(phase: string): NextConfig {
  const devDistDir = process.env.NEXT_DEV_DIST_DIR || '.next-dev';
  return {
    output: 'export',
    trailingSlash: true,
    distDir: phase === PHASE_DEVELOPMENT_SERVER ? devDistDir : '.next',
    images: {
      unoptimized: true,
    },
    allowedDevOrigins: ['*.run.app', 'localhost', '127.0.0.1'],
  };
}
