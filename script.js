function showMessage() {
    document.getElementById("message").innerHTML =
    "Murakaza neza to Burundi Hub 🇧🇮";
    document.getElementById("date").innerHTML =
new Date();
}
function showFact() {
    document.getElementById("fact").innerHTML =
    "Burundi gained independence in 1962.";
}
function welcomeUser() {
    document.getElementById("message").innerHTML =
    "Welcome to Burundi Hub, dear visitor!";
}
function searchSection() {

    let keyword =
    document.getElementById("searchInput").value.toLowerCase();

    if (keyword === "history") {
        location.href = "#history";
    }

    if (keyword === "cities") {
        location.href = "#cities";
    }

    if (keyword === "economy") {
        location.href = "#economy";
    }

    if (keyword === "politics") {
        location.href = "#politics";
    }

    if (keyword === "provinces") {
        location.href = "#provinces";
    }

    if (keyword === "genz") {
        location.href = "#genz";
    }

    if (keyword === "quickfacts") {
        location.href = "#quickfacts";
    }

}
function goTop() {

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

}
window.addEventListener("scroll", function(){

    let sections = document.querySelectorAll(".section");

    sections.forEach(function(section){

        let position = section.getBoundingClientRect().top;

        let screenHeight = window.innerHeight;


        if(position < screenHeight - 100){

            section.classList.add("show");

        }

    });

});