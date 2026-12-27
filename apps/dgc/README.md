# DGC - Dev Garbage Collector

DGC scans the folders you choose and finds dev garbage by your own rules. It shows how much space each project takes, and you decide what to clean. Linux for now.

## See where the space goes

Totals per project kind and a sortable project list show the space you can free. Each project shows its kinds, its last build and whether it is in Git. Search and filters narrow the list, for example to projects you have not built for a long time.

## Your own rules

Any project, any rules: you define what counts as a project and what DGC cleans in it. All in a single config file.

## Clean with care

Cleaned output goes to the trash, so you can restore it. Files tracked by Git stay.

## Nix support

DGC can also clean the Nix store, but only on your command. This step deletes unused store paths permanently.

[GitHub repository](https://github.com/sectore/dgc)
