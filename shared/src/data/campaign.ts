export interface MyriadCampaign {
  id: string;
  game_master: string; // MyriadPlayer.id reference
  players: string[]; // MyriadPlayer.id references
  characters: string[]; // MyriadCharacter.id references
}