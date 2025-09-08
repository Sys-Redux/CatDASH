// Create a function to style images uniformly
function styleImage(img, altText) {
    img.alt = altText;
    img.style.width = "200px";
    img.style.height = "200px";
    img.style.objectFit = "cover"; // Crops image to fit while maintaining aspect ratio
    img.style.borderRadius = "8px";
    img.style.boxShadow = "0 4px 8px rgba(0, 0, 0, 0.2)";
    img.style.marginTop = "10px";
}



// Generate an image of a dog
const dogContainer = document.getElementById('dog-container');
const dogBtn = document.getElementById('dogbtn');
dogBtn.addEventListener('click', async () => {
    try {
        const response = await fetch('https://dog.ceo/api/breeds/image/random');
        const data = await response.json();
        const img = document.createElement('img');
        img.src = data.message;
        img.alt = 'A Random Dog';

        // Set uniform size and styling
        styleImage(img, 'A Random Dog');

        dogContainer.innerHTML = '';
        dogContainer.appendChild(img);
    } catch (error) {
        console.error('Error fetching dog image:', error);
    }
});

// Generate an image of a cat
const catContainer = document.getElementById("cat-container");
const catBtn = document.getElementById("catbtn");
catBtn.addEventListener("click", async () => {
    try {
        const response = await fetch("https://api.thecatapi.com/v1/images/search");
        const data = await response.json();
        const img = document.createElement("img");
        img.src = data[0].url;
        img.alt = "A Random Cat";

        // Set uniform size and styling
        styleImage(img, "A Random Cat");

        catContainer.innerHTML = "";
        catContainer.appendChild(img);
    } catch (error) {
        console.error("Error fetching cat image:", error);
    }
});

// GitHub profile search
document.getElementById("profileForm").addEventListener("submit", function(event) {
    event.preventDefault();
    const username = document.getElementById("username").value.trim();
    fetchGitHubProfile(username);
});

async function fetchGitHubProfile(username) {
    const profileContainer = document.getElementById("profileContainer");
    profileContainer.innerHTML = "Loading...";

    try {
        const response = await fetch(`https://api.github.com/users/${username}`);
        if (!response.ok) throw new Error('User not found');

        const profileData = await response.json();
        profileContainer.innerHTML = `
            <img src="${profileData.avatar_url}" alt="${profileData.login}'s avatar" class="w-32 h-32 rounded-full mb-4">
            <div class="profile-info">
                <h2>${profileData.name || profileData.login}</h2>
                <p><strong>Public Repos:</strong> ${profileData.public_repos}</p>
                <a href="${profileData.html_url}" target="_blank" class="text-blue-600 hover:underline">View Profile on GitHub</a>
            </div>
        `;
    } catch (error) {
        console.error('Error fetching GitHub profile:', error);
        profileContainer.innerHTML = '<p>Error fetching profile. Please try again later.</p>';
    }
}

// Function to create typing animation
function typeMessage(element, message, speed = 50) {
    return new Promise((resolve) => {
        let i = 0;
        element.textContent = "";

        function typeChar() {
            if (i < message.length) {
                element.textContent += message.charAt(i);
                i++;
                setTimeout(typeChar, speed);
            } else {
                resolve();
            }
        }

        typeChar();
    });
}

// Function to show typing indicator
function showTypingIndicator(container) {
    const typingDiv = document.createElement("div");
    typingDiv.className = "message bot typing-indicator";
    typingDiv.innerHTML = `
        <span class="typing-dot"></span>
        <span class="typing-dot"></span>
        <span class="typing-dot"></span>
    `;
    container.appendChild(typingDiv);
    container.scrollTop = container.scrollHeight;
    return typingDiv;
}

// ChatBot functionality
async function sendMessage() {
    const userInput = document.getElementById('userInput');
    const messageContainer = document.getElementById("messages");
    const userMessage = userInput.value.trim();
    if (!userMessage) return;

    // Display user message and clear
    const userMsgDiv = document.createElement("div");
    userMsgDiv.className = "message user";
    userMsgDiv.textContent = userMessage;
    messageContainer.appendChild(userMsgDiv);
    userInput.value = "";

    // Show typing indicator
    const typingIndicator = showTypingIndicator(messageContainer);

    // Call Gemini
    try {
        const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${CONFIG.GEMINI_API_KEY}`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
        },
        body: JSON.stringify({
            contents: [{
                parts: [{text: userMessage}],
            }],
        }),
    });

        const data = await response.json();
        const botMessage = data.candidates?.[0]?.content?.parts?.[0]?.text.trim() || "No Response";

        // Remove typing indicator
        messageContainer.removeChild(typingIndicator);

        // Display bot message with typing animation
        const botMsgDiv = document.createElement("div");
        botMsgDiv.className = "message bot";
        messageContainer.appendChild(botMsgDiv);

        // Type out the message
        await typeMessage(botMsgDiv, botMessage, 30);

        // Scroll to bottom
        messageContainer.scrollTop = messageContainer.scrollHeight;
    } catch (error) {
        console.error("Error communicating with Gemini:", error);

        // Remove typing indicator
        if (typingIndicator && typingIndicator.parentNode) {
            messageContainer.removeChild(typingIndicator);
        }

        const errorMsgDiv = document.createElement("div");
        errorMsgDiv.className = "message bot";
        errorMsgDiv.textContent = "Error communicating with Gemini. Please try again later.";
        messageContainer.appendChild(errorMsgDiv);
    }
}
document.getElementById("userInput").addEventListener("keydown", function(event) {
    if (event.key === "Enter") {
        event.preventDefault();
        sendMessage();
    }
});

// Generate Random Joke
const jokeContainer = document.getElementById('jokeContainer');
const jokeBtn = document.getElementById('jokeBtn');
jokeBtn.addEventListener('click', async () => {
    try {
        const response = await fetch("https://official-joke-api.appspot.com/random_joke");
        const data = await response.json();
        jokeContainer.innerHTML = `<p class="text-center"><strong>${data.setup}</strong></p>`;
        setTimeout(() => {
            jokeContainer.innerHTML += `<p class="text-center mt-2">${data.punchline}</p>`;
        }, 2000); // Show punchline after 3 seconds
    } catch (error) {
        console.error('Error fetching joke:', error);
        jokeContainer.innerHTML = '<p class="text-center text-red-500">Error fetching joke. Please try again later.</p>';
    }
});

// Trending Movies (using TMDB API)
const movieContainer = document.getElementById('movie-container');
const movieBtn = document.getElementById('movieBtn');
movieBtn.addEventListener("click", async () => {
    try {
        const options = {
            method: 'GET',
            headers: {
                accept: 'application/json',
                Authorization: `Bearer ${CONFIG.TMDB_BEARER_TOKEN}`
        }
    };

    const response = await fetch("https://api.themoviedb.org/3/trending/movie/day?language=en-US", options);
    const data = await response.json();
    movieContainer.innerHTML = '';
    data.results.slice(0, 3).forEach (movie => {
        const movieDiv = document.createElement('div');
        movieDiv.className = 'movie-item mb-4 text-center';
        movieDiv.innerHTML = `
            <img src="https://image.tmdb.org/t/p/w200${movie.poster_path}" alt="${movie.title}" class="mx-auto rounded mb-2">
            <p class="text-sm text-gray-600">Rating: ${movie.vote_average} ⭐</p>
        `;
        movieContainer.appendChild(movieDiv);
    });
    } catch (error) {
        console.error('Error fetching movies:', error);
        movieContainer.innerHTML = '<p class="text-center text-red-500">Error fetching movies. Please try again later.</p>';
    }
});

// Fetch and display weather
const weatherContainer = document.getElementById('weatherContainer');
const weatherBtn = document.getElementById('weatherBtn');
weatherBtn.addEventListener('click', async () => {
    try {
        const response = await fetch("https://api.open-meteo.com/v1/forecast?latitude=34.0522&longitude=-118.2437&current=temperature_2m,is_day,precipitation&temperature_unit=fahrenheit");
        const data = await response.json();
        weatherContainer.innerHTML = `
            <p class="text-center"><strong>🌡️Temp.: ${data.current.temperature_2m}°F</strong></p>
            <p class="text-center"><strong>🌧️Precipitation: ${data.current.precipitation} inches</strong></p>
        `;
    } catch (error) {
        console.error('Error fetching weather:', error);
        weatherContainer.innerHTML = '<p class="text-center text-red-500">Error fetching weather. Please try again later.</p>';
    }
});

// Crypto converter - Refactored for better organization and maintainability
class CryptoConverter {
    constructor() {
        this.container = document.getElementById('currencyContainer');
        this.button = document.getElementById('currencyBtn');
        this.inputGroup = document.getElementById('currencyInputGroup');
        this.amountInput = document.getElementById('amount');
        this.fromCurrencyInput = document.getElementById('fromCurrency');
        this.toCurrencyInput = document.getElementById('toCurrency');

        this.state = {
            formVisible: false,
            resultsVisible: false
        };

        this.init();
    }

    init() {
        this.button.addEventListener('click', this.handleButtonClick.bind(this));
    }

    async handleButtonClick() {
        try {
            if (this.state.resultsVisible) {
                this.showInputForm();
            } else if (!this.state.formVisible) {
                this.showInitialForm();
            } else {
                await this.processConversion();
            }
        } catch (error) {
            this.handleError(error);
        }
    }

    showInitialForm() {
        this.hideElement('.catConv');
        this.showElement(this.inputGroup);
        this.updateState({ formVisible: true });
        this.updateButtonText('Convert Crypto');
    }

    showInputForm() {
        this.removeElementById('resultDiv');
        this.showElement(this.inputGroup);
        this.updateState({ resultsVisible: false, formVisible: true });
        this.updateButtonText('Convert Crypto');
    }

    async processConversion() {
        const { amount, fromCurrency, toCurrency } = this.getInputValues();

        if (!this.validateInputs(amount, fromCurrency, toCurrency)) {
            return;
        }

        this.showLoading();

        try {
            const data = await this.fetchConversionData(fromCurrency, toCurrency);
            const mappedToCurrency = this.mapCurrencyForAPI(toCurrency);

            if (this.isValidResponse(data, fromCurrency, mappedToCurrency)) {
                this.displayResults(data, fromCurrency, mappedToCurrency, amount, toCurrency);
            } else {
                this.showError('Conversion not available. Please try different currencies.');
            }
        } catch (error) {
            this.showError('Error fetching crypto rates. Please try again later.');
        }
    }

    getInputValues() {
        return {
            amount: this.amountInput.value.trim(),
            fromCurrency: this.fromCurrencyInput.value.trim(),
            toCurrency: this.toCurrencyInput.value.trim()
        };
    }

    validateInputs(amount, fromCurrency, toCurrency) {
        if (!amount || !fromCurrency || !toCurrency) {
            this.showTemporaryMessage('Please fill in all fields!', 'error', 3000);
            return false;
        }
        return true;
    }

    async fetchConversionData(fromCurrency, toCurrency) {
        const mappedToCurrency = this.mapCurrencyForAPI(toCurrency);
        const url = `https://api.coingecko.com/api/v3/simple/price?ids=${fromCurrency}&vs_currencies=${mappedToCurrency}&include_24hr_change=true`;
        const response = await fetch(url);
        return await response.json();
    }

    isValidResponse(data, fromCurrency, mappedToCurrency) {
        return data[fromCurrency] && data[fromCurrency][mappedToCurrency];
    }

    displayResults(data, fromCurrency, mappedToCurrency, amount, toCurrency) {
        const rate = data[fromCurrency][mappedToCurrency];
        const convertedAmount = (parseFloat(amount) * rate).toFixed(8);
        const change24h = data[fromCurrency][`${mappedToCurrency}_24h_change`] || 0;

        const fromSymbol = this.getCurrencySymbol(fromCurrency);
        const toSymbol = this.getCurrencySymbol(toCurrency);

        const resultHTML = this.createResultHTML(amount, fromSymbol, convertedAmount, toSymbol, rate, change24h);

        this.removeElementById('loadingDiv');
        this.createAndAppendElement('div', resultHTML, 'resultDiv');

        this.updateState({ resultsVisible: true, formVisible: false });
        this.updateButtonText('Convert Again');
    }

    createResultHTML(amount, fromSymbol, convertedAmount, toSymbol, rate, change24h) {
        const changeColor = change24h >= 0 ? 'text-green-500' : 'text-red-500';
        const changeSign = change24h >= 0 ? '+' : '';

        return `
            <div class="text-center">
                <p class="font-semibold text-sm">${amount} ${fromSymbol}</p>
                <p class="text-lg text-green-600 font-bold">= ${this.formatAmount(convertedAmount)} ${toSymbol}</p>
                <p class="text-xs text-gray-600">Rate: 1 ${fromSymbol} = ${this.formatAmount(rate)} ${toSymbol}</p>
                <p class="text-xs ${changeColor}">
                    24h: ${changeSign}${change24h.toFixed(2)}%
                </p>
            </div>
        `;
    }

    showLoading() {
        this.hideElement(this.inputGroup);
        this.createAndAppendElement('div', '<p class="text-center">Converting...</p>', 'loadingDiv');
    }

    showError(message) {
        this.removeElementById('loadingDiv');
        this.createAndAppendElement('div', `<p class="text-center text-red-500 text-sm">${message}</p>`, 'errorDiv');
        this.scheduleReset(3000);
    }

    showTemporaryMessage(message, type = 'error', duration = 3000) {
        const className = type === 'error' ? 'text-red-500' : 'text-green-500';
        const messageHTML = `<p class="text-center ${className} text-sm">${message}</p>`;

        this.createAndAppendElement('div', messageHTML, 'tempMessage');

        setTimeout(() => {
            this.removeElementById('tempMessage');
        }, duration);
    }

    scheduleReset(delay) {
        setTimeout(() => {
            this.resetToInitialState();
        }, delay);
    }

    resetToInitialState() {
        this.updateState({ formVisible: false, resultsVisible: false });
        this.updateButtonText('Convert Crypto');
        this.hideElement(this.inputGroup);
        this.removeElementById('errorDiv');
        this.removeElementById('resultDiv');
        this.showElement('.catConv');
    }

    handleError(error) {
        console.error('Error with crypto conversion:', error);

        this.removeElementById('loadingDiv');
        this.removeElementById('resultDiv');

        this.showError('Error fetching crypto rates. Please try again later.');
        this.scheduleReset(3000);
    }

    // Utility methods
    updateState(newState) {
        this.state = { ...this.state, ...newState };
    }

    updateButtonText(text) {
        this.button.textContent = text;
    }

    hideElement(selector) {
        const element = typeof selector === 'string' ? document.querySelector(selector) : selector;
        if (element) element.style.display = 'none';
    }

    showElement(selector) {
        const element = typeof selector === 'string' ? document.querySelector(selector) : selector;
        if (element) element.style.display = 'block';
    }

    removeElementById(id) {
        const element = document.getElementById(id);
        if (element && element.parentNode) {
            element.parentNode.removeChild(element);
        }
    }

    createAndAppendElement(tag, innerHTML, id = null) {
        const element = document.createElement(tag);
        element.innerHTML = innerHTML;
        if (id) element.id = id;
        this.container.appendChild(element);
        return element;
    }

    // Currency mapping methods
    mapCurrencyForAPI(currency) {
        const currencyMap = {
            // Cryptocurrencies - map to abbreviations for vs_currencies parameter
            'bitcoin': 'btc',
            'ethereum': 'eth',
            'litecoin': 'ltc',
            'ripple': 'xrp',
            'cardano': 'ada',
            'solana': 'sol',
            'dogecoin': 'doge',
            'polygon': 'matic',
            'chainlink': 'link',
            'polkadot': 'dot',
            // Fiat currencies - already in correct format
            'usd': 'usd',
            'eur': 'eur',
            'gbp': 'gbp',
            'jpy': 'jpy',
            'cad': 'cad',
            'aud': 'aud',
            'chf': 'chf'
        };
        return currencyMap[currency] || currency.toLowerCase();
    }

    getCurrencySymbol(currency) {
        const symbols = {
            'bitcoin': 'BTC',
            'ethereum': 'ETH',
            'litecoin': 'LTC',
            'ripple': 'XRP',
            'cardano': 'ADA',
            'solana': 'SOL',
            'dogecoin': 'DOGE',
            'polygon': 'MATIC',
            'chainlink': 'LINK',
            'polkadot': 'DOT',
            'usd': 'USD',
            'eur': 'EUR',
            'gbp': 'GBP',
            'jpy': 'JPY',
            'cad': 'CAD',
            'aud': 'AUD',
            'chf': 'CHF'
        };
        return symbols[currency] || currency.toUpperCase();
    }

    formatAmount(amount) {
        const num = parseFloat(amount);
        if (num >= 1) {
            return num.toFixed(2);
        } else if (num >= 0.01) {
            return num.toFixed(4);
        } else {
            return num.toFixed(8);
        }
    }
}

// Initialize the crypto converter
const cryptoConverter = new CryptoConverter();