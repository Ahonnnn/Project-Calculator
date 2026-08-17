let angkaPertama = "";
let operator = "";
let angkaKedua = "";

let angka = document.querySelector('#angkaLayar');
let angkaTombol = document.querySelectorAll('.angka button');
let operatorTombol = document.querySelectorAll('.operator button');
let tombolSamadengang = document.querySelector('#btn-samadengan');
let tombolClear = document.querySelector('#btn-clear');
let tombolDesimal = document.querySelector('#btn-desimal');
let tombolHapus = document.querySelector('#btn-hapus');


let nilaiLayar = "";

angkaTombol.forEach(function(tombol) {
    
    tombol.addEventListener('click', function(e) {
        let angkaYangDiklik = e.target.textContent;

        if(angkaYangDiklik === "."){
            return;
        }

        nilaiLayar += angkaYangDiklik;

        angka.textContent = nilaiLayar;
    });
});

operatorTombol.forEach(function(tombolOperator) {
    tombolOperator.addEventListener('click', function(e){


        if(angkaPertama !== "" && operator !== "" && nilaiLayar !== "" ) {
            angkaKedua = nilaiLayar;
            let hasil = operate(Number(angkaPertama), operator, Number(angkaKedua));

            if(hasil !== "Error") {
            hasil = Math.round(hasil*1000) / 1000;
            }

            angka.textContent = hasil;
            angkaPertama = hasil;

        } else {
            angkaPertama = nilaiLayar;
        }

        let operatorYangDiklik = e.target.textContent;

        
        operator = operatorYangDiklik;
        

        nilaiLayar = "";
    });
});

tombolSamadengang.addEventListener('click', function(e){    
    angkaKedua = nilaiLayar;

    let hasil = operate(Number(angkaPertama), operator, Number(angkaKedua));

    if(hasil !== "Error") { 
        hasil = Math.round(hasil*1000) / 1000;
    }

    angka.textContent = hasil;

    nilaiLayar = String(hasil);


});

tombolClear.addEventListener('click', function(e){
    angkaPertama = "";
    operator = "";
    angkaKedua = "";
    nilaiLayar = "";

    angka.textContent = "0";
});


tombolDesimal.addEventListener('click', function(e) {

    if(!nilaiLayar.includes(".")) {
        nilaiLayar  += ".";
        angka.textContent = nilaiLayar;
    }

})

tombolHapus.addEventListener('click', function(e) {

    if(nilaiLayar === ""){
        return
    } else{
    nilaiLayar = nilaiLayar.slice(0, -1); 
    angka.textContent = nilaiLayar;
    }

    
})



function tambah(a, b) {
    return  a + b;
}

function kurang(a, b) {
    return  a - b;
}

function kali(a, b) {
    return  a * b;
}

function bagi(a, b) {
    if (b === 0) {
        return "Error";
    } else {
        return  a / b;
    }
}


function operate (angkaPertama, operator, angkaKedua) {
    if (operator === "+"){
        return tambah(angkaPertama, angkaKedua);
    }
    else if (operator === "-"){
        return kurang(angkaPertama, angkaKedua);
    }
    else if (operator === "*"){
        return kali(angkaPertama, angkaKedua);
    }
    else if (operator === "/"){
        return bagi(angkaPertama, angkaKedua);
    }

}

window.document.addEventListener('keydown', function(event){

    let tombolYangDitekan = event.key;

    if(event.key >= '0' && event.key <= '9') {
        nilaiLayar += event.key;
        angka.textContent = nilaiLayar;
    }else if(event.key === 'Enter'){
        tombolSamadengang.click();
    } else if (event.key === 'Backspace') {
        tombolHapus.click();
    } else if (event.key === '.') {
        tombolDesimal.click();
    } else if (event.key === '+' || event.key === '-' || event.key === '*' || event.key === '/') {
        operatorTombol.forEach(function(tombolOp) {

            let tombolKeyboard = event.key;

            if (tombolOp.textContent === tombolKeyboard) {
                tombolOp.click();
            }

        });
    } else if (event.key === 'Delete') {
        tombolClear.click();
    }
    
    else {
        return;
    }

});


 