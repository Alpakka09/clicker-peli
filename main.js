let pisteet = 0;
let klikkiarvo = 1;
let PisteetPerSekunti = 0;
let apurihinta = 10;


const pisteNaytto = document.getElementById("pisteet");
const ppsNaytto = document.getElementById("pps");
const hintaNaytto = document.getElementById("apuri-hinta");
const klikkiNappi = document.getElementById("klikki-nappi");
const ostaApuriNappi = document.getElementById("osta-automaatti")

function paivitaNaytto() {
    pisteNaytto.textContent = Math.floor(pisteet);
    ppsNaytto.textContent = PisteetPerSekunti
    hintaNaytto.textContent = apurihinta;
    ostaApuriNappi.disabled = pisteet < apurihinta;
}


klikkiNappi.addEventListener("click", () => {
    pisteet += klikkiarvo;
    paivitaNaytto();
});

ostaApuriNappi.addEventListener("click", () => {
    if (pisteet >= apurihinta) {
        pisteet -= apurihinta;
        PisteetPerSekunti += 1;
        apurihinta = Math.round(apurihinta * 1.2);
        paivitaNaytto();
    }
}, 1000)

setInterval(() => {
    if (PisteetPerSekunti > 0) {
        pisteet += PisteetPerSekunti;
        paivitaNaytto();
    }
}, 1000);

paivitaNaytto();