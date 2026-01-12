class Carta {
    constructor(nome, tipo, elixir) {
        this.nome = nome;
        this.tipo = tipo;
        this.elixir = elixir;
    }

    atacar() {
        let ataque = "";

        if (this.tipo.toLowerCase() === "mago") {
            ataque = "bola de fogo";
        } else if (this.tipo.toLowerCase() === "gigante") {
            ataque = "pancada";
        } else if (this.tipo.toLowerCase() === "arqueiro") {
            ataque = "flecha";
        } else if (this.tipo.toLowerCase() === "bárbaro") {
            ataque = "espada";
        } else {
            ataque = "ataque desconhecido";
        }

        console.log(`${this.nome} (${this.tipo}) atacou usando ${ataque}`);
    }
}

const carta1 = new Carta("Mago Elétrico", "Mago", 4);
const carta2 = new Carta("Gigante", "Gigante", 5);
const carta3 = new Carta("Arqueiros", "Arqueiro", 3);
const carta4 = new Carta("Bárbaro", "Bárbaro", 3);

carta1.atacar();
carta2.atacar();
carta3.atacar();
carta4.atacar(); 
