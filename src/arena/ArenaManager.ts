// src/arena/ArenaManager.ts

import { RobotVM } from "../vm/RobotVM";

export class ArenaManager {

   robots: RobotVM[] = [];

   add(robot: RobotVM) {
      this.robots.push(robot);
   }

   tick() {
      for (const r of this.robots) {
         if (!r.halted) {
            r.tick(10);
         }
      }
   }
}