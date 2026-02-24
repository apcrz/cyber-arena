// src/vm/operand.ts

import { MEM_SIZE, Register } from "./consts";
import { RobotVM } from "./RobotVM";
import { CPUError } from "./cpuError";

export enum AddrMode {
   IMMEDIATE = 0,
   REGISTER,
   MEMORY,
   REG_PTR
}

export type Operand = {
   mode: AddrMode;
   value: number;
};

const validRegister = (r: number) => r >= 0 && r < Register.COUNT;
const validMemory = (m: number) => m >= 0 && m < MEM_SIZE;

export function readOperand(vm: RobotVM, op: Operand): number {

   switch (op.mode) {

      case AddrMode.IMMEDIATE:
         return op.value;

      case AddrMode.REGISTER:
         if (!validRegister(op.value)) {
            vm.signalFault(CPUError.INVALID_REGISTER);
            return 0;
         }
         return vm.registers[op.value];

      case AddrMode.MEMORY:
         if (!validMemory(op.value)) {
            vm.signalFault(CPUError.INVALID_MEMORY);
            return 0;
         }
         return vm.memory[op.value];

      case AddrMode.REG_PTR: {
         if (!validRegister(op.value)) {
            vm.signalFault(CPUError.INVALID_REGISTER);
            return 0;
         }
         const addr = vm.registers[op.value];
         if (!validMemory(addr)) {
            vm.signalFault(CPUError.INVALID_MEMORY);
            return 0;
         }
         return vm.memory[addr];
      }
   }

   vm.signalFault(CPUError.INVALID_OPERAND);
   return 0;
}

export function writeOperand(vm: RobotVM, op: Operand, val: number) {

   val &= 0xffff;

   switch (op.mode) {

      case AddrMode.REGISTER:
         vm.registers[op.value] = val;
         return;

      case AddrMode.MEMORY:
         vm.memory[op.value] = val;
         return;

      case AddrMode.REG_PTR:
         vm.memory[vm.registers[op.value]] = val;
         return;
   }

   vm.signalFault(CPUError.INVALID_OPERAND);
}