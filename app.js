function affichage(nom, filiere, age, sexe) {
    console.log(`${nom} suit la filiere ${filiere}`)
    
    if (sexe === "M") {
        if (age >= 18) {
            console.log("Il est majeur (" + age + " ans )")
        } else {
            console.log("Il est encore mineur (" + age + " ans )")
        }
    } else {
        if (age >= 18) {
            console.log("Elle est majeure (" + age + " ans )")
        } else {
            console.log("Elle est encore mineure (" + age + " ans )")
        }
    }
}

affichage("Said", "INFO", 19, "F");
affichage("Said", "INFO", 19, "M");