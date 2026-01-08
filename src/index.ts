import {FilaComPrioridade} from "./filaComPrioridade"
import {Paciente} from "./paciente"

  let x: FilaComPrioridade;
  x = new FilaComPrioridade(10);
  x.adicionarPaciente("roberto",1);
  x.adicionarPaciente("mario",4);
  x.adicionarPaciente("priscila",2);
  x.adicionarPaciente("junior",2);
  x.adicionarPaciente("mauro",5);
