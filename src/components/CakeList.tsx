import { useEffect, useState } from "react";

export function CakeList() {
    type CakeType = "chocolate" | "strawberry" | "drummer";

    interface Cake {
        id: number;
        name: string;
        price: number;
        meret: number;
        fajta: CakeType;
        lactoseFree: boolean;
    }

    const API = "http://localhost:3000/cakes";


    const [cakes, setCakes] = useState<Cake[]>([]);
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        async function betolt() {
            try {
                const res = await fetch(API);
                if (!res.ok) { throw new Error("Hiba a betöltéskor") }

                const data = await res.json() as Cake[];
                setCakes(data);
            } catch (err) {
                setError(
                    err instanceof Error ? err.message : "Ismeretlen hiba történt"
                );
            } finally {
                setLoading(false);
            }
        }

        betolt();
    }, [])

    if (error) {
        return <><p>Hiba: {error}</p></>
    }

    if (loading) {
        return <> < p > Töltés</p ></>
    }

    return (
        <>
            {cakes.length == 0 && (
                <> < p > Nincs megjelenítendő torta...</p ></>)
            }

            {
                cakes.map(item => (<><div key={item.id}>
                    <h3>{item.name}</h3>
                    <ul>
                        <li>{item.fajta}</li>
                        <li>{item.price}</li>
                        <li>{item.lactoseFree ? "igen" : "nem"}</li>
                    </ul>
                </div>
                </>))
            }
        </>)
}