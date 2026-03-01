/* eslint-disable @typescript-eslint/no-unsafe-assignment */

/**
 * We are using the .ts extension on this config to support
 * TypeScript's integration with remark-gfm (table support)
 */

import createMDX from '@next/mdx';

import langHttp from 'highlight.js/lib/languages/http';
import langNginx from 'highlight.js/lib/languages/nginx';
import langTypeScript from 'highlight.js/lib/languages/typescript';
import { NextConfig } from 'next';
import rehypeHighlight from 'rehype-highlight';
import remarkGfm from 'remark-gfm';

type Config = {
  resolve: {
    extensionAlias: any;
    modules: any;
    plugins: any;
  };
};

const nodeModulesPath = new URL('./node_modules', import.meta.url).pathname;

/** @type {import('next').NextConfig} */
const nextConfig: NextConfig = {
  basePath: '/blogs',
  distDir: 'dist',
  pageExtensions: ['js', 'jsx', 'md', 'mdx', 'ts', 'tsx'],
  webpack: (config: Config) => ({
    ...config,
    resolve: {
      ...config.resolve,
      extensionAlias: {
        ...config.resolve.extensionAlias,
        '.js': ['.ts', '.tsx', '.js'],
        '.jsx': ['.ts', '.tsx', '.js'],
      },
      modules: [...(config.resolve.modules || []), nodeModulesPath],
      plugins: [
        ...(config.resolve.plugins || []),
        // new <package>AliasResolverPlugin('@<package>/basics-web', {
        //   '@<package>/basics-next': ['link']
        // }),
      ],
    },
  }),
  eslint: {
    /**
     * Disable ESLint on production builds
     */
    ignoreDuringBuilds: true,
  },
};

/**
 * Define supported languages for syntax highlighting
 */
const supportedLanguages = { http: langHttp, nginx: langNginx, ts: langTypeScript };

const withMDX = createMDX({
  extension: /\.(md|mdx)$/,
  options: {
    /**
     * Allow usage of Markdown tables
     */
    remarkPlugins: [remarkGfm],
    /**
     * Allow usage of code syntax highlighting
     */
    rehypePlugins: [[rehypeHighlight, { languages: supportedLanguages }]],
  },
});

export default withMDX(nextConfig as any);
