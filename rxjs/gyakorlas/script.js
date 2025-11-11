const {interval, fromEvent, from, of, ajax} = rxjs;
const {map, take, filter, tap, mergeMap, switchMap, catchError} = rxjs.operators;

const btn = document.getElementById('btn');
const output = document.getElementById('output');

of('alma', 'banan', 'citrom').subscribe((gyumi) => console.log('Gyümölcs: ' + gyumi));

from([10,20,30]).subscribe((n) => console.log("szám", n));

from([1,2,3,4]).pipe(
    map((x => x * 10))
).subscribe((x) => console.log('Tízszerese: ', x));

from([1, 2, 3, 4, 5, 6]).pipe(filter((x) => x % 2 === 0)).subscribe((x) => console.log('páros:', x))

from([100, 200, 300]).pipe(
    tap((x) => console.log('Eredeti', x)),
    map((x) => x/10)
).subscribe((x) => console.log('Tizede', x))

interval(1000).pipe(
    take(10)
).subscribe((i) => console.log('Másodperc', i));


let count=0;
fromEvent(btn, 'click').pipe(
    map(() => ++count)
).subscribe((n) => {
    output.innerHTML = ' Kattintások száma: ' + n;
})