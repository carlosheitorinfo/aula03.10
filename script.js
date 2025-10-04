const formulario = document.querySelector('form');

formulario.addEventListener('submit', function (event) {
event.preventDefault();
let login = formulario.usuario.value;
let senha = formulario.senha.value;
let loginCerto = 'heitor';
let senhaCerta = '123456';
console.log(login,senha)

if (login === loginCerto) {
    if (senha === senhaCerta) {
        console.log('login e senha corretos')
        window.location.href = 'inicial.html'
    } else {
        alert('login e senha incorretos')
} 
}else {
        alert('login e senha incorretos')
    }
   
})