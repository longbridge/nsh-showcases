# Longbridge Pro

Longbridge Pro is a desktop app for trading securities on macOS, Windows and Linux. Quotes, charts, order books, orders and holdings share one window, and several of its features are built with Native Shell.

![The Longbridge Pro window with a watchlist, a candlestick chart, an order ticket and live trades](preview0.png)

## Watch, research and trade

Pick a stock from the watchlist to see its chart, order book, trades and capital flow, and place an order from the same window. Panels can be rearranged, and tabs can be opened in windows of their own.

![A heatmap of the S&P 500 grouped by sector, sized by market cap and colored by daily change](preview1.png)

The Market page has indices, sectors, an earnings calendar and this heatmap.

![LongbridgeAI summarizing the US market with a chart and a sector table, next to the Market page](preview2.png)

LongbridgeAI opens beside the page you are on and answers with live quotes, charts and tables.

## What a trading app needs

- **High performance.** Traders keep watchlists, charts and order books open all day, so CPU and memory use has to stay low.
- **High refresh rates.** Scrolling, switching stocks and dragging a chart have to stay smooth while quotes stream in.
- **No room for error.** People place real orders based on the prices, order states and alerts they see.

## Built with Native Shell

Longbridge Pro is written in Rust and rendered on the GPU with GPUI. Native Shell runs inside the app, uses the same renderer and follows the app's theme. These features are built with it and in production:

- **Asset features:** deposits, withdrawals, currency exchange, fund and stock transfers, and bank cards.
- **Price Alerts:** set and manage alerts in a separate window that follows the stock you are viewing.
- **Message Center:** notifications grouped by category, such as fund changes, community posts and news.

The asset features and Price Alerts also ship in the Longbridge app on iOS and Android. Desktop and mobile share one codebase, with a layout for each.

We are building new features with Native Shell too. Community and the Market page are next.

[Longbridge Pro website](https://longbridge.com/desktop)
