const {interval, fromEvent, from, of, ajax} = rxjs;
const {map, take, filter, tap, mergeMap, switchMap, catchError} = rxjs.operators;

const szamlalo$ = interval(1000).pipe(
    filter(bemenet => bemenet % 2 === 0),
    map(bemenet => bemenet + " másodperc telt el...")
);
// szamlalo$.subscribe((adat) => {
//     console.log(adat);
// })

/*
const kattintasokAdatfolyama$ = fromEvent(
    document.getElementById("gomb"), "click"
).pipe(
    map(event => {
        throw new Error("hiba");
    }),
    take(5),
);

kattintasokAdatfolyama$.subscribe({
    next: function(adatCsomag){
        console.log("Új kattintás: ", adatCsomag);
    },
    complete: function(){
        console.log("Adatfolyam lezárva...");
    },
    error: function(hiba){
        alert("Hiba történt: " + hiba.message);
    }
});


const formElkuldve$ = fromEvent(
    document.getElementById("szin-form"), "submit"
).pipe(
    tap((event) => {
        event.preventDefault();
    }),
    map(event => event.target.elements.szin.value),
    switchMap(szin => szamlalo$.pipe(
        map(szoveg => [szin, szoveg])
    ))
)

formElkuldve$.subscribe(([szin, szoveg]) => {
    console.log('%c ' + szoveg, 'color: ' + szin);
})
*/

const click$ = fromEvent(document.getElementById("gomb"), "click").pipe(
    switchMap(()=> httpKeres$),
);

const httpKeres$ = ajax.ajax("https://jsonplaceholder.typicode.com/posts").pipe(
    map(e=>e.response)
);

click$.subscribe(adat => {
    console.log(adat);
})

httpKeres$.subscribe(adat => {
    console.log(adat);
})