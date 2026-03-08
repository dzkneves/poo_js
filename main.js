function Animal(nome) {
    this.nome = nome;
    this.falar = function() {
        console.log(this.nome + ' faz barulho.');
    };
}

function Cachorro(nome, raca, peso) {
    Animal.call(this, nome);
    this.raca = raca;
    this.peso = peso;
}

function Gato(nome, raca, peso) {
    Animal.call(this, nome);
    this.raca = raca;
    this.peso = peso;
}

const cachorro1 = new Cachorro('Rex', 'Labrador', 30);
const gato1 = new Gato('Mia', 'Caramelo', 5);
const animal1 = new Animal('Ruffus');

console.log(cachorro1); // Rex
console.log(gato1); // Mia
console.log(animal1); // Ruffus