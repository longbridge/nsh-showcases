# wsv

wsv manages a local web stack on Windows 11. It installs and runs Nginx, PHP and MySQL, plus Redis or Valkey and Mailpit when you want them, and creates WordPress sites on top. Everything runs natively, without containers or a virtual machine.

## Features

- **Overview of the stack.** See every service with its version, ports and uptime, and start, stop or restart it in place.
- **Several versions side by side.** Install more than one PHP version and pin a site to the one it needs, while the others follow the default.
- **WordPress sites from a form.** Enter a name, and wsv creates the folder, database, Nginx config, hosts entry and WordPress install. A preview lists what will be created first.
- **Start from existing work.** Create a site from a folder, a backup archive or an All-in-One WP Migration file.
- **Local HTTPS.** Sites get certificates signed by a local certificate authority on the same computer.
- **Tray controls.** Close the window and keep controlling the services from the notification area.

The desktop app and the command line tool are both written in Rust and share one core. The desktop interface is built with Native Shell.

## Links

- [Website](https://wsv.ultrafast.work/)
- [Source code](https://github.com/ultrafastwork/wsv)
