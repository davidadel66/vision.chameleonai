# Dashboard: Technical

This page will include everything from a technical perspective on a stock. A user should come to this page to see historical view of the stock with support and resistance, and where it is at relatively today. Questions it should answer: 

- Is it in an uptrend or a downtrend?
- How volatile is this stock?
- What do the technical indicators say?
- How has volume been looking lately? 
- What is the percentage of Retail, Daytrade, and institutional volume?
- Is there any Trend pattern? Will it break out? 

## Feature Requirements

### 📊 Chart Enhancements
- **Time Range Selector**: 1D, 1W, 1M, 3M, 6M, 1Y, All buttons
- **Volume Chart**: Histogram below price chart showing volume patterns
- **Chart Types**: Area and Candlestick views (already implemented)
- **Technical Indicators Overlay**: MA20, MA50, Bollinger Bands, RSI overlays

### 📈 Key Metrics Card (Top Section)
- **Live Price Data**: Current price, daily change (+/-$), percentage change (green/red)
- **Session Stats**: Day's high, low, volume, average volume
- **52-Week Range**: Visual range bar showing current price position
- **Market Cap & Float**: Basic company size metrics

### 🎯 Technical Indicators Panel
- **RSI (14)**: Current value with 30/70 overbought/oversold zones
- **MACD**: Signal line, histogram, crossover alerts
- **Moving Averages**: 20, 50, 200-day vs current price (bullish/bearish)
- **Bollinger Bands**: Price position relative to bands
- **Support/Resistance**: Key psychological and technical levels

### 📊 Volume Analysis
- **Volume Profile**: Price levels with highest volume
- **Volume Trends**: Recent volume vs average (institutional vs retail signals)
- **Volume by Session**: Pre-market, regular hours, after-hours
- **Unusual Volume**: Alerts for above-average activity

### 📈 Performance & Volatility
- **Relative Performance**: vs S&P 500, sector ETF, peers
- **Volatility Metrics**: Beta, 30-day volatility, ATR
- **Trend Strength**: ADX, trend direction indicators
- **Momentum**: Rate of change, momentum divergences

### 🎨 Design Approach
- Clean white cards with subtle gray borders
- Green/red color coding for gains/losses
- Mini sparkline charts for trends
- Collapsible sections to reduce clutter
- OpenAI-style typography and spacing

