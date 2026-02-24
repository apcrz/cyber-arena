# 🤖 CyberArena: ATRobots Revival

**O renascimento de um clássico**

Uma maquina virtual de 16-bit, escrita em TypeScript, projetada especificamente para simulação de combates entre robôs programados por usuários baseadas em inteligencia artifical própria. Inspirada no clássico jogo de robôs de batalha, ATRobots, esta plataforma moderna traz a emoção das batalhas de robôs para a era digital.

## 🚀 O Projeto
O **CyberArena** é um remake moderno do lendário ATRobots. O objetivo é criar um ambiente de execução determinístico, onde múltiplos robôs (VMs independentes) podem competir entre si em batalhas programadas por usuários, utilizando sensores de radar, canhões e lógica de movimento, tudo controlado por código assembly customizado.

## 🧠 Arquitetura da VM (RobotVM)
A `RobotVM` simula um processador de 16 bits com as seguintes especificações:
- **Memória**: 1024 palavras (words) de 16 bits (2KB total);
- **Registradores**: 9 registradores de uso geral (`AX` a `FX`, `FP`, `IP`, `SP`, `FLAGS`)
- **Stack**: Espaço dedicado para sub-rotinas e manipulação de dados;
- **I/O BUS**: Sistema de portas para comunicação com hardware virtual externo (sensores, canhões, etc.);
- **Instruções**: Conjunto de instruções de tamanho fixo (3 words) para execução previsível  balanceada

---

## 🛠️ Stack técnica
- **Linguagem**: TypeScript;
- **Ambiente de Execução**: Node.js (v24+);
- **Ferramentas**: `tsx` para execução, `Vitest` para testes unitários;
- **Engine**: Arquitetura orientada a ciclos (Tick-based) para garantir execução determinística e balanceada.

## 💻 Exemplo de Código (Assembler Fluent API)
```typescript
const program = new ProgramBuilder()
   .mov(Register.AX, 0)           // Inicializa contador
   .mov(Register.BX, 10)          // Define limite de iteração
   .label("loop")
   .add(Register.AX, 1)           // Incrementa contador
   .out(Register.AX, Register.AX) // Envia para porta de I/O
   .cmp(Register.AX, Register.BX) // Compara AX com BX
   .jne("loop")                   // Salta se não for igual
   .hlt()                         // Desliga o robô
   .build();
```

## 📋 Especificações Técnicas

**Registradores**:

Nome | Função
--- | ---
AX - FX | Registrador de uso geral
IP | Instruction Pointer (Ponteiro de execução)
SP | Stack Pointer (Ponteiro de pilha)
FLAGS | Flags de estado (Zero, Greater, Less)

**Flags de controle**
- **Zero (0x01)**: Ativa se o resultado da última operação foi zero.
- **Greater (0x02)**: Ativa se o primeiro operando foi maior que o segundo.
- **Less (0x04)**: Ativa se o primeiro operando foi menor que o segundo.

## 🗺️ Roadmap de Desenvolvimento
- [x] Core da VM (CPU, Memória, Registradores).
- [x] ProgramBuilder com suporte a Labels.
- [x] Sistema de I/O básico.
- [ ] Implementação de Radar e Sensores de Proximidade.
- [ ] Implementação de Canhão e Sistema de Dano.
- [ ] Interface Gráfica para visualização da Arena.
- [ ] Testes unitários abrangentes para garantir estabilidade e performance.
