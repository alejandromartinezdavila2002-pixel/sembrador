// =========================================
// FUNCIÓN AUXILIAR PARA ESPERAR (Promesa)
// =========================================
// Esta función nos permite usar "await wait(1000)" para pausar la ejecución
// del código por X milisegundos. Es clave para orquestar las animaciones.
const wait = (ms) => new Promise(resolve => setTimeout(resolve, ms));


// =========================================
// LÓGICA DE PRESENTACIÓN (Capa 1)
// =========================================
let currentPresSlide = 0;
const totalPresSlides = 7;

function changePresSlide(dir) {
    // Quitar clase 'active' de la actual
    document.getElementById(`p-slide-${currentPresSlide}`).classList.remove('active');
    
    // Calcular nueva posición
    currentPresSlide += dir;
    // Límites (no pasar del principio ni del final)
    if(currentPresSlide < 0) currentPresSlide = 0;
    if(currentPresSlide >= totalPresSlides) currentPresSlide = totalPresSlides - 1;

    // Añadir clase 'active' a la nueva
    document.getElementById(`p-slide-${currentPresSlide}`).classList.add('active');
}

// Transiciones entre capas
function startInteractiveMode() {
    document.getElementById('presentation-layer').classList.add('hidden');
}

function stopInteractiveMode() {
    document.getElementById('presentation-layer').classList.remove('hidden');
}


// =========================================
// LÓGICA DEL JUEGO (Capa 2)
// =========================================
let currentGameSlide = 0;
const totalGameSlides = 5; // 4 escenas + final

function changeGameSlide(dir) {
    document.getElementById(`g-slide-${currentGameSlide}`).classList.remove('active');
    currentGameSlide += dir;
    if(currentGameSlide < 0) currentGameSlide = 0;
    if(currentGameSlide >= totalGameSlides) currentGameSlide = totalGameSlides - 1;
    document.getElementById(`g-slide-${currentGameSlide}`).classList.add('active');
    
    // Actualizar barra de progreso
    const progress = (currentGameSlide / (totalGameSlides - 1)) * 100;
    document.getElementById('game-progress').style.width = `${progress}%`;
}


// =========================================
// ORQUESTACIÓN DE ANIMACIONES CINEMÁTICAS
// =========================================

// --- ESCENA 1: EL CAMINO DURO ---
async function playScene1(btn) {
    btn.disabled = true; // Desactivar botón para evitar doble clic
    const seed = document.getElementById('seed-1');
    const bird = document.getElementById('bird-1');
    const wings = bird.querySelectorAll('.bird-wing');
    const lesson = document.getElementById('lesson-1');

    // 1. La semilla cae y rebota
    seed.classList.add('seed-dropped-path');
    await wait(800); // Esperar a que termine el rebote

    // 2. El pájaro ataca
    bird.classList.add('bird-attacking');
    wings.forEach(w => w.classList.add('bird-wing-flapping')); // Activar aleteo

    // 3. Momento justo del "picotazo" (sincronizado con la animación CSS)
    await wait(1000); // Esperar a que el pájaro llegue al centro
    seed.classList.add('seed-stolen'); // La semilla desaparece
    btn.innerText = "¡Se la llevó!";
    btn.style.background = "var(--danger)";

    // 4. El pájaro se va y sale el mensaje
    await wait(1000); // Esperar a que el pájaro salga de pantalla
    lesson.classList.add('show');
    wings.forEach(w => w.classList.remove('bird-wing-flapping')); // Parar aleteo
}


// --- ESCENA 2: LAS PIEDRAS ---
async function playScene2(btn) {
    btn.disabled = true;
    const seed = document.getElementById('seed-2');
    const plant = document.getElementById('plant-2');
    const sun = document.getElementById('sun-2');
    const lesson = document.getElementById('lesson-2');

    // 1. Cae la semilla
    seed.classList.add('seed-dropped-rock');
    await wait(600);

    // 2. Se abre la semilla
    seed.classList.add('is-open');
    await wait(800);

    // 3. Crece la planta (rápido y delgado)
    plant.classList.add('plant-grew-thin');
    await wait(1500);

    // 4. Sale el sol fuerte
    sun.classList.add('sun-intensified');
    await wait(1000);

    // 5. La planta se seca y muere (animación lenta y triste)
    plant.classList.add('plant-withered-rock');
    btn.innerText = "Se está secando...";
    btn.style.background = "#E64A19";
    
    await wait(3000); // Esperar la animación larga de marchitarse
    lesson.classList.add('show');
    btn.innerText = "Sin raíz ☹️";
}


// --- ESCENA 3: LOS ESPINOS (La que pediste específicamente) ---
async function playScene3(btn) {
    btn.disabled = true;
    const seed = document.getElementById('seed-3');
    const sprout = document.getElementById('sprout-3');
    const thornsContainer = document.getElementById('thorns-3');
    const lesson = document.getElementById('lesson-3');

    // 1. La semilla cae
    seed.classList.add('seed-dropped-thorn');
    await wait(600);

    // 2. La semilla se abre
    seed.classList.add('is-open');
    await wait(800);

    // 3. Nace un brote saludable
    sprout.classList.add('sprout-grew-healthy');
    await wait(1500); // Dejar que se vea bonito un momento

    // 4. ¡ATAQUE DE ESPINOS!
    // Esta clase dispara la animación compleja @keyframes thornStrangulation en el CSS
    thornsContainer.classList.add('thorns-attacking');
    btn.innerText = "¡Cuidado!";
    btn.style.background = "#5D4037";

    // Esperamos a que los espinos crezcan y rodeen la planta (aprox. mitad de su animación)
    await wait(1500); 

    // 5. La planta es ahogada (cambia de color y se encoge)
    sprout.classList.add('plant-choked');
    
    await wait(1500); // Esperar a que termine la escena
    lesson.classList.add('show');
    btn.innerText = "Ahogada 🌵";
}


// --- ESCENA 4: BUENA TIERRA (La más compleja) ---
async function playScene4(btn) {
    btn.disabled = true;
    const seed = document.getElementById('seed-4');
    const roots = document.getElementById('roots-4');
    const tree = document.getElementById('tree-4');
    const treeCrown = tree.querySelector('.tree-crown');
    const lesson = document.getElementById('lesson-4');

    // 1. La semilla cae y se entierra
    seed.classList.add('seed-dropped-good');
    await wait(1000); // Esperar la animación de enterrarse

    // 2. Se abre bajo tierra (no lo vemos, pero sucede)
    seed.classList.add('is-open');
    await wait(500);

    // 3. FASE CRUCIAL: Crecen las raíces profundas PRIMERO
    roots.classList.add('roots-grown-deep');
    btn.innerText = "Echando raíces...";
    // Esperar un buen tiempo para enfatizar la importancia de la raíz
    await wait(2500); 

    // 4. Crece el árbol robusto
    tree.classList.add('tree-grew-robust');
    btn.innerText = "Creciendo fuerte...";
    await wait(2500); // Esperar a que crezca tronco y copa

    // 5. Florecen las flores
    treeCrown.classList.add('flowers-bloomed');
    await wait(1500);

    // 6. ¡FRUTO! Las flores se convierten en manzanas
    treeCrown.classList.remove('flowers-bloomed'); // Quitar estado de flor
    treeCrown.classList.add('fruits-matured'); // Poner estado de fruto
    btn.innerText = "¡Dando fruto!";
    btn.style.background = "#4CAF50";

    await wait(2000);
    lesson.classList.add('show');
    btn.innerText = "¡Excelente! 🍎";
}


// =========================================
// FUNCIÓN DE RESETEO TOTAL
// =========================================
// Esta función es vital. Debe eliminar TODAS las clases de estado
// que agregamos dinámicamente para que los elementos vuelvan a su CSS original.
function resetGame() {
    // 1. Resetear Botones y Mensajes
    document.querySelectorAll('.action-btn:not(.reset-btn)').forEach(btn => {
        btn.disabled = false;
        btn.innerText = "¡Sembrar!";
        btn.style.background = ""; // Volver al color original CSS
    });
    document.querySelectorAll('.lesson-msg').forEach(msg => msg.classList.remove('show'));

    // 2. Resetear Elementos Escena 1
    document.getElementById('seed-1').classList.remove('seed-dropped-path', 'seed-stolen');
    const bird1 = document.getElementById('bird-1');
    bird1.classList.remove('bird-attacking');
    bird1.querySelectorAll('.bird-wing').forEach(w => w.classList.remove('bird-wing-flapping'));

    // 3. Resetear Elementos Escena 2
    document.getElementById('seed-2').classList.remove('seed-dropped-rock', 'is-open');
    document.getElementById('plant-2').classList.remove('plant-grew-thin', 'plant-withered-rock');
    document.getElementById('sun-2').classList.remove('sun-intensified');

    // 4. Resetear Elementos Escena 3
    document.getElementById('seed-3').classList.remove('seed-dropped-thorn', 'is-open');
    document.getElementById('sprout-3').classList.remove('sprout-grew-healthy', 'plant-choked');
    document.getElementById('thorns-3').classList.remove('thorns-attacking');

    // 5. Resetear Elementos Escena 4
    document.getElementById('seed-4').classList.remove('seed-dropped-good', 'is-open');
    document.getElementById('roots-4').classList.remove('roots-grown-deep');
    document.getElementById('tree-4').classList.remove('tree-grew-robust');
    const treeCrown = document.querySelector('.tree-crown');
    treeCrown.classList.remove('flowers-bloomed', 'fruits-matured');

    // 6. Volver al inicio del juego y resetear barra
    changeGameSlide(-totalGameSlides);
}

// =========================================
// OTROS (Chat IA)
// =========================================
function toggleChat() {
    const chat = document.getElementById('chat-window');
    chat.style.display = chat.style.display === 'flex' ? 'none' : 'flex';
}

// Inicialización al cargar (opcional, por ahora no es necesaria)
window.addEventListener('DOMContentLoaded', (event) => {
    console.log("Juego cargado y listo. 🌱");
});