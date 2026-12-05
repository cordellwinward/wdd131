const paintColorForm = document.querySelector("#paint-color-select")
CallAndLoadDataFromAPI()


paintColorForm.addEventListener("submit", async event => {
    event.preventDefault();
    CallAndLoadDataFromAPI()
    }
)

async function CallAndLoadDataFromAPI() {
    const color = paintColorForm.paintColor.value.trim().toUpperCase().replace("#", "");
    const hexPattern = /^[0-9A-F]{6}$/
    if (hexPattern.test(color)){
        console.log(color);
        matches = await GetPaintColorMatches(color);
        LoadMatchesOnPage(matches)
    }
}


async function GetPaintColorMatches(hexCode){
    const url = `https://www.paintcolorhq.com/api/color-match?hex=${hexCode}`;
    console.log(url);
    const response = await fetch(url);
    const data = await response.json();
    console.log(data.matches);
    return data.matches;
}

function LoadMatchesOnPage(matches){
    const paintMatchesHTML = document.querySelector(".paint-matches");
    let replacementHTML = "<h2>Closest Matches</h2>";
    matches.forEach(item => {
        console.log(item)
        replacementHTML += `
        <article>
            <div class="color-sample" style="background-color: ${item.hex}"></div>
            <h3 class="color-name">${item.name}</h2>
            <p class="hex-code">Hex Code: ${item.hex}</p>
            <p class="brand">Brand: ${item.brandName}</p>
        </article>
        `;
    });
    paintMatchesHTML.innerHTML = replacementHTML;
}
