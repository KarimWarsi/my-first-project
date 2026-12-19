// Contact Button

function contactMessage() {

    alert("Thank you for visiting my portfolio! Let's connect.");

}


// Welcome Message

console.log("Welcome to Karim Warsi's Portfolio!");


// Smooth Navigation

document.querySelectorAll('nav a').forEach(function(link) {

    link.addEventListener('click', function() {

        console.log("Navigation clicked: " + link.textContent);

    });

});