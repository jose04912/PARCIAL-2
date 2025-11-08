/**
 * Calculadora Científica - Programación Web III
 * Archivo: script.js
 * Descripción: Contiene las funciones JavaScript para los 5 problemas de la calculadora
 */

/**
 * Problema 1: Suma de tres valores constantes
 * Genera tres números aleatorios distintos y calcula su suma
 */
function calcularSumaTres() {
    // Generamos tres valores constantes aleatorios distintos entre 1 y 50
    let valor1, valor2, valor3;
    
    // Generamos el primer valor
    valor1 = Math.floor(Math.random() * 50) + 1;
    
    // Generamos el segundo valor asegurándonos que sea diferente al primero
    do {
        valor2 = Math.floor(Math.random() * 50) + 1;
    } while (valor2 === valor1);
    
    // Generamos el tercer valor asegurándonos que sea diferente a los anteriores
    do {
        valor3 = Math.floor(Math.random() * 50) + 1;
    } while (valor3 === valor1 || valor3 === valor2);
    
    // Calculamos la suma
    const suma = valor1 + valor2 + valor3;
    
    // Obtenemos el elemento donde mostraremos el resultado
    const resultado = document.getElementById('resultado1');
    
    // Mostramos el resultado con formato
    resultado.innerHTML = `<p>La suma de los valores constantes (${valor1} + ${valor2} + ${valor3}) es: <strong>${suma}</strong></p>`;
    resultado.classList.add('success');
}

/**
 * Problema 2: Cuadrado de un número
 * Lee un número ingresado por el usuario y calcula su cuadrado
 */
function calcularCuadrado() {
    // Obtenemos el valor ingresado por el usuario
    const numero = document.getElementById('numero').value;
    const resultado = document.getElementById('resultado2');
    
    // Validamos que se haya ingresado un número
    if (numero === '' || isNaN(numero)) {
        resultado.innerHTML = '<p style="color: #dc3545;">Por favor, ingrese un número válido.</p>';
        resultado.classList.remove('success');
        return;
    }
    
    // Convertimos a número entero y calculamos el cuadrado
    const num = parseInt(numero);
    const cuadrado = num * num;
    
    // Mostramos el resultado
    resultado.innerHTML = `<p>El cuadrado de <strong>${num}</strong> es: <strong>${cuadrado}</strong></p>`;
    resultado.classList.add('success');
}

/**
 * Problema 3: Promedio de calificaciones
 * Calcula el promedio de tres calificaciones de un estudiante
 */
function calcularPromedio() {
    // Obtenemos todos los valores ingresados
    const nombre = document.getElementById('nombreEstudiante').value;
    const calif1 = parseFloat(document.getElementById('calif1').value);
    const calif2 = parseFloat(document.getElementById('calif2').value);
    const calif3 = parseFloat(document.getElementById('calif3').value);
    const resultado = document.getElementById('resultado3');
    
    // Validamos que todos los campos estén completos
    if (nombre === '' || isNaN(calif1) || isNaN(calif2) || isNaN(calif3)) {
        resultado.innerHTML = '<p style="color: #dc3545;">Por favor, complete todos los campos correctamente.</p>';
        resultado.classList.remove('success');
        return;
    }
    
    // Calculamos el promedio
    const promedio = (calif1 + calif2 + calif3) / 3;
    
    // Mostramos el resultado con dos decimales
    resultado.innerHTML = `<p>El promedio de <strong>${nombre}</strong> es: <strong>${promedio.toFixed(2)}</strong> puntos</p>`;
    resultado.classList.add('success');
}

/**
 * Problema 4: Conversión de metros a centímetros y kilómetros
 * Convierte un valor en metros a otras unidades de medida
 */
function convertirMetros() {
    // Obtenemos el valor en metros
    const metros = parseFloat(document.getElementById('metros').value);
    const resultado = document.getElementById('resultado4');
    
    // Validamos el input
    if (isNaN(metros) || metros < 0) {
        resultado.innerHTML = '<p style="color: #dc3545;">Por favor, ingrese un valor válido en metros.</p>';
        resultado.classList.remove('success');
        return;
    }
    
    // Realizamos las conversiones
    const centimetros = metros * 100;  // 1 metro = 100 centímetros
    const kilometros = metros / 1000;   // 1000 metros = 1 kilómetro
    
    // Mostramos el resultado
    resultado.innerHTML = `<p><strong>${metros}</strong> metros equivalen a <strong>${centimetros.toLocaleString()}</strong> centímetros y <strong>${kilometros}</strong> kilómetros.</p>`;
    resultado.classList.add('success');
}

/**
 * Problema 5: Comparación de dos valores
 * Determina cuál número es mayor, menor y calcula su diferencia
 */
function compararValores() {
    // Obtenemos los dos valores a comparar
    const valor1 = parseFloat(document.getElementById('valor1').value);
    const valor2 = parseFloat(document.getElementById('valor2').value);
    const resultado = document.getElementById('resultado5');
    
    // Validamos los inputs
    if (isNaN(valor1) || isNaN(valor2)) {
        resultado.innerHTML = '<p style="color: #dc3545;">Por favor, ingrese dos números válidos.</p>';
        resultado.classList.remove('success');
        return;
    }
    
    // Validamos que no sean iguales
    if (valor1 === valor2) {
        resultado.innerHTML = '<p style="color: #dc3545;">Los números no pueden ser iguales. Por favor, ingrese valores diferentes.</p>';
        resultado.classList.remove('success');
        return;
    }
    
    // Determinamos cuál es mayor y cuál es menor
    let mayor, menor;
    if (valor1 > valor2) {
        mayor = valor1;
        menor = valor2;
    } else {
        mayor = valor2;
        menor = valor1;
    }
    
    // Calculamos la diferencia
    const diferencia = mayor - menor;
    
    // Mostramos el resultado
    resultado.innerHTML = `<p>El número mayor es <strong>${mayor}</strong>, el menor es <strong>${menor}</strong>, y su diferencia es <strong>${diferencia}</strong>.</p>`;
    resultado.classList.add('success');
}