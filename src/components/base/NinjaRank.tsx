import { ninjaRanks } from "@/data/NinjaRanksData";
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "../ui/select";
import { useMemo } from "react";
import { Label } from "../ui/label";

interface Props {
    data: string;
    updateField: (field: string[], value: any) => void;
}

export default function NinjaRank({ data, updateField }: Props) {
    const rankValue = useMemo(() => {
        const rank = ninjaRanks.find((rank) => rank.name === data);

        return rank?.value ?? 0;
    }, [data]);
    return (
        <div>
            <Label className="text-lg font-semibold pl-1 underline">
                Ninja rank
            </Label>
            <div className="flex gap-2 items-end ">
                <Select
                    value={data ?? ""}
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
        </div>
    );
}
