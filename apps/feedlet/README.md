# Feedlet

Feedlet is a quiet RSS reader for iOS and Android. It keeps the interface out of the way so the reading comes first, with a warm light theme and a true dark mode that follows the system or can be switched by hand.

## Feed management

Add any RSS, Atom or JSON Feed URL, or paste a blog address and let Feedlet find the feed. Subscriptions can be grouped into folders, renamed, and removed without deleting the articles already downloaded.

## Reading

The article list offers unread, starred and offline views, per-feed and per-folder filters, and full-text search across titles, summaries and cached article bodies, including Chinese text. Opening an article online fetches the full text when the feed only publishes a summary. Offline, the cached version stays available and the app says so instead of failing.

Article pages render HTML and Markdown natively with comfortable typography, code highlighting, tables and images. Images can be opened full screen, and http links open in an in-app browser rather than leaving Feedlet.

## Offline first

Everything lives in a local SQLite database: subscriptions, folders, articles, bodies, read state, stars and reading positions. Feedlet starts from local data and only refreshes when asked, and articles can be saved with their images for reading without a connection. Reopening an article returns to the previous scroll position.

## Made for phones

The layout adapts from a single column on a phone to a richer wide-screen layout, with a drawer for folders and smart views. Body text is available in a system font or a monospace font, and dark mode is a first-class part of the design.
