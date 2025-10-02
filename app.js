// Stock Analysis Dashboard JavaScript

class StockDashboard {
    constructor() {
        this.stocks = new Map(); // Store added stocks
        this.stockDatabase = this.initializeStockDatabase();
        this.initializeEventListeners();
        this.updatePortfolioStats();
        this.showEmptyState();
    }

    initializeStockDatabase() {
        // Comprehensive stock database with realistic data
        const database = new Map();
        
        // Indian stocks
        const indianStocks = [
            { ticker: 'TCS', name: 'Tata Consultancy Services', sector: 'Technology', price: 4150, pe: 28.5, beta: 0.85, marketCap: '15.2T' },
            { ticker: 'INFY', name: 'Infosys Limited', sector: 'Technology', price: 1850, pe: 25.2, beta: 0.92, marketCap: '7.8T' },
            { ticker: 'HDFCBANK', name: 'HDFC Bank Limited', sector: 'Banking', price: 1680, pe: 18.5, beta: 1.1, marketCap: '12.5T' },
            { ticker: 'WIPRO', name: 'Wipro Limited', sector: 'Technology', price: 650, pe: 22.8, beta: 0.95, marketCap: '3.5T' },
            { ticker: 'RELIANCE', name: 'Reliance Industries', sector: 'Energy', price: 2890, pe: 15.2, beta: 1.2, marketCap: '19.5T' },
            { ticker: 'BHARTIARTL', name: 'Bharti Airtel Limited', sector: 'Telecom', price: 1520, pe: 24.8, beta: 0.88, marketCap: '8.9T' }
        ];

        // US stocks
        const usStocks = [
            { ticker: 'AAPL', name: 'Apple Inc.', sector: 'Technology', price: 175, pe: 28.9, beta: 1.2, marketCap: '2.7T' },
            { ticker: 'MSFT', name: 'Microsoft Corporation', sector: 'Technology', price: 420, pe: 32.1, beta: 0.95, marketCap: '3.1T' },
            { ticker: 'GOOGL', name: 'Alphabet Inc.', sector: 'Technology', price: 140, pe: 25.6, beta: 1.1, marketCap: '1.8T' },
            { ticker: 'TSLA', name: 'Tesla Inc.', sector: 'Automotive', price: 250, pe: 48.2, beta: 2.1, marketCap: '800B' },
            { ticker: 'NVDA', name: 'NVIDIA Corporation', sector: 'Technology', price: 875, pe: 65.8, beta: 1.8, marketCap: '2.2T' },
            { ticker: 'AMZN', name: 'Amazon.com Inc.', sector: 'E-commerce', price: 145, pe: 42.5, beta: 1.3, marketCap: '1.5T' },
            { ticker: 'META', name: 'Meta Platforms Inc.', sector: 'Social Media', price: 315, pe: 22.8, beta: 1.4, marketCap: '800B' },
            { ticker: 'JPM', name: 'JPMorgan Chase & Co.', sector: 'Banking', price: 185, pe: 12.5, beta: 1.1, marketCap: '540B' }
        ];

        // Add all stocks to database
        [...indianStocks, ...usStocks].forEach(stock => {
            database.set(stock.ticker.toUpperCase(), stock);
        });

        return database;
    }

    generateStockData(ticker) {
        // If stock exists in database, use that data
        if (this.stockDatabase.has(ticker.toUpperCase())) {
            return this.stockDatabase.get(ticker.toUpperCase());
        }

        // Generate realistic data for any ticker
        const sectors = ['Technology', 'Banking', 'Healthcare', 'Energy', 'Consumer Goods', 'Manufacturing', 'Telecom', 'Real Estate'];
        const companyNames = {
            'IBM': 'International Business Machines',
            'ORCL': 'Oracle Corporation',
            'CRM': 'Salesforce Inc.',
            'NFLX': 'Netflix Inc.',
            'DIS': 'The Walt Disney Company',
            'V': 'Visa Inc.',
            'MA': 'Mastercard Inc.',
            'PYPL': 'PayPal Holdings Inc.',
            'INTC': 'Intel Corporation',
            'AMD': 'Advanced Micro Devices'
        };

        return {
            ticker: ticker.toUpperCase(),
            name: companyNames[ticker.toUpperCase()] || `${ticker.toUpperCase()} Corporation`,
            sector: sectors[Math.floor(Math.random() * sectors.length)],
            price: Math.floor(Math.random() * 800) + 50,
            pe: (Math.random() * 40 + 10).toFixed(1),
            beta: (Math.random() * 1.5 + 0.5).toFixed(2),
            marketCap: this.generateMarketCap()
        };
    }

    generateMarketCap() {
        const caps = ['1.2T', '850B', '450B', '120B', '75B', '25B', '8.5B', '2.1B'];
        return caps[Math.floor(Math.random() * caps.length)];
    }

    generateTechnicalData(ticker, price) {
        // Generate realistic technical indicators
        const rsi = (Math.random() * 60 + 20).toFixed(1); // 20-80 range
        const macd = ((Math.random() - 0.5) * 10).toFixed(2); // -5 to +5 range
        const volume = this.formatVolume(Math.floor(Math.random() * 50000000) + 1000000); // 1M-50M range
        const dailyChange = ((Math.random() - 0.5) * 10).toFixed(2); // -5% to +5% range
        
        // Generate trading signal based on RSI and MACD
        let signal = 'HOLD';
        if (parseFloat(rsi) < 30 && parseFloat(macd) > 0) signal = 'BUY';
        else if (parseFloat(rsi) > 70 && parseFloat(macd) < 0) signal = 'SELL';
        else if (parseFloat(rsi) < 40 && parseFloat(macd) > -1) signal = 'BUY';
        else if (parseFloat(rsi) > 60 && parseFloat(macd) < 1) signal = 'SELL';

        return {
            rsi: parseFloat(rsi),
            macd: parseFloat(macd),
            volume,
            dailyChange: parseFloat(dailyChange),
            signal
        };
    }

    formatVolume(volume) {
        if (volume >= 1000000) {
            return (volume / 1000000).toFixed(1) + 'M';
        } else if (volume >= 1000) {
            return (volume / 1000).toFixed(1) + 'K';
        }
        return volume.toString();
    }

    initializeEventListeners() {
        const stockInput = document.getElementById('stockInput');
        const addStockBtn = document.getElementById('addStockBtn');
        const quickAddButtons = document.querySelectorAll('.quick-add-btn');

        // Add stock button
        addStockBtn.addEventListener('click', () => this.handleAddStock());

        // Enter key support
        stockInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                this.handleAddStock();
            }
        });

        // Quick add buttons
        quickAddButtons.forEach(btn => {
            btn.addEventListener('click', () => {
                const ticker = btn.getAttribute('data-ticker');
                this.addStock(ticker);
            });
        });

        // Clear input on focus
        stockInput.addEventListener('focus', () => {
            this.hideMessage();
        });
    }

    handleAddStock() {
        const input = document.getElementById('stockInput');
        const ticker = input.value.trim().toUpperCase();
        
        if (!ticker) {
            this.showMessage('Please enter a stock ticker', 'error');
            return;
        }

        if (this.stocks.has(ticker)) {
            this.showMessage(`${ticker} is already in your portfolio`, 'error');
            return;
        }

        this.addStock(ticker);
        input.value = '';
    }

    addStock(ticker) {
        try {
            // Generate stock data (never fails)
            const stockData = this.generateStockData(ticker);
            const technicalData = this.generateTechnicalData(ticker, stockData.price);
            
            const completeStockData = {
                ...stockData,
                ...technicalData
            };

            // Add to portfolio
            this.stocks.set(ticker.toUpperCase(), completeStockData);
            
            // Create and display stock card
            this.createStockCard(completeStockData);
            
            // Update portfolio statistics
            this.updatePortfolioStats();
            
            // Hide empty state
            this.hideEmptyState();
            
            // Show success message
            this.showMessage(`Successfully added ${ticker} to your portfolio`, 'success');
            
        } catch (error) {
            console.error('Error adding stock:', error);
            this.showMessage('Error adding stock. Please try again.', 'error');
        }
    }

    createStockCard(stock) {
        const stocksGrid = document.getElementById('stocksGrid');
        
        const card = document.createElement('div');
        card.className = 'stock-card new-card';
        card.setAttribute('data-ticker', stock.ticker);
        card.id = `stock-card-${stock.ticker}`;
        
        const priceChangeClass = stock.dailyChange >= 0 ? 'price-positive' : 'price-negative';
        const priceChangeSign = stock.dailyChange >= 0 ? '+' : '';
        
        card.innerHTML = `
            <button class="remove-btn" onclick="dashboard.removeStock('${stock.ticker}')" title="Remove stock">×</button>
            
            <div class="stock-header">
                <div class="stock-info">
                    <h3>${stock.ticker}</h3>
                    <p class="stock-name">${stock.name}</p>
                    <p class="stock-sector">${stock.sector}</p>
                </div>
            </div>
            
            <div class="stock-price">
                <span class="current-price">$${stock.price}</span>
                <span class="price-change ${priceChangeClass}">
                    ${priceChangeSign}${stock.dailyChange}%
                </span>
            </div>
            
            <div class="stock-indicators">
                <div class="indicator">
                    <span class="indicator-label">RSI</span>
                    <span class="indicator-value">${stock.rsi}</span>
                </div>
                <div class="indicator">
                    <span class="indicator-label">MACD</span>
                    <span class="indicator-value">${stock.macd}</span>
                </div>
                <div class="indicator">
                    <span class="indicator-label">P/E Ratio</span>
                    <span class="indicator-value">${stock.pe}</span>
                </div>
                <div class="indicator">
                    <span class="indicator-label">Beta</span>
                    <span class="indicator-value">${stock.beta}</span>
                </div>
                <div class="indicator">
                    <span class="indicator-label">Volume</span>
                    <span class="indicator-value">${stock.volume}</span>
                </div>
                <div class="indicator">
                    <span class="indicator-label">Market Cap</span>
                    <span class="indicator-value">${stock.marketCap}</span>
                </div>
            </div>
            
            <div class="trading-signal signal-${stock.signal.toLowerCase()}">
                ${stock.signal}
            </div>
        `;
        
        stocksGrid.appendChild(card);
        
        // Remove new-card class after animation
        setTimeout(() => {
            card.classList.remove('new-card');
        }, 300);
    }

    removeStock(ticker) {
        if (this.stocks.has(ticker)) {
            // Remove from portfolio data
            this.stocks.delete(ticker);
            
            // Find and remove card from DOM using multiple selectors for safety
            const cardById = document.getElementById(`stock-card-${ticker}`);
            const cardByAttribute = document.querySelector(`[data-ticker="${ticker}"]`);
            const cardToRemove = cardById || cardByAttribute;
            
            if (cardToRemove) {
                cardToRemove.remove();
            } else {
                console.warn(`Could not find card for ticker: ${ticker}`);
            }
            
            // Update portfolio statistics
            this.updatePortfolioStats();
            
            // Show empty state if no stocks
            if (this.stocks.size === 0) {
                this.showEmptyState();
            }
            
            this.showMessage(`Removed ${ticker} from your portfolio`, 'success');
        }
    }

    updatePortfolioStats() {
        const totalStocksEl = document.getElementById('totalStocks');
        const portfolioValueEl = document.getElementById('portfolioValue');
        const averageReturnEl = document.getElementById('averageReturn');
        const riskLevelEl = document.getElementById('riskLevel');
        
        const stocksArray = Array.from(this.stocks.values());
        const totalStocks = stocksArray.length;
        
        if (totalStocks === 0) {
            totalStocksEl.textContent = '0';
            portfolioValueEl.textContent = '$0';
            averageReturnEl.textContent = '0.00%';
            riskLevelEl.textContent = 'Low';
            riskLevelEl.className = 'stat-value risk-low';
            return;
        }
        
        // Calculate portfolio value
        const portfolioValue = stocksArray.reduce((sum, stock) => sum + stock.price, 0);
        
        // Calculate average return
        const averageReturn = stocksArray.reduce((sum, stock) => sum + stock.dailyChange, 0) / totalStocks;
        
        // Calculate risk level based on average beta
        const averageBeta = stocksArray.reduce((sum, stock) => sum + parseFloat(stock.beta), 0) / totalStocks;
        let riskLevel = 'Low';
        let riskClass = 'risk-low';
        
        if (averageBeta > 1.2) {
            riskLevel = 'High';
            riskClass = 'risk-high';
        } else if (averageBeta > 0.8) {
            riskLevel = 'Medium';
            riskClass = 'risk-medium';
        }
        
        // Update DOM
        totalStocksEl.textContent = totalStocks.toString();
        portfolioValueEl.textContent = `$${portfolioValue.toLocaleString()}`;
        averageReturnEl.textContent = `${averageReturn >= 0 ? '+' : ''}${averageReturn.toFixed(2)}%`;
        riskLevelEl.textContent = riskLevel;
        riskLevelEl.className = `stat-value ${riskClass}`;
    }

    showMessage(message, type) {
        const messageContainer = document.getElementById('messageContainer');
        messageContainer.textContent = message;
        messageContainer.className = `message-container message-${type}`;
        
        // Auto-hide after 3 seconds
        setTimeout(() => {
            this.hideMessage();
        }, 3000);
    }

    hideMessage() {
        const messageContainer = document.getElementById('messageContainer');
        messageContainer.className = 'message-container hidden';
    }

    showEmptyState() {
        const emptyState = document.getElementById('emptyState');
        emptyState.classList.remove('hidden');
    }

    hideEmptyState() {
        const emptyState = document.getElementById('emptyState');
        emptyState.classList.add('hidden');
    }
}

// Initialize dashboard when DOM is loaded
let dashboard;
document.addEventListener('DOMContentLoaded', () => {
    dashboard = new StockDashboard();
    console.log('Stock Dashboard initialized successfully');
});