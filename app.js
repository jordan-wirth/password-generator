const characters = ["A","B","C","D","E","F","G","H","I","J","K","L","M","N","O","P","Q","R","S","T","U","V","W","X","Y","Z","a","b","c","d","e","f","g","h","i","j","k","l","m","n","o","p","q","r","s","t","u","v","w","x","y","z", "0", "1", "2", "3", "4", "5", "6", "7", "8", "9","~","`","!","@","#","$","%","^","&","*","(",")","_","-","+","=","{","[","}","]",",","|",":",";","<",">",".","?",
    "/"]

passwordOneEl = document.querySelector("#pass-one")
passwordTwoEl = document.querySelector("#pass-two")

function generatePassword(){
    // Generate a 15 character password
    let password = ""
    for (let i = 0; i <= 15; i++){
        password += characters[Math.floor(Math.random() * characters.length)]
    }
    return password
}

function generate() {
    passwordOneEl.textContent = generatePassword()
    passwordTwoEl.textContent = generatePassword()
}


// Allow copy on click using Clipboard API
passwordOneEl.addEventListener('click', async () => {
    const text = passwordOneEl.textContent;

    try {
        await navigator.clipboard.writeText(text);
    } catch (err) {
        console.error('Failed to copy:', err);
    }
});

passwordTwoEl.addEventListener('click', async () => {
    const text = passwordTwoEl.textContent;

    try {
        await navigator.clipboard.writeText(text);
    } catch (err) {
        console.error('Failed to copy:', err);
    }
});

// Initially generate passwords on page load
generate()