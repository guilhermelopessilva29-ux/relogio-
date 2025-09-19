// Data de nascimento no formato AAAA-MM-DD
const birthDate = new Date("2009-12-29T00:00:00");

// Elementos HTML onde o tempo será exibido
const yearsSpan = document.getElementById('years');
const monthsSpan = document.getElementById('months');
const daysSpan = document.getElementById('days');
const hoursSpan = document.getElementById('hours');
const minutesSpan = document.getElementById('minutes');
const secondsSpan = document.getElementById('seconds');

function updateClock() {
    const now = new Date();
    const diff = now - birthDate;

    // Convertendo a diferença de milissegundos para as unidades de tempo
    const totalSeconds = Math.floor(diff / 1000);
    const totalMinutes = Math.floor(totalSeconds / 60);
    const totalHours = Math.floor(totalMinutes / 60);
    const totalDays = Math.floor(totalHours / 24);

    // Calculando anos, meses e dias exatos (com base em meses de 30.44 dias em média)
    const years = now.getFullYear() - birthDate.getFullYear();
    const months = (now.getMonth() - birthDate.getMonth() + 12) % 12;
    const days = now.getDate() - birthDate.getDate();

    // Calculando as unidades de tempo restantes
    const remainingSeconds = totalSeconds % 60;
    const remainingMinutes = totalMinutes % 60;
    const remainingHours = totalHours % 24;

    // Atualizando o conteúdo dos elementos HTML
    yearsSpan.textContent = years;
    monthsSpan.textContent = months;
    daysSpan.textContent = days < 0 ? 30 + days : days; // Ajuste para dias
    hoursSpan.textContent = remainingHours;
    minutesSpan.textContent = remainingMinutes;
    secondsSpan.textContent = remainingSeconds;
}

// Chame a função uma vez para carregar o relógio imediatamente
updateClock();

// Atualiza o relógio a cada segundo
setInterval(updateClock, 1000);