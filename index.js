 alert("Welcome to CineVerse Cinemas! 🎬");

 var userage = prompt("Enter your age:");

if (userage >= 18) {
    alert("Your ticket is booked!");
} else {
    alert("Sorry! Phir kabhi aana.");
}

  var bookTicket = prompt("Kya aap aaj ki latest movie ki ticket book karna chahte hain? If yes enter 'yes', if not enter 'no'");

 if (bookTicket == "yes" || bookTicket == "YES" || bookTicket == "Yes") {
    alert("Shukriya! Ticket counter jald hi open hoga. Apni seat reserve rakhein!");
} else {
    alert("Koi baat nahi! Aap hamari 'Now Showing' movies ki list dekh sakte hain.");
}