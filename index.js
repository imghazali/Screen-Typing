// let text = document.querySelector('#text');
let h3 = document.querySelector('h3');

// text.addEventListener('input' , function(dets){
//     console.log(dets)
//     h3.textContent = dets.data;
//     h3.style.color = 'black'
// })
window.addEventListener('keydown', function(dets){
    if(dets.key === " "){
        h3.textContent = "SPACE";
    }else{
        h3.textContent = dets.key;
    }
})