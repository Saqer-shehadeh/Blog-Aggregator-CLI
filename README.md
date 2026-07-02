# Blog Aggregator

A command-line blog/RSS aggregator built with TypeScript, PostgreSQL, and Drizzle ORM.

This project lets users register, log in, add RSS feeds, follow/unfollow feeds, scrape posts from RSS feeds, and browse the latest posts from the feeds they follow.

## Features

* Register and log in users from the CLI
* Store users, feeds, feed follows, and posts in PostgreSQL
* Add RSS feeds by name and URL
* Follow and unfollow feeds
* List all users
* List all feeds with the user who added them
* Fetch and parse RSS feeds
* Save posts from RSS feeds into the database
* Browse latest posts for the current user
* Long-running aggregator loop with configurable request interval
* Database migrations using Drizzle Kit

## Tech Stack

* TypeScript
* Node.js
* PostgreSQL
* Drizzle ORM
* Drizzle Kit
* fast-xml-parser
* dotenv

## Installation

Clone the repository:

```bash
git clone https://github.com/Saqer-shehadeh/Blog-Aggregator.git
cd Blog-Aggregator
```

Install dependencies:

```bash
npm install
```

## Environment Setup

Create a `.env` file in the root of the project:

```bash
touch .env
```

Add your database URL:

```env
DATABASE_URL=postgres://postgres:your_password@localhost:5432/gator?sslmode=disable
```

The `.env` file is used by Drizzle Kit for migrations.

The app itself uses a local config file at:

```bash
~/.gatorconfig.json
```

Example:

```json
{
  "db_url": "postgres://postgres:your_password@localhost:5432/gator?sslmode=disable",
  "current_user_name": ""
}
```

## Database Setup

Generate migrations:

```bash
npx drizzle-kit generate
```

Run migrations:

```bash
npx drizzle-kit migrate
```

## Running the Project

Run commands using:

```bash
npm run start <command> [args...]
```

## Commands

### Register a user

```bash
npm run start register <username>
```

Example:

```bash
npm run start register saqer
```

Creates a new user and sets them as the current logged-in user.

### Log in

```bash
npm run start login <username>
```

Example:

```bash
npm run start login saqer
```

Sets an existing user as the current logged-in user.

### List users

```bash
npm run start users
```

Shows all users and marks the current user.

Example output:

```txt
* kahya
* saqer (current)
```

### Reset users

```bash
npm run start reset
```

Deletes all users from the database.

### Add a feed

```bash
npm run start addfeed <name> <url>
```

Example:

```bash
npm run start addfeed "Hacker News RSS" "https://hnrss.org/newest"
```

Adds a new RSS feed and associates it with the current user.

### List feeds

```bash
npm run start feeds
```

Lists all feeds in the database, including:

* Feed name
* Feed URL
* User who added the feed

### Follow a feed

```bash
npm run start follow <url>
```

Example:

```bash
npm run start follow "https://hnrss.org/newest"
```

Follows a feed for the current user.

### Unfollow a feed

```bash
npm run start unfollow <url>
```

Example:

```bash
npm run start unfollow "https://hnrss.org/newest"
```

Unfollows a feed for the current user.

### Browse posts

```bash
npm run start browse [limit]
```

Shows the latest posts from feeds followed by the current user.

If no limit is provided, it defaults to `2`.

Examples:

```bash
npm run start browse
```

```bash
npm run start browse 10
```

Example output:

```txt
* A Judicial Wake-Up Call on Government by AI
  URL: https://www.techpolicy.press/a-judicial-wakeup-call-on-government-by-ai/
  Published: Thu Jul 02 2026 17:32:07 GMT+0300
  Feed: Hacker News RSS
```

### Run the aggregator

```bash
npm run start agg <time_between_reqs>
```

The `agg` command runs a long-running RSS scraper loop.

Examples:

```bash
npm run start agg 10s
```

```bash
npm run start agg 1m
```

Supported duration formats:

```txt
ms
s
m
h
```

Examples:

```txt
500ms
10s
1m
1h
```

The aggregator:

1. Finds the next feed to fetch
2. Fetches and parses the RSS feed
3. Saves new posts to the database
4. Marks the feed as fetched
5. Repeats after the given interval

Stop the aggregator with:

```bash
Ctrl + C
```

## Database Tables

### users

Stores application users.

Fields:

* `id`
* `created_at`
* `updated_at`
* `name`

### feeds

Stores RSS feed sources.

Fields:

* `id`
* `created_at`
* `updated_at`
* `name`
* `url`
* `user_id`
* `last_fetched_at`

### feed_follow

Stores which users follow which feeds.

Fields:

* `id`
* `created_at`
* `updated_at`
* `user_id`
* `feed_id`

The `user_id` and `feed_id` pair is unique, so a user cannot follow the same feed twice.

### posts

Stores posts scraped from RSS feeds.

Fields:

* `id`
* `created_at`
* `updated_at`
* `title`
* `url`
* `description`
* `published_at`
* `feed_id`

The `url` field is unique to prevent duplicate posts.

## Project Structure

```txt
Blog-Aggregator/
├── drizzle/
├── src/
│   ├── lib/
│   │   └── db/
│   │       ├── queries/
│   │       └── schema.ts
│   ├── agg.ts
│   ├── browse.ts
│   ├── commands.ts
│   ├── config.ts
│   ├── feed.ts
│   ├── follow.ts
│   ├── index.ts
│   ├── login.ts
│   ├── middleware.ts
│   ├── register.ts
│   ├── resetusers.ts
│   ├── types.ts
│   └── unfollow.ts
├── .env
├── .gitignore
├── drizzle.config.ts
├── package.json
├── package-lock.json
├── README.md
└── tsconfig.json
```

## Notes

* Do not commit `.env` or `node_modules`.
* The `.env` file is used by Drizzle Kit.
* The `~/.gatorconfig.json` file is used by the CLI app.
* RSS feeds may publish dates in different formats, so the scraper handles invalid dates safely.
* Duplicate posts are skipped because post URLs are unique.

## Example Workflow

```bash
npm run start register saqer
npm run start addfeed "Hacker News RSS" "https://hnrss.org/newest"
npm run start follow "https://hnrss.org/newest"
npm run start agg 10s
```

Stop the aggregator with `Ctrl + C`, then browse posts:

```bash
npm run start browse 5
```
