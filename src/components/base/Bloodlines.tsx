import {
    blazeStats,
    boilStats,
    defBLStats,
    dustStats,
    speedBLStats,
} from "@/data/bloodlineData";
import type {Bloodlines } from "@/types";
import { Label } from "../ui/label";
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "../ui/select";

interface Props {
    data: Bloodlines;
    updateField: (field: string[], value: any) => void;
}

export default function Bloodlines({ data, updateField }: Props) {
    const findLevel = <T extends { level: number }>(
        stats: T[],
        value: number | string
    ) => stats.find((item) => item.level === Number(value));

    const dustFind = findLevel(dustStats, data.dust);
    const boilFind = findLevel(boilStats, data.boil);
    const defBLFind = findLevel(defBLStats, data.defBL);
    const speedBLFind = findLevel(speedBLStats, data.speedBL);
    const blazeFind = findLevel(blazeStats, data.blaze);

    return (
        <>
            <Label className="text-lg font-semibold pl-1 underline">
                Bloodlines
            </Label>

            <div className="grid grid-cols-1 gap-4 md:grid-cols-3 justify-items-center items-center">
                <div className="flex items-center gap-4">
                    <Label>Dust</Label>
                    <Select
                        value={String(data.dust ?? "")}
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
                <div className="flex items-center gap-4">
                    Boil
                    <Select
                        value={String(data.boil ?? "")}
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

                <div className="flex items-center gap-4">
                    <Label>Jogan/Tenseigan</Label>
                    <Select
                        value={String(data.defBL ?? "")}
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

                <div className="flex items-center gap-4">
                    <Label>White/Cloning Eye</Label>
                    <Select
                        value={String(data.speedBL ?? "")}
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

                <div className="flex items-center gap-4">
                    <Label>Blaze</Label>
                    <Select
                        value={String(data.blaze ?? "")}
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
        </>
    );
}
