let plants = [];

async function loadplants() {
    const resultat = await fetch("plants.json");
const data = await resultat.json()
plants = data.plants;
// console.log(plants);

}
loadplants();
