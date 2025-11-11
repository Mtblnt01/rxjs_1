const {interval, fromEvent, from, of} = rxjs;
const {map, take, filter, tap, mergeMap, switchMap, catchError} = rxjs.operators;

const btn = document.getElementById('btn');
const stopBtn = document.getElementById('stopBtn');
const output = document.getElementById('output');

//Idő kijelzése
var currentTime = new Date().toLocaleTimeString();

interval(1000).pipe(
    take()
).subscribe((i) => console.log(currentTime));