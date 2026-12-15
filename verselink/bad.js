let cardSection = document.querySelector('#scripture-list');
const BASE = "https://openscriptureapi.org/api/scriptures/v1/lds/en";
const currLevel = levels[0];

// I did have AI help me with this object. I just didn't want to write a ton
// of if statements. This is all I had it write.
const levels = [
  { listKey: "volumes",        label: v => v.title,                    next: v => `${BASE}/volume/${v._id}` },
  { listKey: "books",          label: b => b.title,                    next: b => `${BASE}/book/${b._id}` },
  { listKey: "chapters",       label: (c, i) => `Chapter ${i + 1}`,    next: (b, i) => `${BASE}/book/${b._id}/${i + 1}` },
  { listKey: "chapter.verses", label: (v, i) => `${i + 1}. ${v.text}`, next: null }
]
const scriptureCategories = [
    {
        _id: "scriptures",
        title: "Scriptures",
        next: `${BASE}/volumes`,
        level: 0
    },
    {
        _id: "generalconference",
        title: "General Conference",
        endpoint: "/api/conference/v1/lds/en/conferences",
        level: 0
    },
    {
        _id: "comefollowme",
        title: "Come Follow Me",
        endpoint: "/api/manuals/v1/lds/en/year", 
        level: 0
    }
];

async function getUrl(url){
    const res = await fetch(
    url
  );
  let result = await res.json();
  return result.volumes;
}

function initialDisplay(obj){
    console.log(obj);
    cardSection.replaceChildren();
    obj.forEach((scriptureSrc) => {
    let scriptureCard = `
    <button class="scripture-card" type="button" data-endpoint="${scriptureSrc.next}">
        <h3>${scriptureSrc.title}</h3>
    </button>
    `;

    cardSection.innerHTML += scriptureCard;
});
}

function display(items){
    cardSection.replaceChildren();
    items.forEach((item, i) => {
    let scriptureCard = `
    <button class="scripture-card" type="button" data-endpoint="${scriptureSrc.next}">
        <h3>${item.label}</h3>
    </button>
    `;

    cardSection.innerHTML += scriptureCard;
});
}

initialDisplay(scriptureCategories);

cardSection.addEventListener('click', async function (event) {
    let targetName = event.target.innerHTML;

    console.log(targetName);



    let result = scriptureCategories.find(item => item.title === targetName);

    let volumes = await getUrl(result.endpoint);

    display(volumes);
});


// click on an element -> find out what the element is -> retrieve the endpoint (need to find the level) -> display what's at the endpoint






