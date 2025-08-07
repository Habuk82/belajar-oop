class Kendaraan { 
    constructor(nama, roda) {
        this.nama = nama;
        this.roda = roda;
    }

    info() {
        return `Ini adalah ${this.nama}, memiliki ${this.roda} roda.`;
    }
}

class Mobil extends Kendaraan {
    constructor(nama, roda, tipeMesin) {
        super(nama, roda); 
        
        this.tipeMesin = tipeMesin; 
    }
    
    nyalakanMesin() {
        console.log(`Mesin ${this.tipeMesin} dari mobil ${this.nama} menyala! 🚗 Vroom!`);
    }

    info() {
        return `${super.info()} Mesinnya bertipe ${this.tipeMesin}.`;
    }
}

const mobilListrik = new Mobil('Tesla Model S', 4, 'Listrik ⚡️');
const mobilBensin = new Mobil('Toyota Avanza', 4, 'Bensin');


console.log(mobilListrik.info());
mobilListrik.nyalakanMesin();

console.log("---"); 

console.log(mobilBensin.info());
mobilBensin.nyalakanMesin();