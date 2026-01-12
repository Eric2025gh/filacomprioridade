# 🏥 Fila de Atendimento com Prioridade

**Aluno:** Eric Vinícius dos Santos Oliveira  
**Curso:** Análise e Desenvolvimento de Sistemas (ADS)  
**Módulo:** Segundo Módulo  

---

## 📌 Descrição

Este projeto implementa um sistema de **fila de atendimento com prioridade** utilizando **TypeScript**. Ele simula o funcionamento de filas de hospitais, clínicas ou serviços de atendimento, onde os pacientes são atendidos de acordo com o **nível de urgência**, e não apenas pela ordem de chegada.

---

## 🎯 Objetivo

Criar uma estrutura capaz de:
- Registrar pacientes em uma fila
- Definir o nível de prioridade de cada paciente
- Garantir que os pacientes mais urgentes sejam atendidos primeiro

---

## 🧩 Estrutura do Sistema

O sistema é formado por duas classes principais:

### 👤 Paciente  
Representa uma pessoa que aguarda atendimento.  
Cada paciente possui:
- **nome**
- **prioridade** (de 1 a 5)

Quanto maior o número da prioridade, maior a urgência do atendimento.

---

### 📋 FilaComPrioridade  
Responsável por gerenciar os pacientes.  
Ela controla:
- A lista de pacientes
- O limite máximo de pessoas na fila

---

## ⚙️ Funcionalidades

O sistema permite:

- ➕ Adicionar pacientes  
- 📏 Verificar o tamanho da fila  
- 🚫 Saber se a fila está cheia ou vazia  
- 📜 Listar pacientes  
- ⏭️ Ver quem será o próximo atendido  
- 🩺 Atender o paciente mais urgente  
- 🗑️ Esvaziar a fila  

---

## 🏆 Regra de Prioridade

| Prioridade | Significado |
|------------|-------------|
| 1 | Pouco urgente |
| 2 | Baixa |
| 3 | Média |
| 4 | Alta |
| 5 | Emergência |

O sistema sempre escolhe o paciente com **maior prioridade** para atendimento.

---

## 🧠 Funcionamento

Quando o sistema precisa definir quem será atendido, ele percorre todos os pacientes da fila e compara suas prioridades. O paciente com o maior valor é selecionado e, ao ser atendido, é removido da fila.

---

## 📚 Conclusão

Este projeto demonstra, de forma prática, como aplicar **Programação Orientada a Objetos em TypeScript** para resolver um problema real de organização de atendimento por prioridade. Ele pode ser facilmente adaptado para hospitais, clínicas ou qualquer sistema que exija controle de urgência.
