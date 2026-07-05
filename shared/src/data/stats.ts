export interface MyriadStats {};
export interface MyriadStatsDND extends MyriadStats {
  strength: number;
  dexterity: number;
  constitution: number;
  intelligence: number;
  wisdom: number;
  charisma: number;
};
export interface MyriadStatsDaggerheart extends MyriadStats {}
export interface MyriadStatsPathFinder extends MyriadStats {}
export interface MyriadStatsVampire extends MyriadStats {}
export interface MyriadStatsCyberpunk extends MyriadStats {}