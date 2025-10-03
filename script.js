document.addEventListener('DOMContentLoaded', () => {
    const tulipLayer = document.querySelector('.tulip-layer');
    const textRainLayer = document.querySelector('.text-rain-layer');
    const mainTitle = document.getElementById('main-title');
    const phraseElement = document.getElementById('conmovedora-frase');

    // --- CONTENIDO DE LOS MENSAJES ---
    
    const titleText = "¡Feliz Cumpleaños Diana Laura!";
    
    const touchingPhrase = "Hoy celebramos la luz increíble que eres. Eres un regalo para este mundo, y te deseo un universo de alegría y amor, ahora y siempre. Que todos tus sueños florezcan como estos tulipanes. Te Amo.";
    
    mainTitle.textContent = titleText;
    phraseElement.textContent = touchingPhrase;

    // Array de mensajes de cariño (para la lluvia de textos)
    const affectionMessages = [
        "Eres linda", "Eres increíble", "Te quiero mucho", "Brillas", "Única",
        "Mi persona favorita", "Irremplazable", "Te adoro", "Felicidades!",
        "Feliz día", "Sonríe", "Magnífica", "Espléndida", "Eres mi sol",
        "La mejor", "Hermosa", "Preciosa", "Diosa", "Mi todo"
    ];

    // --- FUNCIONES DE GENERACIÓN DE ELEMENTOS ---
    
    // Función para crear un tulipán flotante
    function createTulip() {
        const tulip = document.createElement('span');
        tulip.classList.add('tulip');
        tulip.innerHTML = '🌷'; 
        
        // Posición aleatoria
        const x = Math.random() * (window.innerWidth - 80); 
        const y = Math.random() * (window.innerHeight - 80);
        tulip.style.left = `${x}px`;
        tulip.style.top = `${y}px`;

        // Animación aleatoria
        tulip.style.animationDelay = `${Math.random() * 5}s`;
        tulip.style.animationDuration = `${10 + Math.random() * 10}s`;

        tulipLayer.appendChild(tulip);

        setTimeout(() => tulip.remove(), 25000); 
    }

    // Función para crear un mensaje de texto (lluvia de afecto)
    function createTextRain() {
        const textElement = document.createElement('span');
        textElement.classList.add('text-rain');
        
        const randomMsg = affectionMessages[Math.floor(Math.random() * affectionMessages.length)];
        textElement.textContent = randomMsg;
        
        // Posición inicial aleatoria en la parte superior
        const x = Math.random() * 100; 
        textElement.style.left = `${x}vw`;
        textElement.style.top = '0'; 

        // Retraso y duración de la caída
        textElement.style.animationDelay = `${Math.random() * 0.5}s`; 
        textElement.style.animationDuration = `${4 + Math.random() * 2}s`; 

        textRainLayer.appendChild(textElement);

        setTimeout(() => textElement.remove(), 6000); 
    }

    // Función para crear un destello/brillo que cae
    function createSparkle() {
        const sparkle = document.createElement('div');
        sparkle.classList.add('sparkle');
        
        // Posición inicial aleatoria en la parte superior
        const x = Math.random() * 100; 
        sparkle.style.left = `${x}vw`;
        
        // Asignar retraso y duración para la caída (6s de caída + 1.2s de glow)
        sparkle.style.animationDelay = `${Math.random() * 4}s, 0s`; 
        sparkle.style.animationDuration = `6s, 1.2s`; 

        tulipLayer.appendChild(sparkle); 

        // Eliminar después de 7 segundos (6s de caída + margen)
        setTimeout(() => sparkle.remove(), 7000); 
    }

    // --- ORQUESTACIÓN DE LA ESCENA ---

    // Generar tulipanes al inicio y de forma continua
    for (let i = 0; i < 15; i++) {
        createTulip();
    }
    setInterval(createTulip, 3000); 

    // Generar la lluvia de textos
    setInterval(createTextRain, 500); 

    // Generar los destellos continuamente
    setInterval(createSparkle, 200); 
});