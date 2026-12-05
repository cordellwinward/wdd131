// GET https://www.paintcolorhq.com/api/color-match?hex=7F9B8E


const paintColorForm = document.querySelector("#paint-color-select")
paintColorForm.addEventListener("submit", async event => {
    event.preventDefault();
    console.log("event listener works");
    const color = paintColorForm.paintColor.value.trim().toUpperCase().replace("#", "");
    const hexPattern = /^[0-9A-F]{6}$/
    if (hexPattern.test(color)){
        console.log(color);
        matches = await getPaintColorMatches(color);
        LoadMatchesOnPage(matches)
    }
})


async function getPaintColorMatches(hexCode){
    const url = `https://www.paintcolorhq.com/api/color-match?hex=${hexCode}`;
    console.log(url);
    const response = await fetch(url);
    const data = await response.json();
    console.log(data.matches);
    return data.matches;
}

function LoadMatchesOnPage(matches){
    const paintMatchesHTML = document.querySelector(".paint-matches");
    let replacementHTML = "";
    matches.forEach(item => {
        console.log(item)
        replacementHTML += `
        <article>
            <div class="color-sample" style="background-color: ${item.hex}"></div>
            <h2 class="color-name">${item.name}</h2>
            <p class="hex-code">Hex Code: ${item.hex}</p>
            <p class="brand">Brand: ${item.brandName}</p>
        </article>
        `;
    });
    paintMatchesHTML.innerHTML = replacementHTML;
}

// call api
// update inner html


//update html results

// <article>
//     <div class="color-sample"></div>
//     <h2 class="color-name">Color Name</h2>
//     <p class="hex-code">Color Hex Code</p>
//     <p class="brand">Brand Name</p>
// </article>