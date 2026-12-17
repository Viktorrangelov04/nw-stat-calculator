import { StatInput } from "../StatInput";
import { Label } from "../ui/label";

interface Props {
    data: number;
    updateField: (field: string[], value: any) => void;
}

export default function ChakraPractice({ data, updateField }: Props) {
return(
    <div>
        <Label className="text-lg font-semibold pl-1 underline">
                Chakra Practice
            </Label>

            <div className="flex gap-2 items-end ">
                <StatInput
                    label={""}
                    value={data ?? 0}
                    onChange={(v) => updateField(["base", "chakraPractice"], v)}
                    max={100}
                    min={0}
                    unit=""
                />
                <span className="text-lg">{data / 5}% air</span>
            </div>
    </div>
)

}