const con = document.getElementById('container')
const arr=["./assets/1image.jpeg",
    "./assets/2nd.jpeg",
    "./assets/3image.jpeg",
    "./assets/3rd.jpeg",
    "./assets/7th.jpeg",
    "./assets/5th.jpeg"
    ]
    let i=1;
    let changeimg=()=>{
         i++;
        if(i==6)
        {
            i=0;
        }
         con.style.backgroundImage=`url('${arr[i]}')`;
        }

    
    let leftside=()=>{
        i--;
        if(i==-1)
        {
            i=4;
        }
         con.style.backgroundImage=`url('${arr[i]}')`
    }

    let change=(a)=>{
         con.style.backgroundImage=`url('${arr[a]}')`
    }

    setInterval (changeimg,2000)