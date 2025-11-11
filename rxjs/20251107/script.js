const {interval, fromEvent, from, of} = rxjs;
const {map, take, filter, tap, mergeMap, switchMap, catchError} = rxjs.operators;

/*
 1. Map alapfeladat
Készíts egy of(1,2,3,4,5) observable-t, és a map segítségével szorozd meg minden 
értékét 10-zel, majd írd ki a konzolra az eredményt.
*/
console.log('1es feladat')
of(1,2,3,4,5).pipe(
        map((x => x * 10))
).subscribe((x) => console.log(x));

// 2. Map szövegfeldolgozás
// Egy of('alma', 'banán', 'citrom') observable-ből alakítsd át a szavakat nagybetűssé 
// (toUpperCase()), és   ki.
console.log('2es feladat')
of('alma', 'banán', 'citrom').pipe(
    map((x => x.toUpperCase()))
).subscribe((x) => console.log(x))

/*
3. Filter alap
of(1, 5, 8, 12, 20) observable esetén csak a 10-nél kisebb számokat engedd át
*/
console.log('3es feladat')
of(1,5,8,12,20).pipe(
    filter((x => x < 10))
).subscribe((x) => console.log(x))

/*
4. Filter + map kombináció
Egy számsorozatból (from([2, 3, 4, 10, 12, 15])) szűrd ki a páros számokat, majd map
segítségével négyzeteld meg őket.
*/
console.log('4es feladat')
from([2, 3, 4, 10, 12, 15]).pipe(
    filter((x) => x % 2 == 0),
    map((x) => x * 2)
).subscribe((x) => console.log(x))

/*
5. Take gyakorlás
interval(1000) segítségével hozz létre egy időzített sorozatot, és a take(5) operátorral 
állítsd meg 5 másodperc után.*/
console.log('5os feladat')

interval(1000).pipe(
    take(5)
).subscribe((i) => console.log(i))

/*6. Tap debuggoláshoz
of('A', 'B', 'C') observable esetén használj tap-et, hogy minden kibocsátott értéknél 
console.log('Épp most jött:', érték) jelenjen meg.*/
console.log('6os feladat')

of('A', 'B', 'C').pipe(
    tap((x) => console.log('Épp most jött: ', x)),
).subscribe()

/*7. Tap + Map
from([1, 2, 3, 4]) esetén a tap-pel írasd ki az eredeti értéket, majd map segítségével 
szorozd meg 2-vel.*/
console.log('7es feladat')

from([1, 2, 3, 4]).pipe(
    tap((x) => console.log('eredeti', x)),
    map((x) => x * 2)
).subscribe((x) => console.log('eredetix2', x))

/*
9. MergeMap egymás utáni feldolgozás
from([1000, 2000, 3000]) delay értékek esetén mergeMap segítségével hozz létre egy 
interval-t, ami minden értéket a saját idejével vár, majd kiírja.*/
console.log('9es feladat')
from([1000, 2000, 3000]).pipe(
    map((x) => interval(x))
).subscribe()




