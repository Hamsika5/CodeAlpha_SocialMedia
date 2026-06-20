let posts=0;

let likes=0;

let followers=0;

let username="";

function login(){

const user=

document
.getElementById(
"user"
)
.value;

username=user;

updateProfile();

document
.getElementById(
"welcome"
)
.innerHTML=

`

<h2>

Welcome ${user}

</h2>

<textarea
id="post"
placeholder=
"Write Post"
>

</textarea>

<br><br>

<button
onclick=
"createPost()"
>

Post

</button>

`;

}

async function createPost(){

posts++;

updateProfile();

const post =

document
.getElementById(
"post"
)
.value;

await fetch(

"http://localhost:5000/posts",

{

method:"POST",

headers:{

"Content-Type":

"application/json"

},

body:

JSON.stringify({

post

})

}

);

document
.getElementById(
"postBox"
)
.innerHTML +=

`

<div>

<p>

${post}

</p>

<button
onclick="like(this)"
>

❤️ Like

</button>

<span>

0

</span>

</div>

`;

}

function like(btn){

let count =

btn.nextElementSibling;

count.innerText =

parseInt(
count.innerText
)+1;

likes = likes + 1;

updateProfile();

}

function updateProfile(){

document
.getElementById(
"profile"
)
.innerHTML=

`

<h3>

👤 ${username}

</h3>

<p>

Posts: ${posts}

</p>

<p>

Likes: ${likes}

<p>

Followers: ${followers}

</p>

<button
onclick="follow()"
>

Follow

</button>

</p>

`;

}

function follow(){

followers++;

updateProfile();

}

function comment(btn){

let input =

btn.previousElementSibling;

let area =

btn.nextElementSibling;

area.innerHTML +=

`

<p>

${input.value}

</p>

`;

input.value="";

}

window.onload = async ()=>{

const res =

await fetch(

"http://localhost:5000/posts"

);

const data =

await res.json();

data.forEach(

(item)=>{

document
.getElementById(
"postBox"
)
.innerHTML +=

`

<div>

<p>

${item.post}

</p>

</div>

`;

}

);

}