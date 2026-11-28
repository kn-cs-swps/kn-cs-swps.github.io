import { getCollection } from 'astro:content';
import rss from '@astrojs/rss';
import { SITE_DESCRIPTION, SITE_TITLE } from '../consts';

export async function GET(context) {
	const activities = (await getCollection('activities')).filter((a) => a.data.date);
	return rss({
		title: SITE_TITLE,
		description: SITE_DESCRIPTION,
		site: context.site,
		items: activities.map((a) => ({
			title: a.data.title,
			description: a.data.description,
			pubDate: a.data.date,
			link: `/activities/${a.id}/`,
		})),
	});
}
