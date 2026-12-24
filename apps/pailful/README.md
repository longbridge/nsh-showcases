# Pailful

Pailful is a macOS app for the files you keep in S3 storage. It works with AWS S3, Cloudflare R2, Hetzner Object Storage and any S3-compatible service. The interface is written in TypeScript with Native Shell.

![A bucket in Pailful with a photo selected and its preview and details on the right](preview0.png)

## Browse buckets like folders

- **One sidebar.** Every connection and its buckets stay in reach.
- **A familiar list.** Expand folders in place, sort by any column, filter by name and go back and forward.
- **Preview beside the list.** Select a file to see it with its size, headers and metadata. Images, text, PDF, audio and video open in a larger preview.

## Move files around

Drop files or folders into a bucket to upload them, and follow each transfer in its own panel. Copy or move items to another folder or bucket, rename them, and create folders. Pailful asks before it replaces something that is already there.

![Three uploads in the transfers panel, one finished and two in progress](preview1.png)

## Share and adjust

Copy a temporary link that anyone can open, or a public URL for buckets served from your own domain. Edit the headers and custom metadata of a file without uploading it again.

## Keep it safe

Secret keys are stored in the macOS Keychain. A connection can be read-only, so nothing in its buckets can be changed from the app.

![The same bucket in dark mode](preview2.png)

[Source on GitHub](https://github.com/anh-ld/pailful)
