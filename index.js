function propagateImages() {
    const container = document.querySelector(".container");
    const elementList = container.children;

    const slideList = Array.from(elementList).filter((element) => element.classList.contains("slide"));
    console.log(slideList);

    let currentIndex = 0;

    slideList[currentIndex].style.display = "block";

    function previousBtnListener() {
        const previousBtn = container.querySelector(".previous");
        
        console.log(previousBtn);


        previousBtn.addEventListener("click", () => {

            slideList[currentIndex].style.display = "none";
            console.log(currentIndex);
    
            if (currentIndex > 0) {
               
                currentIndex = currentIndex - 1;
    
            }
            else if (currentIndex === 0) {
                currentIndex = (currentIndex + slideList.length - 1) ;
                console.log(currentIndex);
            }
            slideList[currentIndex].style.display = "block";
            showCurrentActiveSlide(currentIndex);


        });

    }

    previousBtnListener();

    

function nextBtnListener() {

    const nextBtn = container.querySelector(".next");
    console.log(nextBtn);
    

    nextBtn.addEventListener("click", () => {
        
        
        slideList[currentIndex].style.display = "none";

        currentIndex = (currentIndex + 1 ) % slideList.length;

        slideList[currentIndex].style.display = "block";
        showCurrentActiveSlide(currentIndex);
        
    });
}

nextBtnListener();




    const intervalId = setInterval(() => {
        setImageRotation(slideList, currentIndex);

    }, 5000);

goToAnotherSlide(slideList, currentIndex);
    

}

    

function setImageRotation(imageList) {
    let currentIndex = 0;
    
    for (let i = 0; i < imageList.length; i++) {
        
        console.log(i, imageList[i]);
        if ( imageList[i].style.display === "block") {
            //console.log(imageList[i]);
            //console.log(i);
            currentIndex = i;
            break;
        }
    }
        


    //console.log(currentVisibleImageIndex);

    imageList[currentIndex].style.display = "none";

    currentIndex = (currentIndex + 1 ) % imageList.length;

    imageList[currentIndex].style.display = "block";
    
    showCurrentActiveSlide(currentIndex);
    
}

function showCurrentActiveSlide(currentIndex) {
    const dots = document.querySelectorAll(".dot");

    dots.forEach((dot) => {
        if (dot.dataset.slide == currentIndex) {
            dot.classList.add("active");
        }else {
            dot.classList.remove("active");
        }
    })
    
}
//showCurrentActiveSlide();

function goToAnotherSlide (imageList) {

    
    const dots = document.querySelectorAll(".dot");

    dots.forEach((dot) => {
        dot.addEventListener("click", (event) => {
            event.preventDefault();
            event.stopPropagation();
            const slideIndex = parseInt(event.currentTarget.dataset.slide);
            console.log(slideIndex);

            if (!isNaN(slideIndex)) {
                for (let i = 0; i < imageList.length; i++) {
                    imageList[i].style.display = "none";
                }

                imageList[slideIndex].style.display = "block";
                showCurrentActiveSlide(slideIndex);
            }
        });
    });


}

//goToAnotherSlide();

propagateImages();