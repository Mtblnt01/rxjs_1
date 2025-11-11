const {interval, fromEvent, from, of} = rxjs;
const {map, take, filter, tap, mergeMap, switchMap, catchError} = rxjs.operators;


/* 1. feladat – Alap „of” használat
Hozz létre egy of('Start', 'Middle', 'End') observable-t, és írasd ki minden értékét a 
konzolra.*/
console.log('1es feladat')
of('Start', 'Middle', 'End').pipe(
    map((x) => x)
).subscribe((x) => console.log(x))

/*
2. feladat – Számsorozat létrehozása
Készíts egy from([1,2,3,4,5]) observable-t, és minden értéket szorozz meg kettővel a map 
segítségével.*/
console.log('2es feladat')
from([1,2,3,4,5]).pipe(
    map((x) => x*2)
).subscribe((x) => console.log(x))

/*3. feladat – Egyszerű számláló időzítő
interval(1000) segítségével hozz létre egy observable-t, ami 1 másodpercenként számol, 
és írja ki a konzolra a másodperceket.
*/
console.log('3as feladat')
interval(1000).pipe(
    take(5)
).subscribe((i) => console.log(i))


/* 5. feladat – Számláló indítás gombnyomásra
Hozz létre egy gombot HTML-ben (Start), és a fromEvent(button, 'click') használatával 
indítsd el az interval(1000) számlálót, ami 5-ig számol.
*/
fromEvent(btn, 'click').pipe(
    interval
).subscribe

