import { useEffect, useState } from "react";
import Base from "./components/Base";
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
            tenseigan: 0,
            jogan: 0,
            cloningEye: 0,
            whiteEye: 0,
            blaze: 0,
        },
        wingsRank: 1,
        wingsLevel: 1,
        airTitle: 0,
        drTitle: 0,
        airSR: false,
        drSR: false,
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
