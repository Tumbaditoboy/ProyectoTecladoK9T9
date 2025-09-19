document.addEventListener("DOMContentLoaded", () => {
    const screen = document.getElementById("screen");
    const deleteBtn = document.getElementById("deleteBtn");
    let text = "";

    // Mapeo de teclas y letras
    const keyMap = {
        "2": "ABC",
        "3": "DEF",
        "4": "GHI",
        "5": "JKL",
        "6": "MNO",
        "7": "PQRS",
        "8": "TUV",
        "9": "WXYZ"
    };

    let lastKey = null;
    let pressCount = 0;
    let timeout;

    function updateScreen() {
        screen.textContent = text;
    }

    // Botón para eliminar
    deleteBtn.addEventListener("click", () => {
        text = text.slice(0, -1);
        updateScreen();
    });

    // Teclado
    document.querySelectorAll(".keypad button").forEach(button => {
        button.addEventListener("click", () => {
            const key = button.dataset.key;

            if (key === "0") {
                // Espacio en blanco
                text += " ";
                updateScreen();
                lastKey = null;
                pressCount = 0;
                return;
            }

            if (keyMap[key]) {
                if (lastKey === key) {
                    // Si la tecla pulsada es igual a la anterior, rotar letra
                    pressCount++;
                    text = text.slice(0, -1); // quitar última letra guardada para reemplazarla
                } else {
                    // Tecla nueva
                    lastKey = key; //aquí se guarda la nueva última tecla
                    pressCount = 1;
                }

                const letters = keyMap[key];
                const index = (pressCount - 1) % letters.length;
                text += letters[index]; //concatenar
                updateScreen();

                clearTimeout(timeout); //
                timeout = setTimeout(() => {
                    // Confirmar  la letra pulsada después de 1 segundo
                    lastKey = null;  //confirmación y reseteo
                    pressCount = 0;
                }, 1000);
            } else {
                // teclas sin letrass 1, *, #
                text += key;
                updateScreen();
                lastKey = null;
                pressCount = 0;
            }
        });
    });
});
