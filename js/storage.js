/*
====================================
 Storage
====================================
*/

const StorageManager = {

    save(){

    localStorage.setItem(

        "cueDeck",

        JSON.stringify(AppState.deck)

    );

},

load(){

    const data=localStorage.getItem("cueDeck");

    if(!data) return;

    AppState.deck=JSON.parse(data);

}

};
