function findMovie() {
    var genres = document.getElementsByName("genre");
    var genre;
    var era = document.getElementById("era").value;
    var movie;

    for (var i = 0; i < genres.length; i++) {
        if (genres[i].checked) {
            genre = genres[i].value;
        }
    }

if (genre == "romance" && era == "classic") {
    movie ="Love Jones"; }
    else if (genre == "romance" && era == "modern") {
    movie ="Beyond the Lights"; }
    else if (genre == "romance" && era == "any") {
        movie ="Think Like a Man"; }

else if (genre == "comedy" && era =="classic") {
    movie ="Friday"; }
     else if (genre == "comedy" && era == "modern") {
    movie ="Girls Trip"; }
    else if (genre == "comedy" && era == "any") {
        movie ="The Nutty Professor"; }

else if (genre == "drama" && era == "classic") {
    movie ="American Gangster"; }
    else if (genre == "drama" && era == "modern") {
    movie ="Creed II"; }
    else if (genre == "drama" && era == "any") {
        movie ="Menace II Society"; }

else if (genre == "thriller" && era == "classic") {
    movie ="The Bone Collector"; }
    else if (genre == "thriller" && era == "modern") {
    movie ="The Blackening"; }
    else if (genre == "thriller" && era == "any") {
        movie ="Us"; }

document.getElementById("result").innerHTML = 
"<h3>Your Movie Recommendation</h3>" + "<p>" + movie + "</p>"; 

    }