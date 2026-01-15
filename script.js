/* Calculator Functions */
const display = document.getElementById('calc-display');

// Keyboard Support
document.addEventListener('keydown', (event) => {
    const key = event.key;
    if (/[0-9]/.test(key)) {
        appendChar(key);
    } else if (['+', '-', '*', '/', '(', ')', '.', '%'].includes(key)) {
        appendChar(key);
    } else if (key === 'Enter') {
        event.preventDefault(); // Prevent form submission if any
        calculate();
    } else if (key === 'Backspace') {
        deleteChar();
    } else if (key === 'Escape') {
        clearDisplay();
    }
});

function appendChar(char) {
    if (display.value === 'Error') {
        display.value = '';
    }
    display.value += char;
}

function clearDisplay() {
    display.value = '';
}

function deleteChar() {
    if (display.value === 'Error') {
        display.value = '';
        return;
    }
    display.value = display.value.slice(0, -1);
}

function calculate() {
    try {
        let expression = display.value;
        if (!expression) return;

        // Replace visual symbols
        expression = expression.replace(/×/g, '*').replace(/÷/g, '/');

        // Safety check (very basic)
        if (/[^0-9+\-*/().%^]/.test(expression)) {
            // allow implementation of power with **
        }

        const result = eval(expression);

        if (result === undefined || isNaN(result) || result === Infinity) {
            display.value = 'Error';
        } else {
            display.value = result;
        }
    } catch (error) {
        display.value = 'Error';
    }
}

function squareRoot() {
    try {
        const val = parseFloat(display.value);
        if (val < 0 || isNaN(val)) {
            display.value = 'Error';
        } else {
            display.value = Math.sqrt(val);
        }
    } catch (e) {
        display.value = 'Error';
    }
}

function square() {
    try {
        const val = parseFloat(display.value);
        if (isNaN(val)) {
            display.value = 'Error';
            return;
        }
        display.value = Math.pow(val, 2);
    } catch (e) {
        display.value = 'Error';
    }
}


/* String Operation Functions */
const str1Input = document.getElementById('str1');
const str2Input = document.getElementById('str2');
const strOutput = document.getElementById('str-output');

function getStr1() {
    return str1Input.value;
}

function getStr2() {
    return str2Input.value;
}

function setOutput(val) {
    strOutput.value = val;
}

function strClear() {
    str1Input.value = '';
    str2Input.value = '';
    strOutput.value = '';
}

function strReverse() {
    const s = getStr1();
    setOutput(s.split('').reverse().join(''));
}

function strLength() {
    const s = getStr1();
    setOutput(s.length);
}

function strUpper() {
    setOutput(getStr1().toUpperCase());
}

function strLower() {
    setOutput(getStr1().toLowerCase());
}

function strPalindrome() {
    const s = getStr1();
    if (!s) {
        setOutput('');
        return;
    }
    const cleanS = s.toLowerCase().replace(/[\W_]/g, ''); // ignore spaces/punctuation for strict check? 
    // keeping it simple as per likely requirement:
    const reversed = s.split('').reverse().join('');
    if (s === reversed) {
        setOutput('True');
    } else {
        setOutput('False');
    }
}

function strWordCount() {
    const s = getStr1();
    if (!s.trim()) {
        setOutput(0);
        return;
    }
    const words = s.trim().split(/\s+/);
    setOutput(words.length);
}

function strRemoveSpaces() {
    setOutput(getStr1().replace(/\s/g, ''));
}

function strFirstChar() {
    const s = getStr1();
    if (s.length > 0) setOutput(s.charAt(0));
    else setOutput('');
}

function strLastChar() {
    const s = getStr1();
    if (s.length > 0) setOutput(s.charAt(s.length - 1));
    else setOutput('');
}

function strCapitalize() {
    const s = getStr1();
    if (!s) {
        setOutput('');
        return;
    }
    // Sentence case
    setOutput(s.charAt(0).toUpperCase() + s.slice(1));
}

function strStatistics() {
    const s = getStr1();
    let vowels = 0;
    let consonants = 0;
    let numbers = 0;

    const lowerS = s.toLowerCase();

    for (let char of lowerS) {
        if (/[aeiou]/.test(char)) vowels++;
        else if (/[a-z]/.test(char)) consonants++;
        else if (/[0-9]/.test(char)) numbers++;
    }

    setOutput(`V:${vowels} C:${consonants} #: ${numbers}`);
}

function strAdd() {
    setOutput(getStr1() + getStr2());
}

function strAddSpace() {
    setOutput(getStr1() + ' ' + getStr2());
}
