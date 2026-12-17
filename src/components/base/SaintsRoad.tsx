import type { SaintsRoad } from "@/types";
import { Label } from "../ui/label";
import { Switch } from "../ui/switch";

interface Props{
    data: SaintsRoad;
    updateField: (field: string[], value: any)=>void;
}

export default function SaintsRoad({ data, updateField }: Props) {

    return(
        <>
        <Label className="text-lg font-semibold pl-1 underline">
                Saints Road
            </Label>

            <div className="grid grid-cols-1 gap-4 md:grid-cols-3 justify-items-center items-center">
                <div>
                    AIR{" "}
                    <Switch
                        checked={data.air}
                        onCheckedChange={(v) =>
                            updateField(["base", "SR", "air"], v)
                        }
                    ></Switch>
                </div>
                <div>
                    DR{" "}
                    <Switch
                        checked={data.dr}
                        onCheckedChange={(v) =>
                            updateField(["base", "SR", "dr"], v)
                        }
                    ></Switch>
                </div>
                <div>
                    Aid{" "}
                    <Switch
                        checked={data.aid}
                        onCheckedChange={(v) =>
                            updateField(["base", "SR", "aid"], v)
                        }
                    ></Switch>
                </div>
                <div>
                    Speed{" "}
                    <Switch
                        checked={data.speed}
                        onCheckedChange={(v) =>
                            updateField(["base", "SR", "speed"], v)
                        }
                    ></Switch>
                </div>
                <div>
                    HP{" "}
                    <Switch
                        checked={data.hp}
                        onCheckedChange={(v) =>
                            updateField(["base", "SR", "hp"], v)
                        }
                    ></Switch>
                </div>
                <div>
                    Phy. ATK{" "}
                    <Switch
                        checked={data.phy_atk}
                        onCheckedChange={(v) =>
                            updateField(["base", "SR", "phy_atk"], v)
                        }
                    ></Switch>
                </div>
                <div>
                    Str. ATK
                    <Switch
                        checked={data.str_atk}
                        onCheckedChange={(v) =>
                            updateField(["base", "SR", "str_atk"], v)
                        }
                    ></Switch>
                </div>
                <div>
                    Phy. DEF
                    <Switch
                        checked={data.phy_def}
                        onCheckedChange={(v) =>
                            updateField(["base", "SR", "phy_def"], v)
                        }
                    ></Switch>
                </div>
                <div>
                    Str. DEF
                    <Switch
                        checked={data.str_def}
                        onCheckedChange={(v) =>
                            updateField(["base", "SR", "str_def"], v)
                        }
                    ></Switch>
                </div>
            </div>
        </>
    )
}