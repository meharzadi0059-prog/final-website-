const tools = [

{ name:"ChatGPT", category:"Writing", url:"https://chat.openai.com", img:"images/chatgpt.png" },
{ name:"Grammarly", category:"Writing", url:"https://grammarly.com", img:"images/grammarly.png" },
{ name:"Jasper", category:"Writing", url:"https://jasper.ai", img:"images/jasper.png" },
{ name:"Copy.ai", category:"Writing", url:"https://copy.ai", img:"images/copyai.png" },
{ name:"Quillbot", category:"Writing", url:"https://quillbot.com", img:"images/quillbot.png" },
{ name:"Writesonic", category:"Writing", url:"https://writesonic.com", img:"images/writesonic.png" },

{ name:"Midjourney", category:"Image", url:"https://midjourney.com", img:"images/midjourney.png" },
{ name:"Canva", category:"Image", url:"https://canva.com", img:"images/canva.png" },
{ name:"Remove.bg", category:"Image", url:"https://remove.bg", img:"images/removebg.png" },

{ name:"Runway", category:"Video", url:"https://runwayml.com", img:"images/runway.png" },
{ name:"Synthesia", category:"Video", url:"https://synthesia.io", img:"images/synthesia.png" },
{ name:"Lumen5", category:"Video", url:"https://lumen5.com", img:"images/lumen5.png" },
{ name:"Kaiber", category:"Video", url:"https://kaiber.ai", img:"images/kaiber.png" },
{ name:"Descript", category:"Video", url:"https://descript.com", img:"images/descript.png" },

{ name:"Notion AI", category:"Productivity", url:"https://notion.so", img:"images/notion.png" },
{ name:"Claude", category:"Productivity", url:"https://anthropic.com", img:"images/claude.png" },
{ name:"Perplexity", category:"Productivity", url:"https://perplexity.ai", img:"images/perplexity.png" },
{ name:"Fireflies", category:"Productivity", url:"https://fireflies.ai", img:"images/fireflies.png" },
{ name:"Beautiful.ai", category:"Productivity", url:"https://beautiful.ai", img:"images/beautiful.png" }

];

const container = document.getElementById("toolsContainer");
const pagination = document.getElementById("pagination");
const searchInput = document.getElementById("searchInput");

let currentPage = 1;
const itemsPerPage = 6;
let filteredTools = [...tools];

function displayTools(){
    container.innerHTML="";

    const start = (currentPage - 1) * itemsPerPage;
    const end = start + itemsPerPage;
    const pageItems = filteredTools.slice(start, end);

    pageItems.forEach(tool => {
        container.innerHTML += `
        <a href="${tool.url}" target="_blank" class="tool-link">
            <div class="card">
                <img src="${tool.img}" alt="${tool.name}">
                <h3>${tool.name}</h3>
                <p>${tool.category} Tool</p>
            </div>
        </a>
        `;
    });

    setupPagination();
}

function setupPagination(){
    pagination.innerHTML="";
    const pageCount = Math.ceil(filteredTools.length / itemsPerPage);

    for(let i=1; i<=pageCount; i++){
        const btn = document.createElement("button");
        btn.innerText = i;

        if(i === currentPage){
            btn.classList.add("active");
        }

        btn.addEventListener("click", () => {
            currentPage = i;
            displayTools();
        });

        pagination.appendChild(btn);
    }
}

function filterCategory(category){
    currentPage = 1;

    if(category === "All"){
        filteredTools = [...tools];
    } else {
        filteredTools = tools.filter(tool => tool.category === category);
    }

    displayTools();
}

searchInput.addEventListener("keyup", () => {
    const value = searchInput.value.toLowerCase();
    filteredTools = tools.filter(tool =>
        tool.name.toLowerCase().includes(value)
    );
    currentPage = 1;
    displayTools();
});

displayTools();
