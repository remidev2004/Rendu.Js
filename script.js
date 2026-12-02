console.log ("Juste prix prêt !");

prompt ("Ton prénom ?");
alert ("Bienvenue Billy ! Trouve le prix entre 1 et 100.");

const rightPrice = Math.ceil(Math.random() * 100);
console.log(rightPrice);

let proposedPrice = Number(prompt("Ton prix ? (entre 1 et 100)"));

console.log(proposedPrice);

if (rightPrice > proposedPrice ) {
    alert("C'est plus !");
}
if (rightPrice < proposedPrice ) {
    alert("C'est moins !");
} else {
    alert("C'est trouvé !");
}
while (proposedPrice = 0) {
    
}