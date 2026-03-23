"use strict";

class Boulangerie {
    constructor(nom) {
        this.nom = nom;
        this.employes = [];
        this.fabrications = {};
        this.ventes = {};

        console.log(`${nom} est une boulangerie`);
    }

    embaucher(employe) {
        this.employes.push(employe);
        employe.boulangerie = this;
        console.log(`${this.nom} embauche ${employe.nom}`);
    }

    enregistrerFabrication(employe, produit, quantite) {
        if (!this.fabrications[employe.nom]) {
            this.fabrications[employe.nom] = [];
        }

        this.fabrications[employe.nom].push({
            produit,
            quantite,
        });
    }

    enregistrerVente(employe, produit, quantite) {
        if (!this.ventes[employe.nom]) {
            this.ventes[employe.nom] = [];
        }

        this.ventes[employe.nom].push({
            produit,
            quantite,
        });
    }

    bilan() {
        console.log("BILAN");

        let totalFabrication = 0;
        let totalVentes = 0;

        for (let nom in this.fabrications) {
            console.log(`Fabrications de ${nom} :`);

            let total = 0;

            this.fabrications[nom].forEach(({ produit, quantite }) => {
                const cout = produit.prixRevient * quantite;
                total += cout;

                console.log(
                    `  ${quantite} ${produit.nom} x ${produit.prixRevient.toFixed(
                        2,
                    )} = ${cout.toFixed(2)}`,
                );
            });

            console.log(`  Total = ${total.toFixed(2)}`);
            totalFabrication += total;
        }

        for (let nom in this.ventes) {
            console.log(`Ventes de ${nom}`);

            let total = 0;

            this.ventes[nom].forEach(({ produit, quantite }) => {
                const gain = produit.prixVente * quantite;
                total += gain;

                console.log(
                    `  ${quantite} ${produit.nom} x ${produit.prixVente.toFixed(
                        2,
                    )} = ${gain.toFixed(2)}`,
                );
            });

            console.log(`  Total = ${total.toFixed(2)}`);
            totalVentes += total;
        }

        console.log("Totaux");
        console.log(`  Fabrications = ${totalFabrication.toFixed(2)}`);
        console.log(`  Ventes = ${totalVentes.toFixed(2)}`);
        console.log(
            `  Résultat = ${(totalVentes - totalFabrication).toFixed(2)}`,
        );
    }
}

class Employe {
    constructor(nom) {
        this.nom = nom;
        this.boulangerie = null;
    }
}

class Boulanger extends Employe {
    constructor(nom) {
        super(nom);
        console.log(`${nom} est un boulanger`);
    }

    fabriquer(produit, quantite) {
        console.log(`${this.nom} fabrique ${quantite} ${produit.nom}`);

        this.boulangerie.enregistrerFabrication(this, produit, quantite);
    }
}

class Patissier extends Boulanger {
    constructor(nom) {
        super(nom);
        console.log(`${nom} est aussi un pâtissier`);
    }

    fabriquer(produit, quantite) {
        if (produit instanceof Patisserie) {
            console.log(
                `En pâtisserie, ${this.nom} fabrique ${quantite} ${produit.nom}`,
            );
        } else {
            console.log(
                `En boulangerie, ${this.nom} fabrique ${quantite} ${produit.nom}`,
            );
        }

        this.boulangerie.enregistrerFabrication(this, produit, quantite);
    }
}

class Vendeuse extends Employe {
    constructor(nom) {
        super(nom);
        console.log(`${nom} est une vendeuse`);
    }

    vendre(produit, quantite) {
        console.log(`${this.nom} vend ${quantite} ${produit.nom}`);

        this.boulangerie.enregistrerVente(this, produit, quantite);
    }
}

class Produit {
    constructor(nom, prixRevient, prixVente) {
        this.nom = nom;
        this.prixRevient = prixRevient;
        this.prixVente = prixVente;

        console.log(
            `${nom} est un produit (${prixRevient.toFixed(2)}/${prixVente.toFixed(2)})`,
        );
    }
}

class Patisserie extends Produit {
    constructor(nom, prixRevient, prixVente, beurre) {
        super(nom, prixRevient, prixVente);
        this.beurre = beurre;

        if (beurre) {
            console.log(`${nom} est précisément une pâtisserie au beurre`);
        }
    }
}
