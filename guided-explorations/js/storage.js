/* ==========================================================
   STILL HEART GUIDED EXPLORATIONS
   STORAGE
   ========================================================== */

class GEStorage {

    constructor(){

        this.prefix = "stillheart-ge";

    }

    key(name){

        return `${this.prefix}-${name}`;

    }

    save(name,value){

        localStorage.setItem(
            this.key(name),
            JSON.stringify(value)
        );

    }

    load(name,defaultValue=null){

        const item = localStorage.getItem(this.key(name));

        if(item===null) return defaultValue;

        try{

            return JSON.parse(item);

        }

        catch{

            return defaultValue;

        }

    }

    remove(name){

        localStorage.removeItem(this.key(name));

    }

    clear(){

        Object.keys(localStorage)

            .filter(key=>key.startsWith(this.prefix))

            .forEach(key=>localStorage.removeItem(key));

    }

}

window.Storage = new GEStorage();


/* ==========================================================
   Helpers
   ========================================================== */

function bindInput(id){

    const element=document.getElementById(id);

    if(!element) return;

    element.value=Storage.load(id,"");

    element.addEventListener("input",()=>{

        Storage.save(id,element.value);

    });

}


function bindCheckbox(name){

    document.querySelectorAll(`[data-group="${name}"]`)

        .forEach(option=>{

            const value=option.dataset.value;

            const selected=Storage.load(name,[]);

            if(selected.includes(value))

                option.classList.add("is-selected");

            option.addEventListener("click",()=>{

                option.classList.toggle("is-selected");

                const values=[

                    ...document.querySelectorAll(

                        `[data-group="${name}"].is-selected`

                    )

                ].map(o=>o.dataset.value);

                Storage.save(name,values);

            });

        });

}