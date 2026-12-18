export interface Arcanum{
    transition: string;
    position: string;
    level: number;
}

// interface ClanBadgeStats{
//     id: number;
//     name: string;
//     air?: number;
//     dr?: number;
//     source?: string;
//     ccr?: number;
//     cci?: number;
//     dodge?: number;
//     punch?: number;
//     block? : number;
// }

export interface Title{
    id: number;
    air?: number;
    dr?: number;
    punch?: number;   
    cc?: number;
    def?: number;
    hp?: number;
}

export interface Bloodlines{
    dust: number;
    boil: number;
    defBL: number;
    speedBL: number;
    blaze: number;
}

export interface Wings{
    rank: number;
    level: number;
}

// interface Pets{
//     pet1: Pet;
//     pet2: Pet;
//     pet3: Pet;
//     pet4: Pet;
//     pet5: Pet;
// }

// interface Pet {
//     attack?: number;
//     defense?: number;
//     speed?: number;
//     hp?: number;
//     level?:number;
//     skills?: PetSkills;
// }

interface PetSkills{
    skill1?:PetSkill;
    skill2?: PetSkill;
    skill3?: PetSkill;
    skill4?: PetSkill;
}

interface PetSkill{
    tier: number;
    stat: string;
    value: number;
}

export interface SaintsRoad{
    aid: boolean;
    air: boolean;
    dr: boolean;
    str_atk:boolean;
    phy_atk: boolean;
    speed:boolean;
    str_def: boolean;
    phy_def: boolean;
    hp:boolean;
}

export interface BaseLevels{
    chakraPractice: number;
    ninjaRank: string;
    arcanum: Arcanum;
    wing: Wings;
    titleId: number;
    SR: SaintsRoad;
    bloodline: Bloodlines;
    petSkills: PetSkills;
    badges: number[];
    halos: number[];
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