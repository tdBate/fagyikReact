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

    const [name, setName] = useState("");
    const [price, setPrice] = useState(0);
    const [size, setSize] = useState(0);
    const [fajta, setFajta] = useState<CakeType>("chocolate");
    const [lactoseFree, setLactoseFree] = useState<boolean>(false);

    const [formError, setFormError] = useState("");
    const [formSuccess, setFormSuccess] = useState("");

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

    async function adatFelvetel(e: React.SubmitEvent<HTMLFormElement>) {
        e.preventDefault();
        setFormError("");
        setFormSuccess("");

        if (!name.trim()) {
            setFormError("A sütemény neve kötelező");
        }


        if (formError) return;

        const newCake = {
            name: name.trim(),
            price: Number(price),
            fajta: fajta,
            lactoseFree: lactoseFree,
            meret: size
        }

        try {
            const response = await fetch(API, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(newCake)
            });

            if (response.status == 400) {
                const hibaUzenet = await response.json();
                throw new Error(hibaUzenet.message.join(", "));
            }
            else if (!response.ok) { throw new Error("Hiba történt a sütemény mentésekor") }

            const savedCake: Cake = await response.json();

            setCakes((elozo) => [...elozo, savedCake]);
        } catch (err: any) {
            setFormError(
                err instanceof Error ?
                    err.message : "Ismeretlen hiba történt"
            )
        }

        setName("");
        setPrice(0);
        setSize(0);
        setFajta("chocolate");
        setLactoseFree(false);

        setFormSuccess("sikeres mentés");
    }

    return (
        <>
            {cakes.length == 0 && (
                <> < p > Nincs megjelenítendő torta...</p ></>)
            }

            <form onSubmit={adatFelvetel}>
                <label htmlFor="name">Add meg a sütemény nevét: <br />
                    <input className="input" type="text" name="name" value={name}
                        onChange={(e) => setName(e.target.value)} />
                </label><br />

                <label htmlFor="price">Add meg a sütemény árát: <br />
                    <input className="input" type="number" name="price" value={price}
                        onChange={(e) => setPrice(parseInt(e.target.value))} />
                </label><br />

                <label htmlFor="meret">Add meg a sütemény méretét: <br />
                    <input className="input" type="number" name="price" value={size}
                        onChange={(e) => setSize(parseInt(e.target.value))} />
                </label><br />

                <label htmlFor="fajta">
                    Válassz az opciók közül:<br />
                    <select name="fajta" value={fajta} onChange={(e) => setFajta(e.target.value as CakeType)}>
                        <option value="chocolate">chocolate</option>
                        <option value="strawberry">strawberry</option>
                        <option value="drummer">drummer</option>
                    </select>
                </label><br />

                <label htmlFor="lactoseFree">Laktózmentes:
                    <input className="input" type="checkbox" name="lactoseFree" value={lactoseFree ? 1 : 0}
                        onChange={(e) => setLactoseFree((e.target.checked))} />
                </label><br />

                <button type="submit" className="button">Beküld</button>

            </form>

            {formError && <><p>{formError}</p></>}
            {formSuccess && <><p>{formSuccess}</p></>}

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