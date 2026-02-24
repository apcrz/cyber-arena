// src/index.ts
import { RobotVM } from './vm/RobotVM';
import { ProgramBuilder } from './asm/ProgramBuilder';
import { Register, OpCode } from './vm/consts';
import { DebugIO } from './hardware/DebugIO';

const program = new ProgramBuilder()
   .mov(Register.AX, 0)           // AX = 0 (Contador)
   .mov(Register.BX, 10)          // BX = 10 (Limite)
   .label("loop")
   .add(Register.AX, 1)           // AX++ (Ops, nota abaixo sobre o ADD)
   .mov(Register.CX, Register.AX) // Copia para CX para simular uso de regs
   .out(Register.CX, Register.AX) // OUT Port[CX], Val[AX]
   .cmp(Register.AX, Register.BX) // AX == BX?
   .jne("loop")                   // Se não, volta pro label "loop"
   .hlt()
   .build();

const vm = new RobotVM(new DebugIO());
vm.load(program);

console.log("Iniciando execução...");
while (!vm.halted) {
   vm.tick(1); // Rodando um por um para ver a mágica
}

console.log("Execução finalizada.");
console.log("Registradores:", vm.registers);
console.log("Ciclos totais:", vm.totalCycles);
if (vm.error) console.error("Erro da CPU:", vm.error);