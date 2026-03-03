const mensagens = [
    "Você é uma きれい星! ⭐",
    "Que seu brilho nunca se apague! ✨",
    "❤️",
    "Muitas felicidades! 🎈",
    "Sr merece o universo td! 🌌"
];

let mensagensAbertas = 0;

function spawnStars() {
    for (let i = 0; i < 150; i++) {
        const star = document.createElement('div');
        star.className = 'star';
        const size = Math.random() * 3 + 'px';
        star.style.width = size; star.style.height = size;
        star.style.left = Math.random() * 100 + 'vw';
        star.style.top = Math.random() * 100 + 'vh';
        star.style.setProperty('--duration', (Math.random() * 3 + 2) + 's');
        document.body.appendChild(star);
    }
}

function createOrbs() {
    mensagens.forEach((msg) => {
        const orb = document.createElement('button');
        orb.className = 'wish-orb';
        orb.innerHTML = '🎁';
        orb.style.left = Math.random() * 70 + 15 + 'vw';
        orb.style.top = Math.random() * 60 + 20 + 'vh';

        let fugas = 0;
        orb.onmouseover = () => {
            if (fugas < 10) {
                orb.style.left = Math.random() * 70 + 15 + 'vw';
                orb.style.top = Math.random() * 60 + 20 + 'vh';
                fugas++;
            }
        };

        orb.onclick = () => showMessage(msg, orb);
        document.body.appendChild(orb);
    });
}

function showMessage(txt, element) {
    document.getElementById('wish-text').innerText = txt;
    document.getElementById('message-display').classList.add('active');
    element.remove();
    mensagensAbertas++;
}

function closeMessage() {
    document.getElementById('message-display').classList.remove('active');
    if (mensagensAbertas >= mensagens.length) {
        document.getElementById('final-scene').style.display = 'flex';
    }
}

spawnStars();
createOrbs();