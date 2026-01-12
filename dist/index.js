"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const filaComPrioridade_1 = require("./filaComPrioridade");
// Cria uma fila com capacidade máxima de 5 pacientes
const fila = new filaComPrioridade_1.FilaComPrioridade(5);
console.log("=== TESTE 1: Fila vazia ===");
console.log("Fila está vazia?", fila.estaVazia());
console.log("Próximo paciente:", fila.proxPaciente());
console.log("--------------------------------\n");
console.log("=== TESTE 2: Adicionando pacientes ===");
fila.adicionarPaciente("Ana", 2);
fila.adicionarPaciente("Carlos", 5);
fila.adicionarPaciente("João", 3);
fila.adicionarPaciente("Maria", 4);
fila.adicionarPaciente("Pedro", 1);
fila.mostrarNomesPacientes();
console.log("Fila está cheia?", fila.estaCheia());
console.log("--------------------------------\n");
console.log("=== TESTE 3: Ver próximo paciente (maior prioridade) ===");
console.log("Próximo a ser atendido:", fila.proxPaciente());
console.log("--------------------------------\n");
console.log("=== TESTE 4: Atendendo pacientes ===");
fila.atenderPacinte(); // Deve atender Carlos (prioridade 5)
fila.mostrarNomesPacientes();
fila.atenderPacinte(); // Deve atender Maria (prioridade 4)
fila.mostrarNomesPacientes();
console.log("--------------------------------\n");
console.log("=== TESTE 5: Tentando adicionar paciente com fila cheia ===");
fila.adicionarPaciente("Lucas", 5);
fila.mostrarNomesPacientes();
console.log("--------------------------------\n");
console.log("=== TESTE 6: Esvaziando fila ===");
fila.esvaziarFila();
console.log("Fila está vazia?", fila.estaVazia());
fila.mostrarNomesPacientes();
console.log("--------------------------------\n");
console.log("=== TESTE 7: Tentando atender fila vazia ===");
fila.atenderPacinte();
