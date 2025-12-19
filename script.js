function abrirAba(id){
    let abas = document.getElementsByClassName('aba');
    for(let i = 0; i < abas.length; i++){
        abas[i].style.display = 'none';
    }
    document.getElementById(id).style.display = 'block';
}

function abrirAbaProtegida(){
    let senha = prompt('Digite a senha:');
    if(senha === 'GustavoPicudo123'){
        abrirAba('protegida');
    }else{
        alert('Senha incorreta');
    }
}

abrirAba('inicio');
