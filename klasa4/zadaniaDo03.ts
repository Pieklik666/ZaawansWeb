
function pomnoz(liczba1: number, liczba2: number): number {
    return liczba1 * liczba2
}

console.log(pomnoz(6,7))

//-------
function przywitaj(imie: string, tytul: string = "Pan"): string{
    return tytul + " " + imie
}

console.log(przywitaj("Aleks"))
console.log(przywitaj("Alicia", "Pani"))

//--------
type Przeksztalcenie = (liczba: number) => number

const zastosuj = (liczba: number, przeksztalcenie: Przeksztalcenie): number => {
    return przeksztalcenie(liczba)
}

console.log(zastosuj(5, (liczba) => liczba * 2))
console.log(zastosuj(3, (liczba) => liczba * liczba))

//-------

function sredniaOcen(tablicaOcen: number[], zaokraglaj: boolean = false): number|string {
    if (zaokraglaj) {
        return Math.round(tablicaOcen.reduce((acc, val) => acc + val, 0) / tablicaOcen.length)
    } else{
        return (tablicaOcen.reduce((acc, val) => acc + val, 0) / tablicaOcen.length).toFixed(2)
    }
}

console.log(sredniaOcen([4, 5, 3, 5]))
console.log(sredniaOcen([4, 5, 3, 5], true))