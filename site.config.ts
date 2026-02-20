import { siteConfig } from './lib/site-config'

export default siteConfig({
  // the site's root Notion page (required)
  // ✅ This is set to Henry's portfolio Notion page
  // IMPORTANT: Make sure this page is publicly shared in Notion
  // (Open Notion → Share → Enable "Share to web")
  rootNotionPageId: '9c578f25ce864bb8a6e622840b96f09d',

  // if you want to restrict pages to a single notion workspace (optional)
  rootNotionSpaceId: null,

  // basic site info (required)
  name: 'Henry Davis — UX Designer',
  // Your live URL — GitHub Pages serves this at hankerinooo.github.io/hensite
  // If you ever add a custom domain, update this to match
  domain: 'hankerinooo.github.io/hensite',
  author: 'Henry Davis',

  // open graph metadata (optional)
  description:
    'UX Designer crafting thoughtful, human-centered digital experiences.',

  // social usernames / URLs (optional)
  // ✏️ Uncomment and fill in the ones you use
  // twitter: 'yourhandle',
  // linkedin: 'yourlinkedinslug',
  // dribbble: 'yourhandle',
  // newsletter: 'https://yournewsletter.com',
  // youtube: 'yourchannel',

  // default notion icon and cover images for site-wide consistency (optional)
  defaultPageIcon: null,
  defaultPageCover: null,
  defaultPageCoverPosition: 0.5,

  // whether or not to enable support for LQIP preview images (optional)
  isPreviewImageSupportEnabled: true,

  isRedisEnabled: false,

  // Search requires a server-side API route which isn't available on GitHub Pages
  isSearchEnabled: false,

  pageUrlOverrides: null,

  navigationStyle: 'default'
})
