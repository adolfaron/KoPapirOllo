let jatekosPont = 0;
let gepPont = 0;
let gepMutat = "img/ures.png";
let eredmeny = "Válassz!";
let nev; 
let emailCim;
let kijott = false;
let kiir = "";
let adatok = [];

document.addEventListener("DOMContentLoaded", () => {
    //localStorage.removeItem("adatok");console.log("adatok törölve")
    if(nev == null || emailCim == null){
        document.getElementById("app").style.display = "none";
    }
    else{
        document.getElementById("form").style.display = "none";
    }
    frissit();
    adatok = JSON.parse(localStorage.getItem("adatok"))
    if (adatok == null){
        adatok = [
            {
                nev: "superadmin",
                email: "superadmin@admin.hu",
                nyeresSzam: 0
            }
        ]
        localStorage.setItem("adatok", JSON.stringify(adatok))
        console.log("adatok mentve")
    }
})

function regisztralas(){
    let form = document.getElementById("form");

    if (!form.reportValidity()) {
        return;
    }
    emailCim = document.getElementById("emailBe").value;
    nev = document.getElementById("nevBe").value;
    if (emailCim == "" || nev == ""){
        console.log("rossz név")
        kiir ="Név és E-mail cím megadása kötelező!";
        frissit();
        return;
    }
    
    if (!/^\p{L}+$/u.test(nev)){
        console.log("nem csak betű")
        kiir ="A névba csak betűk lehetnek!";
        frissit();
        return
    }
    if (nev.length < 8 || nev.length > 20){
        console.log("rossz név hossz")
        kiir ="nem megfelelő hosszúságú név (8-20)"
        frissit();
        return
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]/.test(emailCim)){
        console.log("Rossz e-mail");
        kiir = "Nem megfelelő formátumú e-mail"
        frissit()
        return
    }

    let ujfelh = {};
    ujfelh.nev = nev;
    ujfelh.email = emailCim;
    ujfelh.nyeresSzam = 0;
    let hiba = false;
    adatok.forEach(adat =>{
        if (adat.nev == nev){
            kiir = "ilyen név már létezik, adjon meg másikat!"
            console.log("már van név")
            hiba = true
        }
        else if(adat.email == emailCim){
            kiir = "ilyen e-mail címmel már van regisztrált felhasználó, adjon meg másikat!"
            console.log("már van emailcím")
            hiba = true
        }
        frissit();
        
    })
    if (!hiba){
        adatok.push(ujfelh)
        localStorage.setItem("adatok", JSON.stringify(adatok))
        console.log("adatok mentve")

        document.getElementById("app").style.display = "";
        frissit();
        document.getElementById("form").style.display = "none";
    }

    
}

function bejelentkezes(){
    
    emailCim = document.getElementById("emailBe").value;
    nev = document.getElementById("nevBe").value;
    if (emailCim == "" || nev == ""){
        console.log("rossz név")
        kiir ="Név és E-mail cím megadása kötelező!";
        frissit();
        return;
    }

    
    let hiba = true;
    adatok.forEach(adat =>{
        if (adat.nev == nev && adat.email == emailCim){
            console.log("Sikeres bejelentkezés")
            hiba = false
        }
        
    })
    if (!hiba){
        document.getElementById("app").style.display = "";
        frissit();
        document.getElementById("form").style.display = "none";
    }
    else{
        kiir = "Nincs ilyen felhasználónév és e-mail pár!"
        frissit();
    }
}

function kepkatt(kepId, id){
    if (kijott) return;
    let kepek = document.querySelectorAll(".lehetosegek img")
    kepek.forEach(kep => {kep.style.border = ""})
    let kep = document.getElementById(id);
    kep.style.border = "5px solid red";
    let random = Math.floor(Math.random() * 3) + 1;
    gepMutat = ["img/ko.png", "img/papir.png", "img/ollo.png"][random-1]
    if(kepId == random){
        eredmeny = "Döntetlen!";
    }
    else if((kepId == 1 && random == 3) || (kepId == 2 && random == 1) || (kepId == 3 && random == 2)){
        eredmeny = "Nyertél!";
        jatekosPont++;
    }
    else {
        eredmeny = "Vesztettél!";
        gepPont++;
    } 
    let ujrakezd = document.getElementById("ujrakezd")
    if (jatekosPont >= 10){
        kijott = true;
        eredmeny = nev+"nyerte a játékot!";
        ujrakezd.style.display = "block";
        adatok.forEach(adat =>{
            if (adat.nev == nev){
                adat.nyeresSzam++;
            }
        });
        localStorage.setItem("adatok", JSON.stringify(adatok))
        console.log("adatok mentve")
    }
    else if(gepPont >= 10){
        kijott = true;  
        eredmeny = "A gép nyerte a jáátékot!";
        ujrakezd.style.display = "block";
    }
    frissit()
}



function ujrakezd(){
    kijott = false;
    jatekosPont = 0;
    gepPont = 0;
    eredmeny = "";
    frissit()
    document.getElementById("ujrakezd").style.display = "none";
    let kepek = document.querySelectorAll(".lehetosegek img")
    kepek.forEach(kep => {kep.style.border = ""})

}

const app = Vue.createApp({
    data() {
        return {
            jatekosPont: jatekosPont,
            gepPont: gepPont,
            gepMutat: gepMutat,
            eredmeny: eredmeny,
            nev: nev,
            kiir: kiir
        }
    },
});

const vm = app.mount("#egesz");

function frissit() {
    Object.assign(vm, {
        jatekosPont,
        gepPont,
        gepMutat,
        eredmeny,
        nev,
        kiir
    });
}