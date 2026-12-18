export type ClanBadgeStats = {
    id: number;
    name: string;
    air?: number;
    dr?: number;
    source?: string;
    ccr?: number;
    cci?: number;
    dodge?: number;
    punch?: number;
    block? : number;
}


export const ClanBadgeData : ClanBadgeStats[] = [
    {id: 1, name: "Akimichi", dodge: 2},
    {id: 2, name: "Inuzuka", punch: 2},
    {id: 3, name: "Hyuga", block: 2},
    {id: 4, name: "Christmas", dr: 3},
    {id: 5, name: "Turkey", dr: 5},
    {id: 6, name: "Senju", dr: 2},
    {id: 7, name: "Uchiha", dr: 2},
    {id: 8, name: "Uzumaki", dr: 2},
    {id: 9, name: "Zero maiso", dr: 2},
    {id: 10, name: "Nando", dr: 2},
    {id: 11, name: "San", dr: 2},
    {id: 12, name: "Hamura", dr: 2},
    {id: 13, name: "Nara", dr: 2},
    {id: 14, name: "Hyuga", dr: 2},
    {id: 15, name: "Yamanaka", dr: 2},
    {id: 16, name: "Sarutobi", dr: 2},
    {id: 17, name: "Impure World", dr: 2},
    {id: 18, name: "Six Path", dr: 2},
    {id: 19, name: "Susanoo", dr: 2},
    {id: 20, name: "Lotus", dr: 2},
    {id: 21, name: "Pumpkin", air: 3},
    {id: 22, name: "Sora no chin", air: 2},
    {id: 23, name: "Hokuto", air: 2},
    {id: 24, name: "Hisui", air: 2},
    {id: 25, name: "Haruno", air: 2},
    {id: 26, name: "Sakumo", air: 2},
    {id: 27, name: "Crescent Moon", air: 2},
    {id: 28, name: "Aburame", air: 2},
    {id: 29, name: "Otsutsuki", air: 2},
    {id: 30, name: "Sage", air: 2},
    {id: 31, name: "Cursed Mark", air: 2},
    {id: 32, name: "Akatsuki", air: 2}, 
    {id: 33, name: "Indra", cci: 2},
    {id: 34, name: "Hermit", cci: 2},
    {id: 35, name: "Asura", ccr: 2},
    {id: 36, name: "Oracle", ccr: 2},
]

export const HaloData : ClanBadgeStats[] = [
    {id: 1, name: "Stage 1", air: 1},
    {id: 2, name: "Stage 2", air: 1},
    {id: 3, name: "Stage 3", air: 2},
    {id: 4, name: "Stage 4", air: 2},
    {id: 5, name: "Stage 5", air: 2},
    {id: 6, name: "Stage 6", air: 2},
    {id: 7, name: "Stage 7", air: 2},
    {id: 8, name: "Stage 8", air: 2},
    {id: 9, name: "Stage 9", air: 2},
    {id: 10, name: "Stage 10", air: 2},
    {id: 11, name: "Christmas", dr: 8},
    {id: 12, name: "Sakura", air: 8},
    {id: 13, name: "Nightmare", air: 5},
    {id: 14, name: "Eight Diagrams", dr: 5},
    {id: 15, name: "Naraku Contract", dr: 5},
    {id: 16, name: "Dreaming Halo", air: 5},
    {id: 17, name: "Halloween halo", dr: 8},
    {id: 18, name: "Summer Limited Halo [ATK]", dr: 6},
    {id: 19, name: "Summer Limited Halo [DEF]", air: 6},
    {id: 20, name: "Trick or Treat Limited Halo [ATK]", dr: 6},
    {id: 21, name: "Trick or Treat Limited Halo [DEF]", air: 6},
    {id: 22, name: "Global Arena", air: 2},
    {id: 23, name: "Izanami", dr: 5},
    {id: 24, name: "Flower Pupil", cci: 2},
    {id: 25, name: "Golden Binding", cci: 2},
    {id: 26, name: "Spring Dream", cci: 2},
    {id: 27, name: "Mirror Rotation", ccr: 2},
    {id: 28, name: "Mandala's Art", ccr: 2},
    {id: 29, name: "Naruku's Art", ccr: 2},
]