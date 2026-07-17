/*
====================================
 Deck Manager
====================================
*/

const Deck = {

    create(count) {

        const grid = document.getElementById("deckGrid");

        grid.innerHTML = "";

        AppState.deck = [];

        for (let i = 0; i < count; i++) {

            const button = document.createElement("button");

                    button.className = "deck-button empty";

                    button.dataset.index = i;

                    const label = document.createElement("span");

                    label.textContent = "Empty";

                    button.appendChild(label);

                     button.addEventListener("click", () => {

                    const item = AppState.deck[i];

                    if(item.sound){

                    Player.play(item.sound);

              }else{

        UI.updateStatus("No sound assigned.");

        }

    });

grid.appendChild(button);

AppState.deck.push({

    id:i,

    name:"Empty",

    sound:null

    });

        }

    }

};