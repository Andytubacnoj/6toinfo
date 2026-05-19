/* ==================== ANIMACIONES AUTOMÁTICAS ==================== */

// ==================== ESTRELLAS DE FONDO ====================
function createStars() {
  const starsContainer = document.getElementById('stars');
  for(let i = 0; i < 100; i++) {
    const star = document.createElement('div');
    star.className = 'star-item';
    star.style.left = Math.random() * 100 + '%';
    star.style.top = Math.random() * 100 + '%';
    star.style.animationDuration = (2 + Math.random() * 3) + 's';
    star.style.animationDelay = Math.random() * 2 + 's';
    starsContainer.appendChild(star);
  }
}

// ==================== LLUVIA CONTINUA ====================
function startRain() {
  const rainContainer = document.getElementById('rain');
  setInterval(() => {
    const raindrop = document.createElement('div');
    raindrop.className = 'raindrop';
    raindrop.style.left = Math.random() * 100 + '%';
    raindrop.style.animationDuration = (0.5 + Math.random() * 0.5) + 's';
    rainContainer.appendChild(raindrop);
    
    setTimeout(() => raindrop.remove(), 1500);
  }, 50);
}

// ==================== CORAZONES FLOTANTES ====================
function createFloatingHearts() {
  setInterval(() => {
    const heart = document.createElement('div');
    heart.className = 'floating-particle heart-particle';
    heart.innerHTML = '💖';
    heart.style.left = Math.random() * 100 + 'vw';
    heart.style.top = '100vh';
    heart.style.fontSize = (15 + Math.random() * 30) + 'px';
    heart.style.animationDuration = (3 + Math.random() * 2) + 's';
    document.body.appendChild(heart);
    
    setTimeout(() => heart.remove(), 5000);
  }, 1000);
}

// ==================== ESTRELLAS FUGACES ====================
function createShootingStars() {
  setInterval(() => {
    if(Math.random() > 0.5) {
      const shootingStar = document.createElement('div');
      shootingStar.className = 'shooting-star';
      shootingStar.style.left = Math.random() * 100 + 'vw';
      shootingStar.style.top = Math.random() * 50 + 'vh';
      document.body.appendChild(shootingStar);
      
      setTimeout(() => shootingStar.remove(), 2000);
    }
  }, 4000);
}

// ==================== FUEGOS ARTIFICIALES ====================
function createFireworks() {
  setInterval(() => {
    const x = Math.random() * window.innerWidth;
    const y = Math.random() * (window.innerHeight * 0.7);
    
    const colors = ['#ffb6d9', '#ff1493', '#ff69b4', '#ffc0cb', '#ff69b4', '#ffb6e1'];
    const particleCount = 20 + Math.random() * 30;
    
    for(let i = 0; i < particleCount; i++) {
      const particle = document.createElement('div');
      particle.className = 'firework-particle';
      particle.style.left = x + 'px';
      particle.style.top = y + 'px';
      particle.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
      
      const angle = (i / particleCount) * Math.PI * 2;
      const velocity = 5 + Math.random() * 10;
      const tx = Math.cos(angle) * velocity * 30;
      const ty = Math.sin(angle) * velocity * 30;
      
      particle.style.setProperty('--tx', tx + 'px');
      particle.style.setProperty('--ty', ty + 'px');
      particle.style.animation = `explode 1.5s ease-out forwards`;
      particle.style.setProperty('--tx-value', tx);
      particle.style.setProperty('--ty-value', ty);
      
      document.body.appendChild(particle);
      setTimeout(() => particle.remove(), 1500);
    }
  }, 6000);
}

// Mejorar la animación de explosión
const style = document.createElement('style');
style.textContent = `
  @keyframes explode {
    from {
      transform: translate(0, 0);
      opacity: 1;
    }
    to {
      transform: translate(var(--tx-value, 0) * 1px, var(--ty-value, 0) * 1px);
      opacity: 0;
    }
  }
`;
document.head.appendChild(style);

// ==================== CONFETI AUTOMÁTICO ====================
function autoConfetti() {
  // Cada 8 segundos lanza confeti
  setInterval(() => {
    confetti({
      particleCount: 80,
      spread: 100,
      origin: { x: Math.random(), y: 0 },
      colors: ['#ffb6d9', '#ff1493', '#ff69b4', '#ffc0cb', '#ffffff', '#ff1493']
    });
  }, 8000);
}

// ==================== LUCES PULSANTES ====================
function createPulsingLights() {
  setInterval(() => {
    const light = document.createElement('div');
    light.className = 'light-pulse';
    light.style.left = Math.random() * 100 + 'vw';
    light.style.top = Math.random() * 100 + 'vh';
    light.style.background = `radial-gradient(circle, rgba(${255},${100 + Math.random() * 100},${200}, 0.3), transparent)`;
    document.body.appendChild(light);
    
    setTimeout(() => light.remove(), 2000);
  }, 3000);
}

// ==================== MARIPOSAS VOLANDO ====================
function createFlutteringButterflies() {
  const butterflies = ['🦋', '🐝', '🌺'];
  
  setInterval(() => {
    const butterfly = document.createElement('div');
    butterfly.innerHTML = butterflies[Math.floor(Math.random() * butterflies.length)];
    butterfly.style.position = 'fixed';
    butterfly.style.fontSize = (20 + Math.random() * 20) + 'px';
    butterfly.style.left = Math.random() * 100 + 'vw';
    butterfly.style.top = '100vh';
    butterfly.style.pointerEvents = 'none';
    butterfly.style.zIndex = '5';
    butterfly.style.opacity = '0.8';
    
    const duration = 6 + Math.random() * 4;
    butterfly.style.animation = `flutter ${duration}s ease-in-out forwards`;
    
    document.body.appendChild(butterfly);
    setTimeout(() => butterfly.remove(), duration * 1000);
  }, 2000);
}

// ==================== FLORES GIRANDO ====================
function createSpinningFlowers() {
  const flowers = ['🌸', '🌼', '🌻', '🌷', '🌹'];
  
  for(let i = 0; i < 8; i++) {
    const flower = document.createElement('div');
    flower.innerHTML = flowers[Math.floor(Math.random() * flowers.length)];
    flower.style.position = 'fixed';
    flower.style.fontSize = '30px';
    flower.style.left = Math.random() * 100 + 'vw';
    flower.style.top = Math.random() * 100 + 'vh';
    flower.style.pointerEvents = 'none';
    flower.style.zIndex = '2';
    flower.style.opacity = '0.7';
    flower.style.animation = `spin 6s linear infinite`;
    flower.style.animationDelay = (Math.random() * 2) + 's';
    
    document.body.appendChild(flower);
  }
}

// ==================== BURBUJAS FLOTANTES ====================
function createFloatingBubbles() {
  setInterval(() => {
    const bubble = document.createElement('div');
    bubble.style.position = 'fixed';
    bubble.style.left = Math.random() * 100 + 'vw';
    bubble.style.bottom = '-50px';
    bubble.style.width = (20 + Math.random() * 40) + 'px';
    bubble.style.height = bubble.style.width;
    bubble.style.borderRadius = '50%';
    bubble.style.border = '2px solid rgba(255, 182, 217, 0.6)';
    bubble.style.pointerEvents = 'none';
    bubble.style.zIndex = '3';
    bubble.style.opacity = '0.7';
    
    const duration = 4 + Math.random() * 3;
    bubble.style.animation = `bubble ${duration}s ease-in-out forwards`;
    bubble.style.animationDelay = (Math.random() * 0.5) + 's';
    
    document.body.appendChild(bubble);
    setTimeout(() => bubble.remove(), duration * 1000 + 500);
  }, 1500);
}

// ==================== OLAS DE LUZ ====================
function createWaveLights() {
  setInterval(() => {
    const x = Math.random() * window.innerWidth;
    const y = Math.random() * window.innerHeight;
    
    for(let i = 0; i < 3; i++) {
      setTimeout(() => {
        const wave = document.createElement('div');
        wave.style.position = 'fixed';
        wave.style.left = x + 'px';
        wave.style.top = y + 'px';
        wave.style.width = '20px';
        wave.style.height = '20px';
        wave.style.borderRadius = '50%';
        wave.style.border = '2px solid rgba(255, 182, 217, 0.8)';
        wave.style.pointerEvents = 'none';
        wave.style.zIndex = '3';
        wave.style.animation = `expandWave 1.5s ease-out forwards`;
        
        document.body.appendChild(wave);
        setTimeout(() => wave.remove(), 1500);
      }, i * 200);
    }
  }, 4000);
}

// ==================== POLVO MÁGICO ====================
function createMagicalDust() {
  setInterval(() => {
    const x = Math.random() * window.innerWidth;
    const y = Math.random() * window.innerHeight;
    
    for(let i = 0; i < 15; i++) {
      const dust = document.createElement('div');
      dust.innerHTML = '✨';
      dust.style.position = 'fixed';
      dust.style.left = x + 'px';
      dust.style.top = y + 'px';
      dust.style.fontSize = (8 + Math.random() * 12) + 'px';
      dust.style.pointerEvents = 'none';
      dust.style.zIndex = '4';
      dust.style.opacity = '0.9';
      
      const angle = (i / 15) * Math.PI * 2;
      const velocity = 2 + Math.random() * 4;
      const tx = Math.cos(angle) * velocity * 50;
      const ty = Math.sin(angle) * velocity * 50;
      
      dust.style.setProperty('--dust-tx', tx + 'px');
      dust.style.setProperty('--dust-ty', ty + 'px');
      dust.style.animation = `dustFloat 2s ease-out forwards`;
      
      document.body.appendChild(dust);
      setTimeout(() => dust.remove(), 2000);
    }
  }, 3000);
}

// ==================== NOTAS MUSICALES ====================
function createFloatingNotes() {
  const notes = ['♪', '♫', '♬', '🎵', '🎶'];
  
  setInterval(() => {
    const note = document.createElement('div');
    note.innerHTML = notes[Math.floor(Math.random() * notes.length)];
    note.style.position = 'fixed';
    note.style.left = Math.random() * 100 + 'vw';
    note.style.top = '100vh';
    note.style.fontSize = (20 + Math.random() * 30) + 'px';
    note.style.pointerEvents = 'none';
    note.style.zIndex = '4';
    note.style.opacity = '0.8';
    note.style.color = `hsl(${Math.random() * 360}, 100%, 70%)`;
    
    const duration = 4 + Math.random() * 3;
    note.style.animation = `floatNote ${duration}s ease-in-out forwards`;
    
    document.body.appendChild(note);
    setTimeout(() => note.remove(), duration * 1000);
  }, 1500);
}

// ==================== AURORAS DE COLOR ====================
function createColorfulAurora() {
  setInterval(() => {
    const aurora = document.createElement('div');
    const colors = ['#ff1493', '#ffb6d9', '#ff69b4', '#ffc0cb', '#ff00ff', '#00ffff'];
    aurora.style.position = 'fixed';
    aurora.style.top = '0';
    aurora.style.left = Math.random() * 100 + 'vw';
    aurora.style.width = '150px';
    aurora.style.height = '200px';
    aurora.style.background = `linear-gradient(180deg, ${colors[Math.floor(Math.random() * colors.length)]}, transparent)`;
    aurora.style.filter = 'blur(40px)';
    aurora.style.pointerEvents = 'none';
    aurora.style.zIndex = '1';
    aurora.style.opacity = '0.3';
    aurora.style.animation = `auroraFloat 5s ease-in-out forwards`;
    
    document.body.appendChild(aurora);
    setTimeout(() => aurora.remove(), 5000);
  }, 5000);
}

// ==================== LLUVIA DE ESTRELLAS MÁGICAS ====================
function createMagicalStarRain() {
  setInterval(() => {
    for(let i = 0; i < 10; i++) {
      const star = document.createElement('div');
      star.innerHTML = '⭐';
      star.style.position = 'fixed';
      star.style.left = Math.random() * 100 + 'vw';
      star.style.top = '-30px';
      star.style.fontSize = (15 + Math.random() * 20) + 'px';
      star.style.pointerEvents = 'none';
      star.style.zIndex = '4';
      star.style.opacity = '0.8';
      
      const duration = 3 + Math.random() * 2;
      star.style.animation = `starFall ${duration}s linear forwards`;
      star.style.animationDelay = (i * 0.1) + 's';
      
      document.body.appendChild(star);
      setTimeout(() => star.remove(), duration * 1000 + 500);
    }
  }, 6000);
}

// ==================== ANILLOS DE LUZ EXPANDIÉNDOSE ====================
function createExpandingRings() {
  setInterval(() => {
    const ring = document.createElement('div');
    const x = Math.random() * window.innerWidth;
    const y = Math.random() * window.innerHeight;
    
    ring.style.position = 'fixed';
    ring.style.left = x + 'px';
    ring.style.top = y + 'px';
    ring.style.width = '10px';
    ring.style.height = '10px';
    ring.style.borderRadius = '50%';
    ring.style.border = '3px solid rgba(255, 105, 180, 0.8)';
    ring.style.pointerEvents = 'none';
    ring.style.zIndex = '3';
    ring.style.animation = `expandRing 2s ease-out forwards`;
    
    document.body.appendChild(ring);
    setTimeout(() => ring.remove(), 2000);
  }, 3500);
}

// ==================== CASCADA DE COLOR ====================
function createColorCascade() {
  setInterval(() => {
    const colors = ['#ffb6d9', '#ff1493', '#ff69b4', '#ffc0cb', '#ff00ff', '#ff1493'];
    
    for(let i = 0; i < 8; i++) {
      const cascade = document.createElement('div');
      cascade.style.position = 'fixed';
      cascade.style.left = (i * 12.5) + 'vw';
      cascade.style.top = '-20px';
      cascade.style.width = '50px';
      cascade.style.height = '50px';
      cascade.style.borderRadius = '50%';
      cascade.style.backgroundColor = colors[i % colors.length];
      cascade.style.pointerEvents = 'none';
      cascade.style.zIndex = '2';
      cascade.style.opacity = '0.6';
      cascade.style.filter = 'blur(10px)';
      
      const duration = 3 + Math.random() * 2;
      cascade.style.animation = `cascadeFall ${duration}s ease-in forwards`;
      cascade.style.animationDelay = (i * 0.2) + 's';
      
      document.body.appendChild(cascade);
      setTimeout(() => cascade.remove(), duration * 1000 + 500);
    }
  }, 7000);
}

// ==================== LUCIÉRNAGAS ====================
function createFireflies() {
  setInterval(() => {
    for(let i = 0; i < 5; i++) {
      const firefly = document.createElement('div');
      firefly.innerHTML = '🟡';
      firefly.style.position = 'fixed';
      firefly.style.left = Math.random() * 100 + 'vw';
      firefly.style.top = Math.random() * 100 + 'vh';
      firefly.style.fontSize = '12px';
      firefly.style.pointerEvents = 'none';
      firefly.style.zIndex = '5';
      firefly.style.filter = 'drop-shadow(0 0 5px #ffff00)';
      
      firefly.style.animation = `firefly 4s ease-in-out infinite`;
      firefly.style.animationDelay = (i * 0.8) + 's';
      
      document.body.appendChild(firefly);
    }
  }, 8000);
}

// ==================== ESPIRALES DE PARTÍCULAS ====================
function createSpiralParticles() {
  setInterval(() => {
    const colors = ['#ffb6d9', '#ff1493', '#ff69b4'];
    const x = Math.random() * window.innerWidth;
    const y = Math.random() * window.innerHeight;
    
    for(let i = 0; i < 20; i++) {
      const particle = document.createElement('div');
      particle.innerHTML = '💫';
      particle.style.position = 'fixed';
      particle.style.left = x + 'px';
      particle.style.top = y + 'px';
      particle.style.fontSize = '10px';
      particle.style.pointerEvents = 'none';
      particle.style.zIndex = '4';
      
      const angle = (i / 20) * Math.PI * 2;
      const radius = 80;
      const tx = Math.cos(angle) * radius;
      const ty = Math.sin(angle) * radius;
      
      particle.style.setProperty('--spiral-tx', tx + 'px');
      particle.style.setProperty('--spiral-ty', ty + 'px');
      particle.style.animation = `spiral 3s ease-in-out forwards`;
      particle.style.animationDelay = (i * 0.05) + 's';
      
      document.body.appendChild(particle);
      setTimeout(() => particle.remove(), 3000);
    }
  }, 5000);
}

// ==================== DESTELLOS RÁPIDOS ====================
function createQuickFlashes() {
  setInterval(() => {
    for(let i = 0; i < 3; i++) {
      setTimeout(() => {
        const flash = document.createElement('div');
        flash.style.position = 'fixed';
        flash.style.left = Math.random() * 100 + 'vw';
        flash.style.top = Math.random() * 100 + 'vh';
        flash.style.width = '30px';
        flash.style.height = '30px';
        flash.style.borderRadius = '50%';
        flash.style.backgroundColor = 'rgba(255, 255, 255, 0.8)';
        flash.style.pointerEvents = 'none';
        flash.style.zIndex = '4';
        flash.style.filter = 'blur(5px)';
        flash.style.animation = `quickFlash 0.5s ease-out forwards`;
        
        document.body.appendChild(flash);
        setTimeout(() => flash.remove(), 500);
      }, i * 200);
    }
  }, 3000);
}

// ==================== CELEBRACIÓN CON CONFETI ====================
function celebrar() {
  // Confeti central
  confetti({
    particleCount: 250,
    spread: 100,
    origin: { y: 0.6 },
    colors: ['#ffb6d9', '#ff1493', '#ff69b4', '#ffc0cb', '#ffffff']
  });
  
  // Confeti lateral izquierdo
  setTimeout(() => {
    confetti({
      particleCount: 150,
      spread: 80,
      origin: { x: 0.1, y: 0.3 },
      colors: ['#ffb6d9', '#ff1493']
    });
  }, 200);
  
  // Confeti lateral derecho
  setTimeout(() => {
    confetti({
      particleCount: 150,
      spread: 80,
      origin: { x: 0.9, y: 0.3 },
      colors: ['#ffb6d9', '#ff1493']
    });
  }, 400);
  
  // Más confeti
  setTimeout(() => {
    confetti({
      particleCount: 200,
      spread: 90,
      origin: { y: 1 },
      colors: ['#ff69b4', '#ffc0cb', '#ffb6d9']
    });
  }, 600);
}

// ==================== CONTROL DE MÚSICA ====================
let musicPlaying = false;

function toggleMusic() {
  const audio = document.getElementById('bgMusic');
  const btn = event.target;
  
  if(musicPlaying) {
    audio.pause();
    btn.textContent = '🎵 Música 🎵';
    musicPlaying = false;
  } else {
    audio.play();
    btn.textContent = '⏸️ Pausar 🎵';
    musicPlaying = true;
  }
}

// ==================== INICIALIZACIÓN ====================
window.addEventListener('load', () => {
  // Crear estrellas
  createStars();
  
  // Iniciar lluvia
  startRain();
  
  // Crear corazones flotantes
  createFloatingHearts();
  
  // Crear estrellas fugaces
  createShootingStars();
  
  // Crear fuegos artificiales
  createFireworks();
  
  // Confeti automático
  autoConfetti();
  
  // Luces pulsantes
  createPulsingLights();
  
  // NUEVAS ANIMACIONES
  createFlutteringButterflies();
  createSpinningFlowers();
  createFloatingBubbles();
  createWaveLights();
  createMagicalDust();
  createFloatingNotes();
  createColorfulAurora();
  createMagicalStarRain();
  createExpandingRings();
  createColorCascade();
  createFireflies();
  createSpiralParticles();
  createQuickFlashes();
  
  // Reproducir música automáticamente (con manejo de autoplay policy)
  const audio = document.getElementById('bgMusic');
  audio.play().catch(() => {
    console.log('Autoplay bloqueado. El usuario debe hacer clic para iniciar la música.');
  });
  
  // Celebración inicial suave
  setTimeout(() => {
    confetti({
      particleCount: 50,
      spread: 60,
      origin: { y: 0.5 },
      colors: ['#ffb6d9', '#ff1493', '#ffffff']
    });
  }, 1500);
});

// ==================== EFECTOS AL HACER SCROLL ====================
window.addEventListener('scroll', () => {
  const scrollPercent = (window.scrollY / (document.documentElement.scrollHeight - window.innerHeight)) * 100;
  
  // Cada 25% de scroll, más confeti
  if(scrollPercent % 25 < 5 && scrollPercent > 0) {
    confetti({
      particleCount: 60,
      spread: 80,
      origin: { x: Math.random(), y: 0 }
    });
  }
});

// ==================== CLICK EN CUALQUIER LUGAR ===================
document.addEventListener('click', (e) => {
  // Crear corazones en el punto de click
  for(let i = 0; i < 5; i++) {
    setTimeout(() => {
      const heart = document.createElement('div');
      heart.className = 'floating-particle heart-particle';
      heart.innerHTML = '💖';
      heart.style.left = e.clientX + 'px';
      heart.style.top = e.clientY + 'px';
      heart.style.fontSize = '20px';
      heart.style.position = 'fixed';
      heart.style.pointerEvents = 'none';
      heart.style.animation = `float ${2 + Math.random() * 1}s ease-out forwards`;
      document.body.appendChild(heart);
      
      setTimeout(() => heart.remove(), 3000);
    }, i * 100);
  }
  
  // Pequeño confeti donde hizo clic
  confetti({
    particleCount: 20,
    spread: 60,
    origin: { x: e.clientX / window.innerWidth, y: e.clientY / window.innerHeight },
    colors: ['#ffb6d9', '#ff1493', '#ff69b4']
  });
});

// ==================== EFECTO DE RATÓN BRILLANTE ====================
document.addEventListener('mousemove', (e) => {
  // Ocasionalmente crear una pequeña partícula donde está el ratón
  if(Math.random() > 0.95) {
    const particle = document.createElement('div');
    particle.innerHTML = '✨';
    particle.style.position = 'fixed';
    particle.style.left = e.clientX + 'px';
    particle.style.top = e.clientY + 'px';
    particle.style.fontSize = (6 + Math.random() * 10) + 'px';
    particle.style.pointerEvents = 'none';
    particle.style.zIndex = '6';
    particle.style.opacity = '0.8';
    particle.style.animation = `mouseTrail 1s ease-out forwards`;
    
    document.body.appendChild(particle);
    setTimeout(() => particle.remove(), 1000);
  }
});

// ==================== CELEBRACIÓN DE CONFETI ALEATORIA ====================
setInterval(() => {
  if(Math.random() > 0.7) {
    confetti({
      particleCount: 30,
      spread: 70,
      origin: { x: Math.random(), y: Math.random() * 0.5 },
      colors: ['#ffb6d9', '#ff1493', '#ff69b4', '#ffc0cb', '#ffffff']
    });
  }
}, 15000);

// ==================== DESTELLO ESPECIAL PERIÓDICO ====================
setInterval(() => {
  // Crear un destello brillante especial
  const special = document.createElement('div');
  special.style.position = 'fixed';
  special.style.left = (10 + Math.random() * 80) + 'vw';
  special.style.top = (10 + Math.random() * 80) + 'vh';
  special.style.width = '100px';
  special.style.height = '100px';
  special.style.borderRadius = '50%';
  special.style.background = 'radial-gradient(circle, rgba(255, 182, 217, 0.6), transparent)';
  special.style.filter = 'blur(20px)';
  special.style.pointerEvents = 'none';
  special.style.zIndex = '2';
  special.style.animation = `specialGlow 2s ease-out forwards`;
  
  document.body.appendChild(special);
  setTimeout(() => special.remove(), 2000);
}, 10000);
