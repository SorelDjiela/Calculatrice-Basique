// une calculatrice contient :ecran,touches,cadre

// levent keydown -> key    code
// lattribut data key de la balise button permet de mettre le keycode de chaque toucheb du clavier
// et pour recuperer la valeur de la touche en tape elt.dataset.nomdu dataset

// recuperer les valeurs des touches via le DOM
// const touches=[...document.querySelectorAll('.bouton')] //on obtient une nodeList
//   console.log(touches)
//     const touches=document.getElementsByTagName('button')
// console.log(touches)

// console.log(touches[0])
// console.log(list_des_valeurs)
// const tab=[2,3,4,5,6,7,8,9]
// const tabdouble=tab.map(elt=>elt*3)
// console.log(tab)
// console.log(tabdouble)
//--------------------------------



/* 2e approche*/

//let calcoAllume=false

//recuperer les infos dun html
function recupereValeur(valeur) {
  const valeurRecupere = document.getElementById("ecran")
  valeurRecupere.value += valeur

  // if (calcoAllume==true) {
  //   
  //   // if (display.innerText=="") {
  //   //   //display.innerText=value
  //   // } else {
  //   //   display.innerText+=value
  //   // }
  //   
  // }
}
//allumer
// function allumage(etat) {
//   var calco=document.getElementById('ecran')
//     if(etat){
//       calco.style.display='block'
//       calco.style.backgroundColor='#fff'

//       document.body.style.backgroundColor='#007BFF'
//       calcoAllume=true
//       clear()
//     }else{
//       calco.style.display='none'
//       document.body.style.backgroundColor='black'
//       calcoAllume=false    
//     }

// }

//fonction pour effacer l'ecran



function allumer() {
  document.getElementById("ecran").value = " ";
  document.getElementById("ecran").style.backgroundColor = 'rgb(87, 136, 87)'
}
function eteindre() {
  document.getElementById("ecran").value = " "
  document.getElementById("ecran").style.backgroundColor = 'rgba(23,45,67,89)'
}
//calculer loperation
function calcule() {
  const contenu = document.getElementById("ecran")
  try {
    contenu.value = eval(contenu.value)
  } catch (error) {
    contenu.value = "ERREUR !"
  }

}
function ClearValue() {
  document.getElementById("ecran").value=""; 
}


// var interactions=document.querySelectorAll('.bouton').forEach(button => { // Pour les interactions souris button.addEventListener('mousedown', () => { button.classList.add('active'); }); button.addEventListener('mouseup', () => { button.classList.remove('active'); }); button.addEventListener('mouseleave', () => { button.classList.remove('active'); }); // Pour les écrans tactiles button.addEventListener('touchstart', (e) => { e.preventDefault(); button.classList.add('active'); }); button.addEventListener('touchend', () => { button.classList.remove('active'); }); });