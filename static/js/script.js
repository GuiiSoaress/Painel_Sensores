const ctx = document.getElementById('sensorChart').getContext('2d');

const chart = new Chart(ctx, {
    type: 'line',
    data: {
        labels: [],
        datasets: [
            { label: 'Temperatura (°C)', data: [], borderColor: 'red', fill: false },
            { label: 'Umidade (%)', data: [], borderColor: 'blue', fill: false },
            { label: 'Pressão (hPa)', data: [], borderColor: 'green', fill: false },
            { label: 'Luminosidade (lux)', data: [], borderColor: 'orange', fill: false },
            { label: 'CO2 (ppm)', data: [], borderColor: 'purple', fill: false },
        ]
    },
    options: {
        responsive: true,
        scales: {
            x: { title: { display: true, text: 'Tempo' } }
        }
    }
});

async function atualizarSensores() {
    try {
        const response = await fetch('/sensores')  // usa rota relativa (http)

        const data = await response.json();

        document.getElementById('temp').innerText = data.temperatura;
        document.getElementById('hum').innerText = data.umidade;
        document.getElementById('pres').innerText = data.pressao;
        document.getElementById('lum').innerText = data.luminosidade;
        document.getElementById('co2').innerText = data.co2;

        verificarAlertas(data.temperatura, data.umidade, data.pressao, data.luminosidade, data.co2);

        const now = new Date().toLocaleTimeString();

        chart.data.labels.push(now);
        chart.data.datasets[0].data.push(data.temperatura);
        chart.data.datasets[1].data.push(data.umidade);
        chart.data.datasets[2].data.push(data.pressao);
        chart.data.datasets[3].data.push(data.luminosidade);
        chart.data.datasets[4].data.push(data.co2);

        if (chart.data.labels.length > 10) {
            chart.data.labels.shift();
            chart.data.datasets.forEach(dataset => dataset.data.shift());
        }
        
        chart.update();
    } catch (error) {
        console.error("Erro ao buscar dados", error);
    }
}

let atualiza = setInterval(atualizarSensores, 3000);



function pausar() {
    if (atualiza != null) { // se estiver rodando 
        clearInterval(atualiza); // desliga o interval
        document.getElementById("botaoPause").innerText = "Iniciar";
        atualiza = null; // define como null novamente para cair no else na proxima vez
    } else {
        atualiza = setInterval(atualizarSensores, 2000);
        document.getElementById("botaoPause").innerText = "Pausar";
    }
}


function verificarAlertas(temp, umi, pre, lum, co) {
    let msg = "";
    if (temp >= 10) {
        msg += "Temperatura em nível crítico\n"
    } if (umi >= 10) {
        msg += "Umidade em nível crítico\n"
    } if (pre >= 1090) {
        msg += "Pressão em nível crítico\n"
    } if (lum <= 160) {
       msg += "Luminosidade em nível crítico\n"
    } if (co >= 1800) {
        msg += "Co2 em nível crítico\n"
    }

    const box = document.getElementById('alerta-box');
    if (msg){
        box.innerText = "ALERTA!!" + msg
        box.style.display = "block";
    }else {
        box.style.display = "none";
    }

}
