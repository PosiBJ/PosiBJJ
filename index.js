/*document.getElementById("mysubmit").onclick = function(){
username = document.getElementById("userinput").value;
    document.getElementById("log in").textContent = `Welcome to the home page, ${username}`;
} */

const submit = document.getElementById("mysubmit");

submit.onclick = function(){
    username = document.getElementById("userinput").value;
    document.getElementById("log in").textContent = `Welcome to the home page ${username}`;
}