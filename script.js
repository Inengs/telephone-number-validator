const checkBtn = document.getElementById('check-btn');
const clearBtn = document.getElementById('clear-btn');
const userInput = document.getElementById('user-input');
const resultsDiv = document.getElementById('results-div');

const regex = /^1?\s?(?:\d{10}|\d{3}[-\s]?\d{3}[-\s]?\d{4}|\(\d{3}\)\s?\d{3}[-\s]?\d{4})$/;

const checkInput = (input) => {
    let resultString = ''
    if (regex.test(input.value)) {
        resultString = `Valid US number: ${input.value} `
    } else if (input.value === '') {
        alert('Please provide a phone number');
    } else {
        resultString = `Invalid US number: ${input.value}`
    }

    return resultString
}
checkBtn.addEventListener('click',
    (e) => {
        e.preventDefault();
        resultsDiv.innerHTML += checkInput(userInput)
        return
    })

clearBtn.addEventListener('click', (e) => {
    e.preventDefault();
    resultsDiv.innerHTML = '';
})
