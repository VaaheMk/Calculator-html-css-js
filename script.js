const input = document.querySelector('.display');
const buttons = document.querySelectorAll('.calculator-buttons button');

buttons.forEach(elem=>{
    elem.addEventListener('click', (event)=>{
        const value = event.target.innerText;

        switch(value){
            case 'C': input.value = ''; break;
            case '<': input.value = input.value.slice(0, -1); break;
            case '+/-': input.value = -input.value; break;
            case '=': input.value = eval(input.value); break;
            case '%' : input.value = eval(input.value) / 100; break;
            default: input.value +=value; break;
        }
    })
})