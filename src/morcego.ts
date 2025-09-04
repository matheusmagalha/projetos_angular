// Nome do arquivo: MatheusMorcegoADO1.ts

// 1. Definição da classe
class Morcego {
  // 3. Propriedades da classe
  nome: string;
  corPelo: string;
  tamanhoAsaCm: number;

  // 4. Construtor que recebe o nome do animal
  constructor(nome: string) {
    this.nome = nome;
    this.corPelo = "preto"; // Propriedade do morcego
    this.tamanhoAsaCm = 35; // Propriedade do morcego
  }

  // 5. Métodos do animal
  voar(): void {
    console.log(`${this.nome} está voando no escuro, usando ecolocalização.`);
  }

  dormirDeCabecaParaBaixo(): void {
    console.log(
      `${this.nome} está pendurado de cabeça para baixo, dormindo tranquilamente.`
    );
  }
}

// 6. Instanciando dois objetos da classe
const morcego1 = new Morcego("Batman");
const morcego2 = new Morcego("Dracula");

// 7. Exibindo o nome dos animais criados
console.log("Nome do primeiro morcego:", morcego1.nome);
console.log("Nome do segundo morcego:", morcego2.nome);

// Você pode chamar os métodos para ver as ações
morcego1.voar();
morcego2.dormirDeCabecaParaBaixo();
