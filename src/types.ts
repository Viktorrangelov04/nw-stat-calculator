interface Arcanum{
    transition: string;
    position: string;
    level: number;
}

export interface BaseLevels{
    chakraPractice: number;
    ninjaRank: string;
    arcanum: Arcanum;
    wingsRank: number;
    wingsLevel: number;
    airTitle: number;
    drTitle: number;
    airSR: boolean;
    drSR: boolean;
}

export interface VgLevels{

}
export interface AssLevels{
    
}

export interface SuppLevels{
    
}

export interface Account{
    version: number;
    base: BaseLevels;
}