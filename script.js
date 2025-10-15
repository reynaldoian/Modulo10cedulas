// La lógica de validación del Módulo 10
function validarCedula(cedulaRaw) {
    const cedulaLimpia = cedulaRaw.replace(/[-]/g, '');

    if (cedulaLimpia.length !== 11) {
        return "CÉDULA ES INCORRECTA (Longitud)";
    }

    const cedula10Digitos = cedulaLimpia.substring(0, 10);
    const digitoVerificadorReal = parseInt(cedulaLimpia.charAt(10));
    let sumaTotal = 0;

    // Iteramos de derecha a izquierda (desde el índice 9 hasta el 0)
    for (let i = 9; i >= 0; i--) { 
        const digito = parseInt(cedula10Digitos.charAt(i));
        let producto;
        
        // Si el índice es impar (posiciones 1, 3, 5, etc. desde la derecha), multiplicamos por 2
        if (i % 2 === 1) {
            producto = digito * 2;
        } else {
            producto = digito * 1;
        }

        // Sumamos los dígitos individuales si el producto es >= 10
        let resultadoIndividual = (producto >= 10) ? (producto - 9) : producto;
        sumaTotal += resultadoIndividual;
    }

    // Cálculo final: 10 - (Suma Total % 10), con la excepción 10 -> 0
    const residuo = sumaTotal % 10;
    let digitoCalculado = 10 - residuo;
    
    if (digitoCalculado === 10) {
        digitoCalculado = 0;
    }
    
    // Comparación final
    if (digitoCalculado === digitoVerificadorReal) {
        return "CÉDULA ES CORRECTA";
    } else {
        return "CÉDULA ES INCORRECTA";
    }
}

// ---  INTERACCIÓN CON EL HTML ---
function validar() {
    //  valor del campo de entrada
    const inputElement = document.getElementById('cedulaInput');
    const cedulaValor = inputElement.value;
    
    //  Llamar a  función de validación
    const resultadoValidacion = validarCedula(cedulaValor);
    
    //  Mostrar el resultado en el elemento
    const resultadoElement = document.getElementById('resultado');
    resultadoElement.textContent = resultadoValidacion;
    
    // Aplicar estilos según el resultado
    resultadoElement.classList.remove("correcto", "incorrecto", "esperando");
    
    if (resultadoValidacion === "CÉDULA ES CORRECTA") {
        resultadoElement.classList.add("correcto");
    } else {
        resultadoElement.classList.add("incorrecto");
    }
}

// Permitir validar presionando Enter
document.getElementById('cedulaInput').addEventListener('keypress', function(event) {
    if (event.key === 'Enter') {
        validar();
    }
});