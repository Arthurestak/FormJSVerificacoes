class ValidaForm{
    constructor(){
        this.formulario = document.querySelector('.formulario')
        this.eventos();
    }
    eventos(){
        this.formulario.addEventListener('submit', e => {
            this.handleSubmit(e)
        })
    }

    handleSubmit(e){
        e.preventDefault()
        const camposValidos = this.camposValidos()
    }

    camposValidos(){
        for(let campo of this.formulario.querySelectorAll('.Campo')){
            if(!campo.value && !campo.nextElementSibling.classList.contains("divErro")){
                this.criaErro(campo, `${campo.className} não pode estar vazio!`)                
            }
            else if(campo.value && campo.nextElementSibling.classList.contains('divErro')){
                campo.nextElementSibling.remove()
            }
        }
    }

    

    criaErro(campo,mensage){
        const div = document.createElement('div')
        div.classList.add('divErro')
        div.innerText = mensage
        div.style.color = 'red'
        campo.insertAdjacentElement('afterend',div)
    }
}
const v1 = new ValidaForm()


// constructor(name,surname,cpf,user,email,password){
//     this.name = name
//     this.surname = surname
//     this.cpf = cpf
//     this.user = user
//     this.email = email
//     this.password = password
//     this.confirmPassword = false
// }