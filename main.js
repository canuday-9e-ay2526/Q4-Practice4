function OpenGate(){
    let carCounter=0;
    const maxCars = 67;
    
    while (carCounter < maxCars) {
        window.alert("Car Number " + carCounter + " is entering");
        carCounter += 1;
    }
    window.alert("garage is full");
}