# Bela – popis

Aplikacija za upisivanje bodova kad se bela igra pravim kartama. Zamjenjuje papir i olovku: upišeš bodove nakon svakog dijeljenja, a ona zbraja, pazi na pad i javlja tko je pobijedio.

**Otvori aplikaciju:** https://tehnofrik.github.io/popisbela/

Ovo nije igra s kartama, nego samo popis bodova.

## Što može

- Igra u dvoje (Ja, Ti), u troje (Ja, Ti, On) i u četvero (Mi, Vi). Svaka ima svoj popis, pa se prebacivanjem ništa ne gubi.
- Igra se do 501, 701 ili 1001.
- Zvanja i bela mogu se zabilježiti već tijekom dijeljenja, prije upisa bodova.
- Štiglja, bela i pad označeni su ispod igrača na kojeg se odnose.
- Svaki se upis može naknadno ispraviti ili obrisati.
- Pokazuje tko dijeli i sama prelazi na sljedećeg nakon svakog upisa.
- Broji dobivene partije i čuva povijest završenih, složenu po danima.
- Može držati ekran upaljenim dok je popis otvoren, ako to uređaj podržava.
- Može se instalirati kao aplikacija i radi bez interneta.

## Kako se koristi

1. U **Izborniku** odaberi broj igrača i do koliko se igra.
2. Prije prvog upisa odaberi tko prvi dijeli. Ako oznaka kasnije nije točna, dodirni je i prelazi na sljedećeg. Ako ništa ne odabereš, oznake nema.
3. Ako netko ima zvanje ili belu, dodirni **Zvanje** ispod njegova rezultata.
4. Nakon dijeljenja dodirni **Upis**, odaberi tko je zvao, upiši bodove i dodirni **Spremi**.
5. Za ispravak dodirni redak u popisu.
6. Kad partija završi, dodirni **Nova partija**. Rezultat se tada sprema u **Izbornik**, pa **Povijest partija**.

## Kako se računa

- U troje i u četvero dijeli se 162 boda. U četvero upišeš bodove jedne strane, a u troje dvojice igrača. Ostatak se izračuna sam.
- U dvoje se upisuju bodovi oba igrača.
- Bela vrijedi 20, a štiglja 90 bodova.
- **Pad u dvoje i u četvero:** sve dobiva druga strana. U dvoje se pad računa sam, a u četvero ga označiš gumbom **Pad**.
- **Pad u troje:** onaj tko je zvao mora imati više od druge dvojice zajedno. Ako padne, dobiva 0, a druga dvojica samo svoje bodove.
- **Zvanja i bela u troje** vrijede samo ako je igrač osvojio barem jedan štih.

## Instalacija na mobitel

- **Android (Chrome):** otvori aplikaciju, pa u Izborniku dodirni **Instaliraj aplikaciju**.
- **iPhone (Safari):** dodirni **Podijeli**, pa **Dodaj na početni zaslon**.

## Preuzimanje na računalo

Na vrhu ove stranice odaberi **Code**, pa **Download ZIP**, i raspakiraj datoteku. Ili pomoću Gita:

```
git clone https://github.com/tehnofrik/popisbela.git
```

Zatim otvori `bela.html` u pregledniku. Ne treba ništa instalirati. Instalacija kao aplikacija radi samo s internetske adrese, ne iz preuzete datoteke.

## Gdje se spremaju rezultati

Samo u pregledniku na tvom uređaju, nigdje se ne šalju. Zato se ne prenose s jednog uređaja na drugi, a brisanjem podataka preglednika ili aplikacije mogu se izgubiti.

## Datoteke

| Datoteka | Čemu služi |
|---|---|
| `bela.html` | cijela aplikacija |
| `index.html` | otvara `bela.html` |
| `manifest.json` | podaci za instalaciju |
| `sw.js` | rad bez interneta |
| `popis-*.png` | ikone |
