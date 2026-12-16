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

interface BaseProps {
    data: BaseLevels;
    setAccount: React.Dispatch<React.SetStateAction<Account>>;
}
export default function Base({ data, setAccount }: BaseProps) {
    const updateField = (field: keyof BaseLevels, value: any) => {
        setAccount((prev) => ({
            ...prev,
            base: { ...prev.base, [field]: value },
        }));
    };

    const rankValue = useMemo(() => {
        const rank = ninjaRanks.find((rank) => rank.name === data.ninjaRank);

        return rank?.value ?? 0;
    }, [data.ninjaRank]);


    const wingValue = useMemo(()=>{
        return rankLevelStats.find((item)=>item.Rank === data.wingsRank && item.level ===data.wingsLevel)
    }, [data.wingsRank, data.wingsLevel])


    return (
        <div className="space-y-4">
            <h1>these are base stats</h1>
            <div className="flex gap-2 items-end ">
                <StatInput
                    label={"Chakra Practice"}
                    value={data.chakraPractice ?? 0}
                    onChange={(v) => updateField("chakraPractice", v)}
                    max={100}
                    min={0}
                    unit=""
                />
                <span className="text-lg">{data.chakraPractice / 5}% air</span>
            </div>

            <Label className="text-sm font-semibold pl-1">Ninja rank</Label>

            <div className="flex gap-2 items-end ">
                <Select
                    value={data.ninjaRank ?? ""}
                    onValueChange={(v) => updateField("ninjaRank", v)}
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

            <Label className="text-sm font-semibold pl-1">Ninja Wings</Label>

            <div className="flex gap-2  items-center">
                Rank
                <Select
                    value={String(data.wingsRank ?? "")}
                    onValueChange={(v) => updateField("wingsRank", Number(v))}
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
                    onValueChange={(v) => updateField("wingsLevel", Number(v))}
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
                
                <span>Force, Chakra, Agi:{wingValue.FCA} | Power: {wingValue.Power} | AIR DR: {wingValue.AirDR}</span>
            </div>
            
        </div>
    );
}
