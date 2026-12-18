import { type ClanBadgeStats } from "@/data/ClanBadgeData";
import type { BaseLevels } from "@/types";
import { Checkbox } from "../ui/checkbox";
import { Label } from "../ui/label";
import { useState } from "react";
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "../ui/select";

interface Props {
    data: BaseLevels;
    label: string;
    items: ClanBadgeStats[];
    field: "badges" | "halos";
    updateItems: (
        field: "badges" | "halos",
        id: number,
        checked: boolean
    ) => void;
}

export default function ClanBadges({
    data,
    updateItems,
    label,
    items,
    field,
}: Props) {
    const [filter, setFilter] = useState("all");

    const availableStats = [
        ...new Set(
            items.flatMap((item) =>
                Object.keys(item).filter(
                    (key) => key !== "id" && key !== "name"
                )
            )
        ),
    ];
    const filteredItems = items.filter(
        (item) =>
            filter === "all" || item[filter as keyof typeof item] !== undefined
    );
    return (
        <>
            <div className="flex items-center gap-2">
                <Label className="text-lg font-semibold pl-1 underline">
                    {label}
                </Label>
                <span className="text-sm">(Scrollable menu)</span>
                <Select value={filter} onValueChange={setFilter}>
                    <SelectTrigger>
                        <SelectValue placeholder="Filter by stat" />
                    </SelectTrigger>

                    <SelectContent>
                        <SelectItem value="all">All stats</SelectItem>

                        {availableStats.map((stat) => (
                            <SelectItem key={stat} value={stat}>
                                {stat}
                            </SelectItem>
                        ))}
                    </SelectContent>
                </Select>
            </div>

            <div className="max-h-60 overflow-y-auto pr-2 border border-gray-300">
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 m-2">
                    {filteredItems.map((item) => (
                        <div key={item.id} className="flex items-center gap-2">
                            <Checkbox
                                checked={data[field].includes(item.id)}
                                onCheckedChange={(checked) => {
                                    updateItems(
                                        field,
                                        item.id,
                                        checked === true
                                    );
                                }}
                            />
                            <div className="flex flex-1 items-center justify-between gap-2">
                                <span>{item.name}</span>
                                <span>
                                    {Object.entries(item)
                                        .filter(
                                            ([key]) =>
                                                key !== "id" && key !== "name"
                                        )
                                        .map(
                                            ([key, value]) => `${value}% ${key}`
                                        )
                                        .join(", ")}
                                </span>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </>
    );
}
