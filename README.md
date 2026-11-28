# SWPS Computer Science Club website

Live at https://kn-cs-swps.github.io. Built with [Astro](https://astro.build) and deployed to GitHub Pages on every push to `main`.

Contact: kn.computerscience@swps.edu.pl

## Add a useful link

Edit [`src/data/links.json`](src/data/links.json) and add an entry. Keep the description short (one line):

```json
{
	"label": "Tools",
	"title": "Site name",
	"url": "https://example.org/",
	"description": "One short sentence about why it's useful."
}
```

Then open a pull request.

## Add an activity

Create a Markdown file in `src/content/activities/`, for example `git-workshop.md`:

```md
---
title: 'Git workshop'
description: 'Hands-on intro to Git and GitHub.'
date: '2027-01-20'
status: 'upcoming'
---

Details about the activity.
```

`date` is optional, so leave it out until it's set. `status` is `upcoming` or `done`.

## Run locally

```sh
npm install
npm run dev
npm run build
```
