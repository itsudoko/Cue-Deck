/*
====================================
 CueDeck
 App Controller
====================================
*/

const AppState = {

    deck: [],

    currentSound: null,

    volume: 1.0,

    isPlaying: false

};

window.addEventListener("DOMContentLoaded", () => {

    App.start();

});

const App = {

   start(){

    console.log("CueDeck Started");

    StorageManager.load();

    Deck.create(16);

    UI.updateStatus("Ready.");

    }

};