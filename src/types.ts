interface Arcanum{
    transition: string;
    position: string;
    level: number;
}

interface Bloodlines{
    dust: number;
    boil: number;
    tenseigan: number;
    jogan: number;
    cloningEye: number;
    whiteEye: number;
    blaze: number;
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
    bloodline: Bloodlines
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