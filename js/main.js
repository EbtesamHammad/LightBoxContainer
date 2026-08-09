var imgList = Array.from(document.querySelectorAll('#modal img'))
var lightBoxContainer = document.querySelector('#lightBoxContainer')
var closeBtn = document.querySelector('#closeBtn')
var imgIndex;
for (var i = 0; i < imgList.length; i++){
    imgList[i].addEventListener('click', function (e) {
        imgIndex = imgList.indexOf(e.target);
      
        
        lightBoxContainer.classList.replace("d-none", "d-flex")
        var imgSrc = e.target.getAttribute("src");
        lightBoxContainer.firstElementChild.style.backgroundImage = `url(${imgSrc})`
        
        
    })
}
closeBtn.addEventListener('click', function (e) {
    e.stopPropagation()
    close();
})
lightBoxContainer.addEventListener('click', function (e) {
    close()
})
lightBoxContainer.firstElementChild.addEventListener('click', function (e) {
    e.stopPropagation()
})

function close() {
    lightBoxContainer.classList.replace('d-flex','d-none')
    
}
closeBtn.nextElementSibling.addEventListener('click', function (e) {
    e.stopPropagation()
    slide(1);
    
})
closeBtn.previousElementSibling.addEventListener('click', function (e) {
    e.stopPropagation()
    slide(-1);
})
function slide(step) {
    
    imgIndex += step;
    if (imgIndex == imgList.length) {
        imgIndex = 0;
    }
    else if (imgIndex < 0) {
        imgIndex = imgList.length-1;
    }
    console.log(imgIndex);
    var imgSrc = imgList[imgIndex].getAttribute('src')
    lightBoxContainer.firstElementChild.style.backgroundImage = `url(${imgSrc})`
}

// function next() {
    
//     imgIndex += 1;
//     if (imgIndex == imgList.length) {
//         imgIndex = 0;
//     }
//     console.log(imgIndex);
//     var imgSrc = imgList[imgIndex].getAttribute('src')
//     lightBoxContainer.firstElementChild.style.backgroundImage = `url(${imgSrc})`
// }

// function prev() {
//     imgIndex -= 1;
//     if (imgIndex < 0) {
//         imgIndex = imgList.length-1;
//     }
//     console.log(imgIndex);
//     var imgSrc = imgList[imgIndex].getAttribute('src')
//     lightBoxContainer.firstElementChild.style.backgroundImage = `url(${imgSrc})`
// }