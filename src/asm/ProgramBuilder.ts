import { OpCode } from '../vm/consts';

export class ProgramBuilder {
   private code: number[] = [];
   private labels = new Map<string, number>();
   private pending: { index: number; label: string }[] = [];

   private emit(op: OpCode, a = 0, b = 0) {
      this.code.push(op, a, b);
   }

   label(name: string) {
      this.labels.set(name, this.code.length);
      return this;
   }

   mov(reg: number, val: number) { this.emit(OpCode.MOV_REG_IMM, reg, val); return this; }
   add(a: number, b: number) { this.emit(OpCode.ADD_REG_REG, a, b); return this; }
   cmp(a: number, b: number) { this.emit(OpCode.CMP_REG_REG, a, b); return this; }
   jne(label: string) {
      this.pending.push({ index: this.code.length + 1, label });
      this.emit(OpCode.JNE, 0, 0);
      return this;
   }
   jmp(label: string) {
      this.pending.push({ index: this.code.length + 1, label });
      this.emit(OpCode.JMP, 0, 0);
      return this;
   }
   hlt() { this.emit(OpCode.HLT); return this; }

   build(): Uint16Array {
      for (const p of this.pending) {
         const addr = this.labels.get(p.label);
         if (addr === undefined) throw new Error(`Label não encontrada: ${p.label}`);
         this.code[p.index] = addr;
      }
      return Uint16Array.from(this.code);
   }

   out(regPort: number, regValue: number) {
      this.emit(OpCode.OUT, regPort, regValue);
      return this;
   }

   in(regDest: number, regPort: number) {
      this.emit(OpCode.IN, regDest, regPort);
      return this;
   }
}