// display function
function display(val){
    
    document.getElementById('result').value += val

    return val

}
// Main logic
function solve(){

    let x = document.getElementById('result').value
    
    // adding some error handling which is a good practice in unsure code such as the one below for good safety measures
  try {
    let y = eval(x);
  }
    catch (error) {
        throw new Error("failed to calc");
    } 

    document.getElementById('result').value = y

    return y
}
// Erase the screen
function clearScreen(){

    document.getElementById('result').value = ''

}
