// Nome do arquivo: MatheusMorcegoADO1.ts
// 1. Definição da classe
var Morcego = /** @class */ (function () {
  // 4. Construtor que recebe o nome do animal
  function Morcego(nome) {
    this.nome = nome;
    this.corPelo = "preto"; // Propriedade do morcego
    this.tamanhoAsaCm = 35; // Propriedade do morcego
  }
  // 5. Métodos do animal
  Morcego.prototype.voar = function () {
    console.log(
      "".concat(
        this.nome,
        " est\u00E1 voando no escuro, usando ecolocaliza\u00E7\u00E3o."
      )
    );
  };
  Morcego.prototype.dormirDeCabecaParaBaixo = function () {
    console.log(
      "".concat(
        this.nome,
        " est\u00E1 pendurado de cabe\u00E7a para baixo, dormindo tranquilamente."
      )
    );
  };
  return Morcego;
})();
// 6. Instanciando dois objetos da classe
var morcego1 = new Morcego("Matheus Magalhães");
var morcego2 = new Morcego("Felipe Anderson");
// 7. Exibindo o nome dos animais criados
console.log("Nome do primeiro morcego:", morcego1.nome);
console.log("Nome do segundo morcego:", morcego2.nome);
// Você pode chamar os métodos para ver as ações
morcego1.voar();
morcego2.dormirDeCabecaParaBaixo();
