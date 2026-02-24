// src/vm/consts.ts

export const MEM_SIZE = 1024;
export const STACK_SIZE = 64;

export enum Register {
   AX = 0,
   BX,
   CX,
   DX,
   EX,
   FX,
   IP,
   SP,
   FLAGS,
   COUNT
}

export enum Flag {
   ZERO = 1 << 0,
   GREATER = 1 << 1,
   LESS = 1 << 2,
}

export enum OpCode {
   NOP = 0,
   ADD_REG_REG,
   MOV_REG_IMM,
   MOV_REG_REG,
   CMP_REG_REG,
   MOV,
   IN,
   OUT,
   ADD,
   SUB,
   CMP,
   JMP,
   JE,
   JNE,
   PUSH,
   POP,
   HLT
}

