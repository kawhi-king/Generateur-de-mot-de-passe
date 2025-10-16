// script.js

// Fonctions utilitaires pour générer des caractères aléatoires
function getRandomLowercase() {
    const lowercase = "abcdefghijklmnopqrstuvwxyz";
    return lowercase[Math.floor(Math.random() * lowercase.length)];
}

function getRandomUppercase() {
    const uppercase = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
    return uppercase[Math.floor(Math.random() * uppercase.length)];
}

function getRandomNumber() {
    const numbers = "0123456789";
    return numbers[Math.floor(Math.random() * numbers.length)];
}

function getRandomSymbol() {
    const symbols = "!@#$&";
    return symbols[Math.floor(Math.random() * symbols.length)];
}

// Fonction principale de génération de mot de passe
function generatePassword(length, includeUpper, includeLower, includeNumbers, includeSymbols) {
    // Regrouper les fonctions disponibles en fonction des options cochées
    const generators = [];
    if (includeLower) generators.push(getRandomLowercase);
    if (includeUpper) generators.push(getRandomUppercase);
    if (includeNumbers) generators.push(getRandomNumber);
    if (includeSymbols) generators.push(getRandomSymbol);

    // Si aucune option n'est cochée, on retourne une chaîne vide
    if (generators.length === 0) {
        return "";
    }

    let password = "";

    // Boucle pour générer le mot de passe caractère par caractère
    for (let i = 0; i < length; i++) {
        // Sélectionner aléatoirement l'une des fonctions disponibles
        const randomFunc = generators[Math.floor(Math.random() * generators.length)];
        password += randomFunc();
    }

    return password;
}

// Fonction pour copier le mot de passe dans le presse-papiers
function copyToClipboard(text) {
    // Créer temporairement un textarea pour copier le contenu
    const textarea = document.createElement("textarea");
    textarea.value = text;
    document.body.appendChild(textarea);
    textarea.select();
    textarea.setSelectionRange(0, 99999); // Pour appareils mobiles

    try {
        document.execCommand("copy");
    } catch (err) {
        console.error("Impossible de copier le texte :", err);
    }

    document.body.removeChild(textarea);
}

// Attendre que le DOM soit chargé (script.js est chargé avec defer, mais c'est une bonne pratique)
window.addEventListener("DOMContentLoaded", () => {
    // Récupération des éléments DOM
    const lengthInput = document.getElementById("length");
    const includeUppercaseCheckbox = document.getElementById("includeUppercase");
    const includeLowercaseCheckbox = document.getElementById("includeLowercase");
    const includeNumbersCheckbox = document.getElementById("includeNumbers");
    const includeSymbolsCheckbox = document.getElementById("includeSymbols");
    const generateBtn = document.getElementById("generate");
    const passwordDisplay = document.getElementById("password");
    const copyBtn = document.getElementById("copy");

    // Événement click sur le bouton "Générer"
    generateBtn.addEventListener("click", () => {
        const length = parseInt(lengthInput.value, 10);
        const includeUpper = includeUppercaseCheckbox.checked;
        const includeLower = includeLowercaseCheckbox.checked;
        const includeNumbers = includeNumbersCheckbox.checked;
        const includeSymbols = includeSymbolsCheckbox.checked;

        // Générer le mot de passe
        const password = generatePassword(length, includeUpper, includeLower, includeNumbers, includeSymbols);

        // Afficher le mot de passe
        passwordDisplay.textContent = password;
    });

    // Événement click sur le bouton "Copier"
    copyBtn.addEventListener("click", () => {
        const password = passwordDisplay.textContent;
        if (!password) {
            alert("Aucun mot de passe à copier !");
            return;
        }

        copyToClipboard(password);
        alert("Mot de passe copié dans le presse-papiers !");
    });
});
