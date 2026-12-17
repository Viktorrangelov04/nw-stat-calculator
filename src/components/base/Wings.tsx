import type { Wings } from "@/types";
import { Label } from "../ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../ui/select";
import { useMemo } from "react";
import { wingData } from "@/data/wingsData";

interface Props {
    data: Wings;
    updateField: (field: string[], value: any) => void;
}

export default function Wings({ data, updateField }: Props) {

    const wingValue = useMemo(() => {
            return wingData.find(
                (item) =>
                    item.Rank === data.rank && item.level === data.level
            );
        }, [data.rank, data.level]);

    return(
        <div>
            <Label className="text-lg font-semibold pl-1 underline">
                Ninja Wings
            </Label>

            <div className="flex gap-2  items-center">
                Rank
                <Select
                    value={String(data.rank ?? "")}
                    onValueChange={(v) =>
                        updateField(["base", "wing", "rank"], Number(v))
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
                    value={String(data.level ?? "")}
                    onValueChange={(v) =>
                        updateField(["base", "wing", "level"], Number(v))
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
        </div>
    )
}
