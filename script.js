document.addEventListener('DOMContentLoaded', () => {
    const pantalla = document.querySelector('.pantalla');
    const botones = document.querySelector('.botones');

    botones.addEventListener('click', (e) => {
        if (e.target.tagName === 'BUTTON') {
            const botonPresionado = e.target.textContent;

            if (botonPresionado === 'AC') {
                pantalla.value = '';
            } else if (botonPresionado === '=') {
                try {
                    pantalla.value = eval(pantalla.value);
                } catch (error) {
                    pantalla.value = 'Error';
                }
            } else {
                pantalla.value += botonPresionado;
            }
        }
    });
});
