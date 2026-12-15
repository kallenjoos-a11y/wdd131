let cardSection = document.querySelector('#scripture-list');
let startButton = document.querySelector(".start-button");
const BASE = "https://openscriptureapi.org/api/scriptures/v1/lds/en";
let level = 0;

const referenceType = {
    scripture: { getBook: data => data.book, getChapters: data => [data.chapters[0].start, data.chapters[0].end], getVerses: data => [data.chapters[0].verses[0].start, data.chapters[0].verses[0].end], reference: data => `${BASE}/book/${data.book}/${data.chapters[0].start}/${data.chapters[0].verses[0].start}`, name: "Hi dawg"}
}

// I did get AI's help on how to iterate through the API well
const levels = [
  { getList: data => data.volumes,        label: v => v.title,                    next: v => `${BASE}/volume/${v._id}` },
  { getList: data => data.books,          label: b => b.title,                    next: b => `${BASE}/book/${b._id}`},
  { getList: data => data.chapters,       label: (c, i) => `${i+1}`,              next: (c, i, data) => `${BASE}/book/${data._id}/${i + 1}` },
  { getList: data => data.chapter.verses, label: (v, i) => `${i + 1}. ${v.text}`, next: (v, i, data) => `${BASE}/book/${data.book._id}/${data.chapter.number}/${i + 1}` }
  ]

const scriptureCategories = [
    {
        _id: "scriptures",
        title: "Scriptures",
        endpoint: `${BASE}/volumes`,
    },
    {
        _id: "generalconference",
        title: "General Conference",
        endpoint: "https://openscriptureapi.org/api/conference/v1/lds/en/conferences",
    },
    {
        _id: "comefollowme",
        title: "Come Follow Me",
        endpoint: "https://openscriptureapi.org/api/manuals/v1/lds/en/year", 
    }
];

async function getUrl(url) {
    const res = await fetch(url);
    return res.json();
}

async function display(obj) {
  let item = await getUrl(obj);
  cardSection.replaceChildren();

  console.log(item)

  let recipe = levels[level]
  let boss = recipe.getList(item)

  console.log(boss)
  boss.forEach((scriptureSrc, i) => {
    let scriptureCard = `
      <button class="scripture-card" type="button" data-endpoint="${recipe.next(scriptureSrc, i, item)}">
        <h3>${recipe.label(scriptureSrc, i)}</h3>
      </button>
    `;

    cardSection.innerHTML += scriptureCard;
  });

  level++;
  console.log(level);
}

function initialDisplay() {
    scriptureCategories.forEach((scriptureSrc) => {
    let scriptureCard = `
      <button class="scripture-card" type="button" data-endpoint="${scriptureSrc.endpoint}">
        <h3>${scriptureSrc.title}</h3>
      </button>
    `;

    cardSection.innerHTML += scriptureCard;
  });
}

async function displayReferences(clickedCard) {
    let url = await getUrl(clickedCard.dataset.endpoint);
    let sidePanel = document.querySelector('#side-references');
    sidePanel.replaceChildren();

    if (url.crossReferences?.length > 0) {
        for (const reference of url.crossReferences) {
            let ref = reference.references[0];
            let recipe = referenceType[ref.type];

            if(recipe){
                let refData = await getUrl(recipe.reference(ref));
                let panelItem = document.createElement('p');
                panelItem.textContent = `${reference.prettyString}: ${refData.text}`;
                sidePanel.append(panelItem);
            }
            if(clickedCard.children.length === 0){
                let referenceElement = document.createElement('h3');
                referenceElement.textContent = reference.prettyString;
                clickedCard.append(referenceElement);
            }
        };
        sidePanel.classList.add('is-open');
    }

    if (url.jstReferences?.length > 0) {
        url.jstReferences.forEach((reference) => {
            let referenceElement = document.createElement("h4");
            referenceElement.textContent = reference.prettyString;
            clickedCard.append(referenceElement);
        });
    }
}

homePage();

document.querySelector(".header-img").addEventListener('click', () => {
    cardSection.replaceChildren();
    homePage();
});

cardSection.addEventListener('click', async (event) => {
  const clickedCard = event.target.closest('.scripture-card');
  if (!clickedCard) return;
  if(level == 4){
    displayReferences(clickedCard);
    return;
  }

  const nextEndpoint = clickedCard.dataset.endpoint;
  display(nextEndpoint);
});

function homePage(){
    let startingHtml = `
        <h1>Welcome to VerseLink! Click below to start studying!"</h1>
        <img class="jesus-img" src="images/jesus.svg" alt="Picture of Jesus with His arms stretched out">
        <button class="start-button" type="button">Start Studying!</button>
    `
    document.querySelector("#starting-page").innerHTML = startingHtml;
}

if(startButton){
    startButton.addEventListener('click', (event) =>{
        console.log("you clicked")
        document.querySelector("#starting-page").replaceChildren();
        initialDisplay();
    })
}


