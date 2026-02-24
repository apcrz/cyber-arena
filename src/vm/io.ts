// src/vm/io.ts

export interface IOBus {
   read(port: number): number;
   write(port: number, value: number): void;
}

export class NullIO implements IOBus {
   read(): number {
      return 0;
   }

   write(): void { }
}