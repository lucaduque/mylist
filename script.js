const display = document.getElementById('display');
const textarea = document.getElementById('txt-notas');

// --- LÓGICA DAS NOTAS (AUTO-SAVE) ---
// Recupera o que foi salvo ao abrir a página
window.onload = () => {
    textarea.value = localStorage.getItem('minhaListaCompras') || "";
};

// Salva sempre que o usuário digita algo
textarea.addEventListener('input', () => {
    localStorage.setItem('minhaListaCompras', textarea.value);
});

// --- LÓGICA DA CALCULADORA ---
function add(valor) {
    if (display.value === "0" && valor !== ".") {
        display.value = valor;
    } else {
        display.value += valor;
    }
}

function limpar() {
    display.value = "0";
}

function apagar() {
    display.value = display.value.length > 1 ? display.value.slice(0, -1) : "0";
}

function calcular() {
    try {
        // eval avalia a string como operação matemática
        display.value = eval(display.value);
    } catch (e) {
        display.value = "Erro";
        setTimeout(limpar, 1000);
    }
}
