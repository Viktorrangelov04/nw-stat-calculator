import type { Account, BaseLevels } from "@/types";
import SaintsRoad from "./SaintsRoad";
import Bloodlines from "./Bloodlines";
import Arcanum from "./Arcanum";
import Wings from "./Wings";
import ChakraPractice from "./ChakraPractice";
import Titles from "./Titles";
import NinjaRank from "./NinjaRank";
import ClanBadges from "./ClanBadges";
import { ClanBadgeData, HaloData } from "@/data/ClanBadgeData";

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

    const updateItems = (
        field: "badges" | "halos",
        id: number,
        checked: boolean
    ) => {
        setAccount((prev) => ({
            ...prev,
            base: {
                ...prev.base,
                [field]: checked
                    ? [...prev.base[field], id]
                    : prev.base[field].filter((item) => item !== id),
            },
        }));
    };

    return (
        <div className="space-y-4 py-16">
            <ChakraPractice
                data={data.chakraPractice}
                updateField={updateField}
            />

            <NinjaRank data={data.ninjaRank} updateField={updateField} />

            <Wings data={data.wing} updateField={updateField} />

            <Arcanum data={data.arcanum} updateField={updateField} />

            <Bloodlines data={data.bloodline} updateField={updateField} />

            <SaintsRoad data={data.SR} updateField={updateField} />

            <Titles data={data.titleId} updateField={updateField} />

            <ClanBadges
                data={data}
                label="Clan Badges"
                items={ClanBadgeData}
                field="badges"
                updateItems={updateItems}
            />

            <ClanBadges
                data={data}
                label="Halos"
                items={HaloData}
                field="halos"
                updateItems={updateItems}
            />
        </div>
    );
}
