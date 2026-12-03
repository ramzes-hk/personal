// Site-wide settings. Edit these first.

export const SITE_TITLE = 'Your Name';
export const SITE_DESCRIPTION = 'Writing, projects, and notes.';
export const AUTHOR = 'Your Name';

// Shown in the header and footer. `icon` must be one of the keys in
// src/components/SocialLinks.astro (github, mastodon, rss).
export const SOCIAL_LINKS = [
	{ label: 'GitHub', href: 'https://github.com/your-username', icon: 'github' },
	{ label: 'RSS feed', href: '/rss.xml', icon: 'rss' },
] as const;
