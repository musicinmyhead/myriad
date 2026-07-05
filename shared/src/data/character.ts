import { MyriadStats, MyriadStatsDND } from "./stats";
import { MyriadTTRPGSystem } from "./ttrpg-systems";
export interface MyriadCharacter {
  id: string;
  name: string;
  player: string;
  stats: MyriadStats;
  ttrpg_system: MyriadTTRPGSystem;
}
export interface MyriadDNDCharacter extends MyriadCharacter {
  stats: MyriadStatsDND;
}