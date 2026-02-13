
const fieldTravelDistance = document.querySelector('#input-distanza');
const fieldTravelEta = document.querySelector('#input-eta');
const fieldPrezzoFinale = document.querySelector('.prezzo-finale');
const button = document.querySelector('#button-calcola');
const prezzoKm = 0.21;


function calcolaPrezzo(travelDistance,travelEta){

    let prezzoBase = prezzoKm * travelDistance;
    let prezzoFinale = (travelEta < 18) ? (prezzoBase -= (prezzoBase * 0.2)) : ((travelEta > 65) ? (prezzoBase -= prezzoBase * 0.4) : prezzoBase)
    
    return prezzoFinale;
}

button.addEventListener('click',(event) => {

    event.preventDefault();

    const travelDistance = fieldTravelDistance.value;
    const travelEta = fieldTravelEta.value;
    
    let prezzoFinale = calcolaPrezzo(travelDistance,travelEta);


    //console.log(prezzoFinale.toFixed(2));
    const fieldTprice = document.querySelector('.T-price');
    fieldTprice.innerHTML = "PREZZO TOTALE"
    fieldPrezzoFinale.innerHTML = prezzoFinale + " EURO";
});
