// src/instructionSet.ts

import { OpCode } from "./consts";

export const CycleCost: Record<number, number> = {
   [OpCode.NOP]: 1,
   [OpCode.MOV]: 2,
   [OpCode.ADD]: 2,
   [OpCode.SUB]: 2,
   [OpCode.CMP]: 2,
   [OpCode.JMP]: 3,
   [OpCode.IN]: 4,
   [OpCode.OUT]: 4,
   [OpCode.HLT]: 1
};