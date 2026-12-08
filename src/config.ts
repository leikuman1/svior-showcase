// 独立工程博客地址：等新博客正式替换到 leikuman1.github.io 后，只需改这一行即可
export const BLOG_BASE_URL = 'https://leikuman1.github.io/leikuman-site'

export const AUTHOR = {
  name: 'Bao Shiyu',
  handle: 'leikuman1',
  githubUrl: 'https://github.com/leikuman1',
  email: '2775049706@qq.com',
} as const

export function blogPostUrl(slug: string): string {
  return `${BLOG_BASE_URL.replace(/\/$/, '')}/blog/${slug}`
}
