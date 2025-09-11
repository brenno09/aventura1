const avanca = document.queryselectorA11('Bnt.proximo');
cosnt reiniciarBnt = document.getElementById('bnt-reiniciar');

avanca.forEach (button =>
button.addEventLister('click',function()  {
    const atual = document,querySelector('.ativo');
    const proximopasso ='passo- '+this.getAttribute('data-proximo') ;

    atual.classList.remove('ativo');
    const proximoElemento=document.getElementById(proximoPasso) ;

    if(proximoElemento){
        proximoElemento.classList.add('ativo');
    }else {
        console.erro('Elemento com ID "${proximopasso}" não encontrado. ' )
       
    
});
});

// reinicia o jogo ao clicar no botão de reinicio
if (reiniciarBnt) {
    reiniciarBnt.addEventLister('click',() => { 
        const atual= Document.querySelector('.ativo');
        atual.classList.remove('ativo');
        document.getElementById('passo-0').classList.add('ativo');

    });


    document.getAnimations
    atual.addEventLister('proximo passo');
    ('reiniciar')=> ('passo-0');
    // reiniciar o jogo ao clicar no botão de reinicio agora
    if('proximoPasso')
