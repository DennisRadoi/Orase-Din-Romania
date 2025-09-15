window.onload = function() {
    let button = document.getElementById("buton");
    button.addEventListener("click", function(event) {
        let m = document.getElementsByTagName("main")[0];
        m.style.backgroundColor = `rgb(${Math.floor(Math.random() * 256)}, ${Math.floor(Math.random() * 256)}, ${Math.floor(Math.random() * 256)})`;  
    });
    
    let bf=document.getElementById("butonFooter");
    bf.addEventListener("click",function(event)
    { event.preventDefault();
      window.scrollTo({
         top:0,
         behavior:"smooth"
      });
    });

  const bton = document.createElement("button");
  bton.textContent = "Informatii generale despre Cluj-Napoca";
 
  bton.style.width = "120px"; 
  bton.style.height = "100px";
  bton.style.backgroundColor = "red";
  bton.style.position = "relative"; 
  bton.style.top = "50%";
  bton.style.left = "50%";
  bton.style.transform = "translateX(-50%)";
  bton.style.fontFamily="system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Oxygen, Ubuntu, Cantarell, 'Open Sans', 'Helvetica Neue', sans-serif";
  bton.style.color="white";
  bton.style.padding="10px";
  bton.style.fontWeight="600";
  const mainElement = document.querySelector("main");
  mainElement.appendChild(bton);

  bton.addEventListener("click",function()
        {     bton.removeAttribute("style");
              bton.classList.add("buton_apasat");
              alert("Populatie este de 300.000 de locoitor. Actualul primar este Emil Boc." + '\n' +
                    "Este traversat de Somesul mic. Este capitala Transilvaniei."  
                    
                    ); 
        });
        
  document.body.onclick = function(event)
  {
   alert("Ai apasat pe un " + event.target.nodeName) 
  }      
                 
};