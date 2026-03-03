let mouseMoves = 0;
let typingStart = 0;
let pageStart = Date.now();

// Track mouse movements
document.addEventListener('mousemove', () => {
    mouseMoves++;
});

// Track typing start time
document.getElementById('typingInput').addEventListener('focus', () => {
    typingStart = Date.now();
});

// Handle form submission
document.getElementById('botForm').addEventListener('submit', async (e) => {
    e.preventDefault();

    const username = document.getElementById('username').value;
    const typingEnd = Date.now();
    const typingTime = typingEnd - typingStart;
    const pageTime = Date.now() - pageStart;

    const response = await fetch('/check_bot', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
            username: username,
            mouseMoves: mouseMoves,
            typingTime: typingTime,
            pageTime: pageTime
        })
    });

    const result = await response.json();
    const statusDiv = document.getElementById('status');

    // Add color classes based on detection
    if (result.score >= 6) {
        statusDiv.innerText = `${result.message} (Score: ${result.score})`;
        statusDiv.className = 'human';
    } else {
        statusDiv.innerText = `${result.message} (Score: ${result.score})`;
        statusDiv.className = 'bot';
    }

    // Reset counters
    mouseMoves = 0;
    typingStart = 0;
    pageStart = Date.now();
});
