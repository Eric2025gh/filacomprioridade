"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.FilaComPrioridade = void 0;
const paciente_1 = require("./paciente");
class FilaComPrioridade {
    constructor(capacidadeMax) {
        this.pacientes = new Array();
        this.capacidadeMax = capacidadeMax;
    }
    tamanho() {
        return this.pacientes.length;
    }
    estaVazia() {
        if (this.tamanho() == 0) {
            return true;
        }
        else {
            return false;
        }
    }
    estaCheia() {
        if (this.tamanho() == this.capacidadeMax) {
            return true;
        }
        return false;
    }
    mostrarNomesPacientes() {
        let i;
        let text;
        text = `pacientes na fila de espera:\n\n`;
        for (i = 0; i < this.pacientes.length; i++) {
            text = text + `paciente ${i + 1}: ${this.pacientes[i].nome}\n`;
        }
        console.log(text);
    }
    atenderPacinte() {
        if (this.estaVazia()) {
            console.log("Não tem pacientes para serem atendidos");
        }
        else {
            let i;
            let escolhido = 0;
            for (i = 1; i < this.pacientes.length; i++) {
                if (this.pacientes[escolhido].prioridade < this.pacientes[i].prioridade) {
                    escolhido = i;
                }
            }
            console.log(`O primeiro paciente da fila é o ${this.pacientes[escolhido].nome}`);
            this.pacientes.splice(escolhido, 1); // splice não está funcionando
        }
    }
    adicionarPaciente(nomePaciente, prioridade) {
        if (this.estaCheia()) {
            console.log("O número máximo de paciente foi excedido, aguarde até a saida de pacientes");
        }
        else {
            let paciente;
            this.pacientes.push(new paciente_1.Paciente(nomePaciente, prioridade));
        }
    }
    proxPaciente() {
        if (this.estaVazia()) {
            return "Não tem pacientes para serem atendidos";
        }
        else {
            let i;
            let escolhido = 0;
            for (i = 1; i < this.pacientes.length; i++) {
                if (this.pacientes[escolhido].prioridade < this.pacientes[i].prioridade) {
                    escolhido = i;
                }
            }
            return this.pacientes[escolhido].nome;
        }
    }
    esvaziarFila() {
        this.pacientes.splice(0, this.tamanho());
        console.log("A fila foi esvaziada!");
    }
}
exports.FilaComPrioridade = FilaComPrioridade;
