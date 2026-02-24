// src/vm/RobotVM.ts

import { MEM_SIZE, Register, Flag } from './consts';
import { OpCode } from '../vm/consts';
import { CPUError } from './cpuError';
import { IOBus, NullIO } from './io';

export class RobotVM {
   public registers = new Uint16Array(Register.COUNT);
   public memory = new Uint16Array(MEM_SIZE);
   public halted = false;
   public error?: CPUError;
   public totalCycles = 0;
   // private io: IOBus;

   constructor(private io: IOBus = new NullIO()) {
      this.reset();
   }

   reset() {
      this.registers.fill(0);
      this.memory.fill(0);
      this.registers[Register.SP] = MEM_SIZE - 1;
      this.halted = false;
      this.error = undefined;
      this.totalCycles = 0;
   }
   load(program: Uint16Array) {
      this.memory.set(program, 0);
      this.registers[Register.IP] = 0;
   }

   private readMem(addr: number): number {
      if (addr < 0 || addr >= MEM_SIZE) return 0;
      return this.memory[addr];
   }

   private writeReg(reg: number, val: number) {
      if (reg < 0 || reg >= Register.COUNT) {
         return this.fail(CPUError.INVALID_REGISTER);
      }
      this.registers[reg] = val & 0xFFFF;
   }

   private fail(err: CPUError) {
      this.error = err;
      this.halted = true;
   }

   public signalFault(error: CPUError) {
      this.fail(error);
   }
   
   private setFlag(flag: Flag, state: boolean) {
      if (state)
         this.registers[Register.FLAGS] |= flag;
      else
         this.registers[Register.FLAGS] &= ~flag;
   }

   private updateCompareFlags(a: number, b: number) {
      const r = a - b;
      let flags = 0;
      if (r === 0) flags |= Flag.ZERO;
      if (r > 0) flags |= Flag.GREATER;
      if (r < 0) flags |= Flag.LESS;
      this.registers[Register.FLAGS] = flags;
   }
   private flag(flag: Flag) {
      return (this.registers[Register.FLAGS] & flag) !== 0;
   }

   tick(maxCycles = 1): void {

      let cycles = 0;

      while (!this.halted && cycles < maxCycles) {

         const ip = this.registers[Register.IP];
         if (ip >= MEM_SIZE) return this.fail(CPUError.INVALID_MEMORY);

         const opcode = this.memory[ip] as OpCode;
         const a = this.readMem(ip + 1);
         const b = this.readMem(ip + 2);

         let nextIP = ip + 3;

         switch (opcode) {

            case OpCode.NOP:
               cycles += 1;
               break;

            case OpCode.MOV_REG_IMM:
               this.registers[a] = b;
               cycles += 2;
               break;

            case OpCode.ADD_REG_REG:
               this.registers[a] += this.registers[b];
               cycles += 2;
               break;

            case OpCode.CMP_REG_REG:
               this.updateCompareFlags(
                  this.registers[a],
                  this.registers[b]
               );
               cycles += 2;
               break;

            case OpCode.JMP:
               nextIP = a;
               cycles += 1;
               break;

            case OpCode.JE:
               if (this.flag(Flag.ZERO))
                  nextIP = a;
               cycles += 1;
               break;

            case OpCode.JNE:
               if (!this.flag(Flag.ZERO))
                  nextIP = a;
               cycles += 1;
               break;

            case OpCode.OUT:
               this.io.write(
                  this.registers[a],
                  this.registers[b]
               );
               cycles += 4;
               break;

            case OpCode.IN:
               this.registers[a] =
                  this.io.read(this.registers[b]);
               cycles += 4;
               break;

            case OpCode.HLT:
               this.halted = true;
               cycles += 1;
               break;

            default:
               this.fail(CPUError.INVALID_OPCODE);
               cycles += 1;
         }

         this.registers[Register.IP] = nextIP;
      }
   }
}