import { useEffect, useState } from "react";
import Base from "./components/base/Base";
import type { Account } from "./types";
import { ModeToggle } from "./utils/themeToggle";

const CURRENT_VERSION = 1.0;
const DEFAULT_ACCOUNT = {
    version: CURRENT_VERSION,
    base: {
        chakraPractice: 0,
        ninjaRank: "Anbu Devil",
        arcanum: {
            transition: "Normal",
            position: "1",
            level: 1,
        },
        bloodline: {
            dust: 0,
            boil: 0,
            defBL: 0,
            speedBL: 0,
            blaze: 0,
        },
        wing: {
          level: 1,
          rank: 1,
        },
        titleId: 0,
        SR:{
          air: false,
          dr: false,
          aid: false,
          hp: false,
          speed: false,
          phy_atk: false,
          phy_def: false,
          str_atk: false,
          str_def: false,
        },
        badges: [],
        halos: [],
    },
};
function App() {
    const [account, setAccount] = useState<Account>(() => {
        const saved = localStorage.getItem("account");

        if (saved) {
            try {
                const parsed = JSON.parse(saved);

                if (parsed.version === CURRENT_VERSION) {
                    return parsed;
                }

                console.warn("Old version detected, resetting to default.");
            } catch (e) {
                console.error("Error parsing storage", e);
            }
        }

        return { ...DEFAULT_ACCOUNT, version: CURRENT_VERSION };
    });

    useEffect(() => {
        localStorage.setItem("account", JSON.stringify(account));
    }, [account]);

    return (
        <>
            <ModeToggle />

            <Base data={account.base} setAccount={setAccount} />
        </>
    );
}

export default App;
