function analyzeSentence() {
    const sentence = document.getElementById('sentence').value;

    // Check if sentence ends with a point
    if (!sentence.endsWith('.')) {
        alert("Please enter a sentence ending with a point (.)");
        return;
    }

    // Initialize counters
    let lengthCounter = 0;
    let wordCounter = 0;
    let vowelCounter = 0;
    let inWord = false;

    // Process each character
    for (let i = 0; i < sentence.length; i++) {
        const c = sentence[i];
        lengthCounter++; // count all characters including spaces and the point

        // Count vowels
        const lowerC = c.toLowerCase();
        if ('aeiou'.includes(lowerC)) vowelCounter++;

        // Count words
        if (c !== ' ' && !inWord) {
            wordCounter++;
            inWord = true;
        } else if (c === ' ') {
            inWord = false;
        }
    }

    // Display results
    document.getElementById('length').innerText = `Length of sentence: ${lengthCounter}`;
    document.getElementById('words').innerText = `Number of words: ${wordCounter}`;
    document.getElementById('vowels').innerText = `Number of vowels: ${vowelCounter}`;
}
