let mainboxofwise = document.querySelector(".mainboxofwise")
let cardcontent = document.getElementById("descard")

function display(Data) {
    mainboxofwise.innerHTML = ""
    for (let i of Data) {
        mainboxofwise.innerHTML += `
        <div class="newcard">
             <img src="${i.urlToImage}" alt="" id="newimage">
             <h3 class="author">${i.author}</h3>
             <h2>${i.title}</h2>
             <h4 class="description">${i.description}</h4>
             <p class="content">${i.content}</p>
             <button class="readbtn" id="readmore" >Read More</button>
         </div>
        `
    }

    // ✅ Yaha par event listener lagao (jab cards ban gaye uske baad)
    let readbtn = document.querySelectorAll(".readbtn")
    let descard = document.getElementById("descard")
    readbtn.forEach(button => {
        button.addEventListener("click", (e) => {
            let datas = e.target.closest(".newcard")
            New(datas)
             descard.style.display = "block"
             mainboxofwise.style.display = "none"

        })
    })
}

async function getnewdata(topic) {
    let Res = await fetch(`https://newsapi.org/v2/everything?q=${topic}&sortBy=publishedAt&apiKey=02bbb30a5daf4fc2afb4b097c72c9f78`)
    let data = await Res.json()
    console.log(data)
    display(data.articles)
}
getnewdata("india")

function searchNews() {
    let topic = SearchInput.value
    getnewdata(topic)
}

let home = document.getElementById("home")
home.addEventListener("click", function () { getnewdata("india") })

let business = document.getElementById("business")
business.addEventListener("click", function () { getnewdata("business") })

let entertainment = document.getElementById("entertainment")
entertainment.addEventListener("click", function () { getnewdata("entertainment") })

let Sport = document.getElementById("Sport")
Sport.addEventListener("click", function () { getnewdata("sport") })

let health = document.getElementById("health")
health.addEventListener("click", function () { getnewdata("health") })

let scince = document.getElementById("scince")
scince.addEventListener("click", function () { getnewdata("science") })

let tegory = document.getElementById("tegory")
tegory.addEventListener("click", function () { getnewdata("technology") })

let ai = document.getElementById("ai")
ai.addEventListener("click", function () { getnewdata("ai") })

let New = productbox => {
    let imgsrc = productbox.querySelector("img").src
    let author = productbox.querySelector(".author").textContent
    let discription = productbox.querySelector(".description").textContent
    let content = productbox.querySelector(".content").textContent
    
    let cardbox = document.createElement("div")
    cardbox.classList.add("card-box")
    cardbox.innerHTML = `
          <img src="${imgsrc}" class="card-img">
          <h2 class="readauthor">${author}</h2>
          <div class="readdiscriptinn">${discription}</div>
          <div class="readcontent">${content}</div>
    `;

    cardcontent.appendChild(cardbox)

}

