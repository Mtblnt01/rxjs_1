const {interval, fromEvent, from, of} = rxjs;
const {map, take, filter, tap, mergeMap, switchMap, catchError} = rxjs.operators;

/*
•	Hőmérséklet-konverzió (°C → °F)
Készíts observable-t, ami Celsius értékeket alakít át Fahrenheitbe, és kiírja az eredményt.

Példák:
•	
•	0°C=(0×1,8)+32=32°F
•	0°C=(0×1,8)+32=32°F
*/
console.log('1es feladat');
from([0,20]).pipe(
    map((x => x*1,8)+32)
).subscribe((x) => console.log(x))


/*•	Vásárlók életkora szűrés
Egy embereket tartalmazó tömbből szűrd ki azokat, akik 18 év felettiek.
*/
console.log('2es feladat')
from([1,3,10,15,20,30,40]).pipe(
    filter((x) => x>18)
).subscribe((x) => console.log(x))

/*•	Percenkénti árfolyam-emuláció
Generálj 5 másodpercenként véletlen árfolyamértéket (pl. 300–310 között), összesen 5 alkalommal.
*/
console.log('3as feladat')
interval(5000).pipe(
    take(5),
    map((x) => Math.random(300, 310))
).subscribe((x) => console.log(x))

/*•	Kattintási számláló
Számold meg, hány kattintás történt az oldalon, és minden alkalommal írd ki az összesített számot.
*/
console.log('4es feladat')
let count=0;
fromEvent(btn, 'click').pipe(
    map(() => ++count)
).subscribe((n) => {
    output.innerHTML = ' Kattintások száma: ' + n;
})

