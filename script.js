let time = 60 * 60;

const timer = setInterval(() => {

let minutes =
Math.floor(time / 60);

let seconds =
time % 60;

document.getElementById("timer")
.innerHTML =
minutes + ":" +
(seconds < 10 ? "0"+seconds : seconds);

time--;

if(time < 0){

clearInterval(timer);

submitExam();

}

},1000);

function submitExam(){

let score = 0;

let answers = [];

if(
document.querySelector(
'input[name="q1"]:checked'
)?.value === "b"
){
score += 2;
answers.push("Q1 ✔");
}
else{
answers.push("Q1 ✘");
}

if(
document.querySelector(
'input[name="q2"]:checked'
)?.value === "a"
){
score += 2;
answers.push("Q2 ✔");
}
else{
answers.push("Q2 ✘");
}

let g1 =
document.getElementById("g1")
.value
.toLowerCase();

if(
g1.includes(
"he can play football"
)
){
score += 4;
answers.push("Grammar1 ✔");
}
else{
answers.push("Grammar1 ✘");
}

let g2 =
document.getElementById("g2")
.value
.toLowerCase();

if(
g2.includes(
"what does ali do on fridays"
)
){
score += 4;
answers.push("Grammar2 ✔");
}
else{
answers.push("Grammar2 ✘");
}

let r1 =
document.getElementById("r1")
.value
.toLowerCase();

if(
r1.includes("fourteen")
){
score += 2;
answers.push("Reading1 ✔");
}
else{
answers.push("Reading1 ✘");
}

let r2 =
document.getElementById("r2")
.value
.toLowerCase();

if(
r2.includes("ahvaz")
){
score += 2;
answers.push("Reading2 ✔");
}
else{
answers.push("Reading2 ✘");
}

let writing =
document.getElementById("writing")
.value;

if(
writing.length > 150
){
score += 4;
answers.push("Writing ✔");
}
else{
answers.push("Writing ✘");
}

let final20 =
(score / 20) * 20;

let grade;

if(final20 >= 18)
grade = "Excellent";

else if(final20 >= 15)
grade = "Good";

else if(final20 >= 10)
grade = "Average";

else
grade = "Need More Practice";

document.getElementById("report")
.innerHTML =

`
<h2>Report Card</h2>

<p>
Student:
${document.getElementById("studentName").value}
</p>

<p>
Score:
${final20.toFixed(1)}
/20
</p>

<p>
Level:
${grade}
</p>

<p>
${answers.join("<br>")}
</p>
`;

window.scrollTo(
0,
document.body.scrollHeight
);

}