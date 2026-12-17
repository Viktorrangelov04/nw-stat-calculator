import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select";

import type { Account, BaseLevels } from "@/types";
import { StatInput } from "./StatInput";
import { ninjaRanks } from "@/data/NinjaRanks";
import { useMemo } from "react";
import { Label } from "./ui/label";
import { rankLevelStats } from "@/data/rankLevelStats";
import { arcanumData } from "@/data/arcanumData-2";
import { blazeStats, boilStats, defBLStats, dustStats, speedBLStats } from "@/data/bloodlineStats";

interface BaseProps {
    data: BaseLevels;
    setAccount: React.Dispatch<React.SetStateAction<Account>>;
}
export default function Base({ data, setAccount }: BaseProps) {
    const updateField = (path: string[], value: any) => {
        setAccount((prev) => {
            const updated = structuredClone(prev);
            let current: any = updated;

            for (let i = 0; i < path.length - 1; i++) {
                current = current[path[i]];
            }

            current[path[path.length - 1]] = value;
            return updated;
        });
    };

    const rankValue = useMemo(() => {
        const rank = ninjaRanks.find((rank) => rank.name === data.ninjaRank);

        return rank?.value ?? 0;
    }, [data.ninjaRank]);

    const wingValue = useMemo(() => {
        return rankLevelStats.find(
            (item) =>
                item.Rank === data.wingsRank && item.level === data.wingsLevel
        );
    }, [data.wingsRank, data.wingsLevel]);

    const arcanumValue = useMemo(() => {
        return arcanumData.find(
            (item) =>
                item.transition === data.arcanum.transition &&
                item.position === data.arcanum.position &&
                item.level === data.arcanum.level
        );
    }, [data.arcanum.transition, data.arcanum.position, data.arcanum.level]);

    const transitions = [
        ...new Set(arcanumData.map((item) => item.transition)),
    ];
    const positions = [...new Set(arcanumData.map((item) => item.position))];
    const levels = [...new Set(arcanumData.map((item) => item.level))];

    const dustFind = dustStats.find(
        (item) => item.level === Number(data.bloodline.dust)
    );

    const boilFind = boilStats.find(
        (item) => item.level === Number(data.bloodline.boil)
    );

    const defBLFind = defBLStats.find(
        (item) => item.level === Number(data.bloodline.defBL)
    )

    const speedBLFind = speedBLStats.find(
        (item) => item.level === Number(data.bloodline.speedBL)
    )

    const blazeFind = blazeStats.find(
        (item) => item.level === Number(data.bloodline.blaze)
    )

    return (
        <div className="space-y-4">

            <Label className="text-lg font-semibold pl-1 underline">Chakra Practice</Label>

            <div className="flex gap-2 items-end ">
                <StatInput
                    label={""}
                    value={data.chakraPractice ?? 0}
                    onChange={(v) => updateField(["base", "chakraPractice"], v)}
                    max={100}
                    min={0}
                    unit=""
                />
                <span className="text-lg">{data.chakraPractice / 5}% air</span>
            </div>

            <Label className="text-lg font-semibold pl-1 underline">Ninja rank</Label>

            <div className="flex gap-2 items-end ">
                <Select
                    value={data.ninjaRank ?? ""}
                    onValueChange={(v) => updateField(["base", "ninjaRank"], v)}
                >
                    <SelectTrigger className="min-w-1/4">
                        <SelectValue placeholder="Select Ninja Rank" />
                    </SelectTrigger>

                    <SelectContent>
                        {ninjaRanks.map((rank) => (
                            <SelectItem key={rank.name} value={rank.name}>
                                {rank.name}
                            </SelectItem>
                        ))}
                    </SelectContent>
                </Select>

                <span>{rankValue}% AIR DR</span>
            </div>

            <Label className="text-lg font-semibold pl-1 underline">Ninja Wings</Label>

            <div className="flex gap-2  items-center">
                Rank
                <Select
                    value={String(data.wingsRank ?? "")}
                    onValueChange={(v) =>
                        updateField(["base", "wingsRank"], Number(v))
                    }
                >
                    <SelectTrigger>
                        <SelectValue placeholder="Rank" />
                    </SelectTrigger>

                    <SelectContent>
                        {Array.from({ length: 12 }, (_, i) => i + 1).map(
                            (rank) => (
                                <SelectItem key={rank} value={String(rank)}>
                                    Rank {rank}
                                </SelectItem>
                            )
                        )}
                    </SelectContent>
                </Select>
                Stars
                <Select
                    value={String(data.wingsLevel ?? "")}
                    onValueChange={(v) =>
                        updateField(["base", "wingsLevel"], Number(v))
                    }
                >
                    <SelectTrigger>
                        <SelectValue placeholder="Level" />
                    </SelectTrigger>

                    <SelectContent>
                        {Array.from({ length: 10 }, (_, i) => i + 1).map(
                            (star) => (
                                <SelectItem key={star} value={String(star)}>
                                    {star} Stars
                                </SelectItem>
                            )
                        )}
                    </SelectContent>
                </Select>
                <span>
                    Force, Chakra, Agi:{wingValue.FCA} | Power:
                    {wingValue.Power} | AIR DR: {wingValue.AirDR}
                </span>
            </div>
            <Label className="text-lg font-semibold pl-1 underline">
                Six Paths Arcanum
            </Label>
            <div className="flex gap-2  items-center">
                Type
                <Select
                    value={data.arcanum.transition ?? ""}
                    onValueChange={(v) =>
                        updateField(["base", "arcanum", "transition"], v)
                    }
                >
                    <SelectTrigger>
                        <SelectValue placeholder="Normal" />
                    </SelectTrigger>
                    <SelectContent>
                        {transitions.map((transition) => (
                            <SelectItem key={transition} value={transition}>
                                {transition}
                            </SelectItem>
                        ))}
                        <SelectItem></SelectItem>
                    </SelectContent>
                </Select>
                <Select
                    value={data.arcanum.position ?? ""}
                    onValueChange={(v) =>
                        updateField(["base", "arcanum", "position"], v)
                    }
                >
                    <SelectTrigger>
                        <SelectValue placeholder="Tail count" />
                    </SelectTrigger>
                    <SelectContent>
                        {positions.map((position) => (
                            <SelectItem key={position} value={position}>
                                {position}
                            </SelectItem>
                        ))}
                        <SelectItem></SelectItem>
                    </SelectContent>
                </Select>
                <Select
                    value={data.arcanum.level ?? 1}
                    onValueChange={(v) =>
                        updateField(["base", "arcanum", "level"], v)
                    }
                >
                    <SelectTrigger>
                        <SelectValue placeholder="Level" />
                    </SelectTrigger>
                    <SelectContent>
                        {levels.map((level) => (
                            <SelectItem key={level} value={level}>
                                {level}
                            </SelectItem>
                        ))}
                        <SelectItem></SelectItem>
                    </SelectContent>
                </Select>
                <span>
                    Force, Chakra, Agi: {arcanumValue.agility} | DR:{" "}
                    {arcanumValue.dr.toFixed()}% | AIR:{" "}
                    {arcanumValue.air.toFixed()}% | Punch, Aid:{" "}
                    {arcanumValue.punch.toFixed()}%{" "}
                </span>
            </div>

            <Label className="text-lg font-semibold pl-1 underline">
                Bloodlines
            </Label>

            <div className="grid grid-cols-1 gap-4 md:grid-cols-3 justify-items-center items-center">
                <div className = "flex items-center gap-4">
                    <Label>Dust</Label>
                    <Select
                        value={String(data.bloodline.dust ?? "")}
                        onValueChange={(v) =>
                            updateField(
                                ["base", "bloodline", "dust"],
                                Number(v)
                            )
                        }
                    >
                        <SelectTrigger>
                            <SelectValue placeholder="Level" />
                        </SelectTrigger>

                        <SelectContent>
                            {Array.from({ length: 16 }, (_, i) => i).map(
                                (level) => (
                                    <SelectItem
                                        key={level}
                                        value={String(level)}
                                    >
                                        Lvl {level}
                                    </SelectItem>
                                )
                            )}
                        </SelectContent>
                    </Select>
                    <span>
                        {dustFind?.stat1}% {dustFind?.statName}
                    </span>
                </div>
                <div className = "flex items-center gap-4">
                    Boil
                    <Select
                        value={String(data.bloodline.boil ?? "")}
                        onValueChange={(v) =>
                            updateField(
                                ["base", "bloodline", "boil"],
                                Number(v)
                            )
                        }
                    >
                        <SelectTrigger>
                            <SelectValue placeholder="Level" />
                        </SelectTrigger>

                        <SelectContent>
                            {Array.from({ length: 16 }, (_, i) => i).map(
                                (level) => (
                                    <SelectItem
                                        key={level}
                                        value={String(level)}
                                    >
                                        Lvl {level}
                                    </SelectItem>
                                )
                            )}
                        </SelectContent>
                    </Select>
                    <span>
                        {boilFind?.stat1}% {boilFind?.statName}
                    </span>
                </div>

                <div className = "flex items-center gap-4">
                    <Label>Jogan/Tenseigan</Label>
                    <Select
                        value={String(data.bloodline.defBL ?? "")}
                        onValueChange={(v) =>
                            updateField(
                                ["base", "bloodline", "defBL"],
                                Number(v)
                            )
                        }
                    >
                        <SelectTrigger>
                            <SelectValue placeholder="Level" />
                        </SelectTrigger>

                        <SelectContent>
                            {Array.from({ length: 16 }, (_, i) => i).map(
                                (level) => (
                                    <SelectItem
                                        key={level}
                                        value={String(level)}
                                    >
                                        Lvl {level}
                                    </SelectItem>
                                )
                            )}
                        </SelectContent>
                    </Select>
                    <span>
                        {defBLFind?.stat1} {defBLFind?.statName}
                    </span>
                </div>


                <div className = "flex items-center gap-4">
                    <Label>White/Cloning Eye</Label>
                    <Select
                        value={String(data.bloodline.speedBL ?? "")}
                        onValueChange={(v) =>
                            updateField(
                                ["base", "bloodline", "speedBL"],
                                Number(v)
                            )
                        }
                    >
                        <SelectTrigger>
                            <SelectValue placeholder="Level" />
                        </SelectTrigger>

                        <SelectContent>
                            {Array.from({ length: 16 }, (_, i) => i).map(
                                (level) => (
                                    <SelectItem
                                        key={level}
                                        value={String(level)}
                                    >
                                        Lvl {level}
                                    </SelectItem>
                                )
                            )}
                        </SelectContent>
                    </Select>
                    <span>
                        {speedBLFind?.stat1} {speedBLFind?.statName}
                    </span>
                </div>

                <div className = "flex items-center gap-4">
                    <Label>Blaze</Label>
                    <Select
                        value={String(data.bloodline.blaze ?? "")}
                        onValueChange={(v) =>
                            updateField(
                                ["base", "bloodline", "blaze"],
                                Number(v)
                            )
                        }
                    >
                        <SelectTrigger>
                            <SelectValue placeholder="Level" />
                        </SelectTrigger>

                        <SelectContent>
                            {Array.from({ length: 16 }, (_, i) => i).map(
                                (level) => (
                                    <SelectItem
                                        key={level}
                                        value={String(level)}
                                    >
                                        Lvl {level}
                                    </SelectItem>
                                )
                            )}
                        </SelectContent>
                    </Select>
                    <span>
                        {blazeFind?.stat1} {blazeFind?.statName}
                    </span>
                </div>
            </div>
        </div>
    );
}
