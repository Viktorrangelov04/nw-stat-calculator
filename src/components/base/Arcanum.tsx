import type { Arcanum } from "@/types";
import { Label } from "../ui/label";
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "../ui/select";
import { arcanumData } from "@/data/arcanumData";
import { useMemo } from "react";

interface Props {
    data: Arcanum;
    updateField: (field: string[], value: any) => void;
}

export default function Arcanum({ data, updateField }: Props) {
    const arcanumValue = useMemo(() => {
        return arcanumData.find(
            (item) =>
                item.transition === data.transition &&
                item.position === data.position &&
                item.level === data.level
        );
    }, [data.transition, data.position, data.level]);

    const transitions = [
        ...new Set(arcanumData.map((item) => item.transition)),
    ];
    const positions = [...new Set(arcanumData.map((item) => item.position))];
    const levels = [...new Set(arcanumData.map((item) => item.level))];

    return (
        <div>
            <Label className="text-lg font-semibold pl-1 underline">
                Six Paths Arcanum
            </Label>
            <div className="flex gap-2  items-center">
                Type
                <Select
                    value={data.transition ?? ""}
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
                    value={data.position ?? ""}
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
                    value={data.level ?? 1}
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
        </div>
    );
}
