import { MyriadPlayerSettings } from "./player-settings";

export interface MyriadPlayer {
  id: string;
  username: string;
  settings: MyriadPlayerSettings;
}