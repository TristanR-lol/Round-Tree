document.querySelectorAll('.Team').forEach(element => {
    element.addEventListener("click", function() {
        if (element.getAttribute("unset") != null) {
            // Ask for user input of team name via browser popup
            const TeamName = prompt("Enter the name of this team", "Untitled Team")
            if (TeamName != null) {
                element.innerHTML = TeamName || "Untitled Team"
                element.removeAttribute("unset")
            }
        } else if (element.getAttribute("WIN") == null) {
            element.setAttribute("WIN", true)
            element.removeAttribute("LOSE")
        } else {
            element.setAttribute("LOSE", true)
            element.removeAttribute("WIN")
        }
    })
});