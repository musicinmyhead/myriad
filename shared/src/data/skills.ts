import { MyriadStatsDND } from "./stats";
import { MyriadTTRPGSystem } from "./ttrpg-systems";

export interface MyriadSkill {
  id: string;
  name: string;
  system: MyriadTTRPGSystem;
}

export interface MyriadSkillDND extends MyriadSkill {
  base_stat: keyof MyriadStatsDND;
}