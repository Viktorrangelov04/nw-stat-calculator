import type { Title } from "@/types";
import { Label } from "../ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../ui/select";
import { titles } from "@/data/constants";

interface Props {
    data: number;
    updateField: (field: string[], value: any) => void;
}

export default function Titles({ data, updateField }: Props) {
    const formatTitle = (title: Title) =>
        Object.entries(title)
            .filter(([stat]) => stat !== "id")
            .map(([stat, value]) => `${stat}: ${value}`)
            .join(", ");
return(
    <div>
        <Label className="text-lg font-semibold pl-1 underline">
                Title
            </Label>
            <div className="flex items-center gap-4">
                <Label>Equipped Title</Label>
                <Select
                    value={String(data ?? "")}
                    onValueChange={(v) =>
                        updateField(["base", "titleId"], Number(v))
                    }
                >
                    <SelectTrigger>
                        <SelectValue placeholder="Select Title">
                            {data !== undefined
                                ? formatTitle(titles[data])
                                : undefined}
                        </SelectValue>
                    </SelectTrigger>
                    <SelectContent className="w-auto">
                        {Object.entries(titles).map(([id, title]) => (
                            <SelectItem key={id} value={id}>
                                {Object.entries(title)
                                    .filter(([stat]) => stat !== "id")
                                    .map(([stat, value]) => `${stat}: ${value}`)
                                    .join(", ")}
                            </SelectItem>
                        ))}
                    </SelectContent>
                </Select>
            </div>
    </div>
)
}