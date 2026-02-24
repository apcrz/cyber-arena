// src/hardware/DebugIO.ts

import { IOBus } from "../vm/io";

export class DebugIO implements IOBus {

   read(port: number) {
      console.log("[READ]", port);
      return 0;
   }

   write(port: number, value: number) {
      console.log("[WRITE]", port, value);
   }
}