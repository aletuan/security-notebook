import {defineConfig} from 'astro/config';
import mdx from '@astrojs/mdx';
import {projectPaths} from './scripts/project-paths.mjs';

const pages = process.env.NOTEBOOK_PAGES === '1';
export default defineConfig({
  ...(pages ? {
    site:'https://aletuan.github.io',
    base:'/security-notebook',
    outDir:'./dist-pages'
  } : {}),
  markdown:{smartypants:false},
  integrations:[mdx({smartypants:false}),projectPaths()],
  build:{inlineStylesheets:'never'},
  devToolbar:{enabled:false}
});
