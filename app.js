

// afficher les cartes 
let plants = [];

const regexNom = /^[A-Za-zÀ-ÿ]+(?: [A-Za-zÀ-ÿ]+)*$/;

const regexNomScintifique = /^[A-Za-zÀ-ÿ]+(?: [A-Za-zÀ-ÿ]+)*$/;
  


function afficherPlant(liste = plants){
    let plantsList = document.getElementById("plants-list");
    plantsList.innerHTML = "";
liste.forEach((plant)=>{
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
let btnSuprimmer = document.createElement("button")
btnSuprimmer.textContent = "Supprimer";
btnSuprimmer.classList.add("btnDelete");
let btnModifier = document.createElement("button");
btnModifier.textContent = "Modifier";
btnModifier.classList.add ("ModifierBtn");
btnModifier.addEventListener("click",()=>{
    afficherFormulaire(plant);
})
btnSuprimmer.addEventListener("click",()=>{
    let confirmation = confirm("Voulez-vous vraiment supprimer cette plante ?");
    if(confirmation === true ){
        plants = plants.filter((p)=>p.id !== plant.id);
        
        afficherPlant();
        let totaslPlant = document.getElementById("total-plants");

                totaslPlant.textContent=plants.length;

                let totalStock = document.getElementById("total-stock");

                totalStock.textContent = plants.reduce((acc,plant)=>{
    return acc + plant.quantity;
},0);
let totalValue = document.getElementById("total-value");
totalValue.textContent = plants.reduce((acc,plant)=>{
    return acc + (plant.quantity * plant.price)
},0);
    }
})
    card.appendChild(image);
    card.appendChild(titre);
    card.appendChild(NomScientifique);
    card.appendChild(category);
    card.appendChild(exposition);
    card.appendChild(watering);
    card.appendChild(quantity);
    card.appendChild(price);
card.appendChild(btnSuprimmer);
card.appendChild(btnModifier);
    plantsList.appendChild(card);
});
} 
 function  afficherFormulaire(plant){
   let section = document.getElementById("add-plant-section");
    section.innerHTML = "";
let form = document.createElement("form");
 let title = document.createElement("h1");
 title.textContent = "Modifier une plante";
  let nom = document.createElement("label");
  nom.textContent = "Nom de la plante";
  let input1 = document.createElement("input")
input1.placeholder = "EX : Lavande";
input1.value = plant.name;
let erreurNom = document.createElement("p");

let  NomScientifique = document.createElement("label");

NomScientifique.textContent = "Nom scientifique";
 let input2 = document.createElement("input");
input2.placeholder = "Ex : Lavandula angustifolia";
input2.value = plant.scientificName;
let erreurNomScientifique = document.createElement("p");

 let category = document.createElement("label");
 category.textContent = "Catégorie";
let SelectCategorie = document.createElement("select");
let Catégories = [
    "",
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
SelectCategorie.value = plant.category;
   let erreurCategorie = document.createElement("p");

let exposition = document.createElement("label");
    exposition.textContent = "Exposition";

    let SelectExposition = document.createElement("select");

    let expositions = ["","Plein soleil", "Mi-ombre", "Ombre"];
       expositions.forEach((exp) => {
        let option = document.createElement("option");
        option.value = exp;
        option.textContent = exp;
        SelectExposition.appendChild(option);
    });
    SelectExposition.value = plant.exposition;
        let erreurExposition = document.createElement("p");
        let arrosage = document.createElement("label");
    arrosage.textContent = "Arrosage";

    let SelectArrosage = document.createElement("select");

    let arrosages = [ "","Faible", "Modéré", "Fréquent"];
    arrosages.forEach((arr)=> {
        let option = document.createElement("option");
        option.value = arr;
        option.textContent = arr;
        SelectArrosage.appendChild(option)
    })
    SelectArrosage.value = plant.watering;

    let erreurArrosage = document.createElement("p");
        let quantity = document.createElement("label");
    quantity.textContent = "Quantité";
let input3 = document.createElement("input");
 input3.type = "number";
 input3.placeholder = "Ex : 20";
 input3.value = plant.quantity;
  let erreurQuantite = document.createElement("p");
 let price = document.createElement("label");
price.textContent = "Prix (DH)";

let input4 = document.createElement("input");
input4.type = "number";
input4.placeholder = "Ex : 35";

input4.value = plant.price;
   let erreurPrix = document.createElement("p");
   let image = document.createElement("label");
    image.textContent = "URL de l'image";
  let input5 = document.createElement("input");
    input5.type = "url";
    input5.placeholder = "https://exemple.com/plante.jpg";
    input5.value = plant.image;
    let erreurImage = document.createElement("p");
     let btnEnreg = document.createElement("button");
    btnEnreg.type = "submit";
    btnEnreg.textContent = "Enregistrer";
     form.appendChild(title);
    form.appendChild(nom);
    
    form.appendChild(input1);
    form.appendChild(erreurNom);
    form.appendChild(NomScientifique);
    form.appendChild(input2);
    form.appendChild(erreurNomScientifique);
    form.appendChild(category);
    form.appendChild(SelectCategorie);
    form.appendChild(erreurCategorie);
    form.appendChild(exposition);
    form.appendChild(SelectExposition);
form.appendChild(erreurExposition);

    form.appendChild(arrosage);
    form.appendChild(SelectArrosage);
      form.appendChild(erreurArrosage);
    form.appendChild(quantity);
    form.appendChild(input3);
      form.appendChild(erreurQuantite);
    form.appendChild(price);
    form.appendChild(input4);
     form.appendChild(erreurPrix);
    form.appendChild(image);
    form.appendChild(input5);
        form.appendChild(erreurImage);
    form.appendChild(btnEnreg);
    section.appendChild(form);
    form.addEventListener("submit",(event)=>{
event.preventDefault();
if(input1.value.trim()  === "" || input2.value.trim() === "" || input3.value.trim() === "" || input4.value.trim() === "" || SelectCategorie.value === "" ||
    SelectArrosage.value === ""  ){
    erreurNom.textContent = "Nom invalide";
    erreurNom.classList.add("NomInvalide")
    erreurNomScientifique.textContent = "Nom scientifique invalide";
    return;
}
if(regexNom.test (input1.value) === false ){
    input1.classList.add("invalide")
     erreurNomScientifique.textContent = "";
   return;

}

input1.classList.remove("invalide")
  if(regexNomScintifique.test(input2.value) === false){
         input2.classList.add("invalide")
 return;  
}
input2.classList.remove("invalide")
    // le variable ecrit dand input 
let nomPlante = input1.value;

let nomScientifique = input2.value;
let categorie = SelectCategorie.value;
let exposition = SelectExposition.value;
let arrosage = SelectArrosage.value;
let quantite = Number(input3.value);
let prix = Number(input4.value);
let image = input5.value;
//   prend le variable est ajouter dans une objet 
plant.name = nomPlante;
plant.scientificName = nomScientifique;
plant.category = categorie;
plant.exposition = exposition;
plant.watering = arrosage;
plant.quantity = quantite;
plant.price = prix;
plant.image = image;
 

 
 afficherPlant();
section.innerHTML ="";
})
 }
 
 console.log(afficherFormulaire);
 
async function loadplants() {
    try{
    const resultat = await fetch("plants.json");
    if(!resultat.ok){
        throw new Error("Erreur HTTP : " + resultat.status);
    }
const data = await resultat.json();
plants = data.plants;
let totaslPlant = document.getElementById("total-plants");
let totalStock = document.getElementById("total-stock");
let totalValue = document.getElementById("total-value");
let typePlant = plants.length;
totaslPlant.textContent=typePlant;

let stock = plants.reduce((acc,plant)=>{
    return acc + plant.quantity;
},0)
totalStock.textContent = stock;

let value  = plants.reduce((acc,plant)=>{
    return  acc +(plant.quantity * plant.price)
},0)
totalValue.textContent = value;
afficherPlant();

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
let erreurNom = document.createElement("p");

let  NomScientifique = document.createElement("label");

NomScientifique.textContent = "Nom scientifique";
 let input2 = document.createElement("input");
input2.placeholder = "Ex : Lavandula angustifolia";
let erreurNomScientifique = document.createElement("p");

 let category = document.createElement("label");
 category.textContent = "Catégorie";
let SelectCategorie = document.createElement("select");
let Catégories = [
    "",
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
   let erreurCategorie = document.createElement("p");

let exposition = document.createElement("label");
    exposition.textContent = "Exposition";

    let SelectExposition = document.createElement("select");

    let expositions = ["","Plein soleil", "Mi-ombre", "Ombre"];
       expositions.forEach((exp) => {
        let option = document.createElement("option");
        option.value = exp;
        option.textContent = exp;
        SelectExposition.appendChild(option);
    });
        let erreurExposition = document.createElement("p");
        let arrosage = document.createElement("label");
    arrosage.textContent = "Arrosage";

    let SelectArrosage = document.createElement("select");

    let arrosages = [ "","Faible", "Modéré", "Fréquent"];
    arrosages.forEach((arr)=> {
        let option = document.createElement("option");
        option.value = arr;
        option.textContent = arr;
        SelectArrosage.appendChild(option)
    })

    let erreurArrosage = document.createElement("p");
        let quantity = document.createElement("label");
    quantity.textContent = "Quantité";
let input3 = document.createElement("input");
 input3.type = "number";
 input3.placeholder = "Ex : 20";
  let erreurQuantite = document.createElement("p");
 let price = document.createElement("label");
price.textContent = "Prix (DH)";

let input4 = document.createElement("input");
input4.type = "number";
input4.placeholder = "Ex : 35";
   let erreurPrix = document.createElement("p");
   let image = document.createElement("label");
    image.textContent = "URL de l'image";
  let input5 = document.createElement("input");
    input5.type = "url";
    input5.placeholder = "https://exemple.com/plante.jpg";
    let erreurImage = document.createElement("p");
     let btnAjouter = document.createElement("button");
    btnAjouter.type = "submit";
    btnAjouter.textContent = "Ajouter";
     form.appendChild(title);
    form.appendChild(nom);
    
    form.appendChild(input1);
    form.appendChild(erreurNom);
    form.appendChild(NomScientifique);
    form.appendChild(input2);
    form.appendChild(erreurNomScientifique);
    form.appendChild(category);
    form.appendChild(SelectCategorie);
    form.appendChild(erreurCategorie);
    form.appendChild(exposition);
    form.appendChild(SelectExposition);
form.appendChild(erreurExposition);

    form.appendChild(arrosage);
    form.appendChild(SelectArrosage);
      form.appendChild(erreurArrosage);
    form.appendChild(quantity);
    form.appendChild(input3);
      form.appendChild(erreurQuantite);
    form.appendChild(price);
    form.appendChild(input4);
     form.appendChild(erreurPrix);
    form.appendChild(image);
    form.appendChild(input5);
        form.appendChild(erreurImage);
    form.appendChild(btnAjouter);
    section.appendChild(form);
    form.addEventListener("submit",(event)=>{
event.preventDefault();
if(input1.value.trim()  === "" || input2.value.trim() === "" || input3.value.trim() === "" || input4.value.trim() === "" || SelectCategorie.value === "" ||
    SelectArrosage.value === ""  ){
    erreurNom.textContent = "Nom invalide";
    erreurNom.classList.add("NomInvalide")
    erreurNomScientifique.textContent = "Nom scientifique invalide";
    return;
}
if(regexNom.test (input1.value) === false ){
    input1.classList.add("invalide")
     erreurNomScientifique.textContent = "";
   return;

}

input1.classList.remove("invalide")
  if(regexNomScintifique.test(input2.value) === false){
         input2.classList.add("invalide")
 return;  
}
input2.classList.remove("invalide")
    
let nomPlante = input1.value;

let nomScientifique = input2.value;
let categorie = SelectCategorie.value;
let exposition = SelectExposition.value;
let arrosage = SelectArrosage.value;
let quantite = Number(input3.value);
let prix = Number(input4.value);
let image = input5.value;

 
 let nouvellePlant = {
    id: Date.now(),
    name : nomPlante ,
    scientificName : nomScientifique , 
    category: categorie,
    exposition: exposition,
    watering: arrosage,
    quantity: quantite,
    price: prix,
    image: image 

 };
 plants.push(nouvellePlant)
 afficherPlant();
 form.reset();
})
 })
//  on utilise pas if parce que filtre return true ou false 
let inputRecherche = document.getElementById("search-plant");

inputRecherche.addEventListener("input", () => {
    let recherche = inputRecherche.value.trim().toLowerCase();

    let plantesFiltrer = plants.filter((p) => {
        return p.name.toLowerCase().includes(recherche) ||
            p.scientificName.toLowerCase().includes(recherche);
    });

    afficherPlant(plantesFiltrer);
});

        // plants = plants.filter((p)=>p.id !== plant.id);
        let filterCategory = document.getElementById("filter-category");
        filterCategory.addEventListener("change", () => {
           

  let select = plants.filter((p)=>{
    
           return  filterCategory.value === ""||p.category === filterCategory.value;
        });
    afficherPlant(select);
//     console.log(filterCategory.value);
// console.log(plants.map((p) => p.category));
});


    