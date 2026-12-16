import { useEffect, useState } from 'react';
import Base from './components/Base'
import type { Account } from './types';

const CURRENT_VERSION = 1.0;
const DEFAULT_ACCOUNT = {
  version: CURRENT_VERSION,
  base:{
    chakraPractice: 0,
    ninjaRank: "Anbu Devil",
    arcanum: 0,
    wings: 0,
    airTitle: 0,
    drTitle: 0,
    airSR: false,
    drSR: false,
  }

}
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
     <Base
     data = {account.base}
     setAccount={setAccount}/>
       
    </>
  )
}

export default App
