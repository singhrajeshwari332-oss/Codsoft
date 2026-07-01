const display = document.getElementById("display");

const buttons = document.querySelectorAll("button");

// Loop through all buttons
buttons.forEach(function(button){

    // Event Listener
    button.addEventListener("click", function(){

        let value = this.innerText;

        // Clear Screen
        if(value === "AC"){
            display.value = "";
        }

        // Delete Last Character
        else if(value === "DEL"){
            display.value = display.value.slice(0,-1);
        }

        // Calculate Result
        else if(value === "="){

            try{
                display.value = eval(display.value);
            }

            catch{
                display.value = "Error";
            }

        }

        // Append Input
        else{
            display.value += value;
        }

    });

});