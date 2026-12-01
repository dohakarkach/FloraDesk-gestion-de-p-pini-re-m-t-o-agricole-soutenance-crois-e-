

// afficher les cartes 
let plants = [];

async function loadplants() {
    try{
    const resultat = await fetch("plants.json");
    if(!resultat.ok){
        throw new Error("Erreur HTTP : " + resultat.status);
    }
const data = await resultat.json();
plants = data.plants;
let plantsList = document.getElementById("plants-list");
plants.forEach((plant)=>{
      let card = document.createElement("div");

    let image = document.createElement("img");
image.src = plant.image;
image.alt = plant.name;

 let titre = document.createElement("h1");
 titre.textContent  = plant.name;

    let NomScientifique = document.createElement("p");
    NomScientifique.textContent = plant.scientificName;

    let category = document.createElement("p");
    category.textContent = "category : " + plant.category;

    let exposition = document.createElement("p");
    exposition.textContent = "Exposition : " +  plant.exposition;

    let watering = document.createElement("p");
    watering.textContent = plant.watering;

    let quantity = document.createElement("p");
    quantity.textContent = "Quantité : " + plant.quantity;

    let price = document.createElement("p");
    price.textContent = "Prix : " + plant.price + " DH";

    card.appendChild(image);
    card.appendChild(titre);
    card.appendChild(NomScientifique);
    card.appendChild(category);
    card.appendChild(exposition);
    card.appendChild(watering);
    card.appendChild(quantity);
    card.appendChild(price);

    plantsList.appendChild(card);
})
 console.log(plants);
}catch(error){
    console.log(error);
    
}
}
loadplants();

// ajouter une carte 
 let ajouter = document.getElementById("add-plant-btn");
ajouter.addEventListener("click",()=>{
    let section = document.getElementById("add-plant-section");
    section.innerHTML = "";
let form = document.createElement("form");
 let title = document.createElement("h1");
 title.textContent = "Ajouter une plante";
  let nom = document.createElement("label");
  nom.textContent = "Nom de la plante";
  let input1 = document.createElement("input")
input1.placeholder = "EX : Lavande";
let  NomScientifique = document.createElement("label");

NomScientifique.textContent = "Nom scientifique";
 let input2 = document.createElement("input");
input2.placeholder = "Ex : Lavandula angustifolia";
 let category = document.createElement("label");
 category.textContent = "Catégorie";
let SelectCategorie = document.createElement("select");
let Catégories = [
    "Aromatique",
    "Plante d'intérieur",
    "Arbre fruitier",
    "Succulente",
    "Plante ornementale"
];
Catégories.forEach((cat)=>{
     let option = document.createElement("option");
        option.value = cat;
        option.textContent = cat;
        SelectCategorie.appendChild(option);
})
let exposition = document.createElement("label");
    exposition.textContent = "Exposition";

    let SelectExposition = document.createElement("select");

    let expositions = ["Plein soleil", "Mi-ombre", "Ombre"];
       expositions.forEach((exp) => {
        let option = document.createElement("option");
        option.value = exp;
        option.textContent = exp;
        SelectExposition.appendChild(option);
    });
        let arrosage = document.createElement("label");
    arrosage.textContent = "Arrosage";

    let SelectArrosage = document.createElement("select");

    let arrosages = ["Faible", "Modéré", "Fréquent"];
    arrosages.forEach((arr)=> {
        let option = document.createElement("option");
        option.value = arr;
        option.textContent = arr;
        SelectArrosage.appendChild(option)
    })
        let quantity = document.createElement("label");
    quantity.textContent = "Quantité";
let input3 = document.createElement("input");
 input3.type = "number";
 input3.placeholder = "Ex : 20";
 let price = document.createElement("label");
price.textContent = "Prix (DH)";

let input4 = document.createElement("input");
input4.type = "number";
input4.placeholder = "Ex : 35";
   let image = document.createElement("label");
    image.textContent = "URL de l'image";
  let input5 = document.createElement("input");
    input5.type = "url";
    input5.placeholder = "https://exemple.com/plante.jpg";
     let btnAjouter = document.createElement("button");
    btnAjouter.type = "button";
    btnAjouter.textContent = "Ajouter";
     form.appendChild(title);
    form.appendChild(nom);
    form.appendChild(input1);
    form.appendChild(NomScientifique);
    form.appendChild(input2);
    form.appendChild(category);
    form.appendChild(SelectCategorie);
    form.appendChild(exposition);
    form.appendChild(SelectExposition);
    form.appendChild(arrosage);
    form.appendChild(SelectArrosage);
    form.appendChild(quantity);
    form.appendChild(input3);
    form.appendChild(price);
    form.appendChild(input4);
    form.appendChild(image);
    form.appendChild(input5);
    form.appendChild(btnAjouter);
    section.appendChild(form);
})