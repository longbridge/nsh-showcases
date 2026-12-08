# EarBuddy

EarBuddy is a Bluetooth earbud battery monitor that lives in the Windows taskbar. It is built with Native Shell, with no Electron. It reads the charge Windows keeps and sends no command to the earbuds, so a sleeping earbud is left alone.

![EarBuddy home page: a charge ring for each earbud, with the year of use as a heatmap underneath](preview0.png)

## Tray icon

- **Three styles**: percent, battery bar or signal bars, drawn in the taskbar's own color.
- **Warning line**: the icon turns red below the level you choose and can post a Windows notification.
- **Which charge, which device**: the lowest of the earbuds' own charges or their average, read from the connected device that reports a charge or from one you pin.
- **States told apart**: connected with nothing to read shows a green earbud; nothing connected shows a faint one.

## Home page

- **Charge rings**: a ring for the left earbud and one for the right, each filled to its current charge. While the earbuds are connected, the mark in a ring can be dragged, and it springs back when let go.
- **Usage record**: the time the earbuds stay connected adds up by day and is kept on this computer. A heatmap shows the whole year, one column a week, and the bubble under the pointer says the day and how long the earbuds were used.

![The same home page in the dark theme](preview3.png)

![EarBuddy devices page: the earbuds paired with this computer, each with its connection state, charge and last connection](preview1.png)

## Devices

- **One row per earbud**: connected or not, its charge, and when it was last connected.
- **Details on demand**: where Windows keeps the charge, how a connection is told, and the device node.

![EarBuddy settings page: the search field at the top, the tray icon at each charge, and the style and reading interval controls](preview2.png)

## Settings

- **Search**: the field at the top, or `Ctrl+K`, jumps to a setting by name.
- **Heatmap**: five theme colors, and the week labels, month labels and color indicator each switch off.
- **Everything else in one place**: tray style, reading interval, warning line, what the close button does, starting at login and updates. A change takes effect at once and is kept on this computer.

## Updates

EarBuddy checks for a new version when it starts and every six hours while it runs, downloads it in the background, and restarts into it. A version that changes only the interface arrives as a small signed package that the next start runs, with nothing to install.

## Supported earbuds

Any Bluetooth earbuds that report a charge, over Classic and LE Bluetooth alike. Windows keeps the charge and EarBuddy only reads it. The charging case's charge is not read.

[EarBuddy on GitHub](https://github.com/devyujie/earbuddy)
