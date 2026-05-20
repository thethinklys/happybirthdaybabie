const wishBtn = document.getElementById("wishBtn");
const pullScreen = document.getElementById("pullScreen");
const cardsContainer = document.getElementById("cardsContainer");
const flash = document.querySelector(".flash");

const rewards = [
  { rarity: "three", text: "📷" },
  { rarity: "three", text: "💌" },
  { rarity: "three", text: "✨" },

  { rarity: "four", text: "🌸" },
  { rarity: "four", text: "🎀" },

  { rarity: "five", text: "🎁" }
];

wishBtn.addEventListener("click", startPull);

function startPull(){

  pullScreen.classList.remove("hidden");

  cardsContainer.innerHTML = "";

  flash.classList.add("active");

  setTimeout(() => {
    flash.classList.remove("active");
  },700);

  const pulls = generatePulls();

  pulls.forEach((pull,index)=>{

    setTimeout(()=>{

      const card = document.createElement("div");

      card.classList.add("card");
      card.classList.add(pull.rarity);

      card.innerText = pull.text;

      cardsContainer.appendChild(card);

      setTimeout(()=>{
        card.classList.add("show");
      },50);

    }, index * 500);

  });

}

function generatePulls(){

  let results = [];

  for(let i=0;i<9;i++){

    let random = Math.random();

    if(random < 0.75){

      results.push(randomReward("three"));

    }else{

      results.push(randomReward("four"));

    }
  }

  // guaranteed 5★ final pull
  results.push(randomReward("five"));

  return results;
}

function randomReward(rarity){

  const filtered = rewards.filter(r => r.rarity === rarity);

  return filtered[
    Math.floor(Math.random() * filtered.length)
  ];
}