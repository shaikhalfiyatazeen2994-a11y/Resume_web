const cards = document.querySelectorAll(".card");

window.addEventListener("scroll", () => {
    cards.forEach(card => {
        const cardTop = card.getBoundingClientRect().top;
        if (cardTop < window.innerHeight - 50) {
            card.style.opacity = "1";
            card.style.transform = "translateY(0)";
        }
    });
});

cards.forEach(card => {
    card.style.opacity = "0";
    card.style.transform = "translateY(50px)";
    card.style.transition = "0.6s ease";
});

function showCertificate(cert){

let image = document.getElementById("certificateImage")
let popup = document.getElementById("certificatePopup")

if(cert == "python-cert"){
image.src = "certificates/python.jpg"
}

if(cert == "c-cert"){
image.src = "certificates/c.jpg"
}

if(cert == "ml-cert"){
image.src = "certificates/ml.jpg"
}

popup.style.display = "flex"
}

function closeCertificate(){
document.getElementById("certificatePopup").style.display = "none"
}