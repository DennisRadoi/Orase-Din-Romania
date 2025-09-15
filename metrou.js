window.onload = function () 
{
  var canvas = document.getElementById('myCanvas');
  const ctx = canvas.getContext('2d');
  const totalCircles = 10000; 
  let circlesDrawn = 0; 

  function drawCircle() {
      const width = canvas.width;
      const height = canvas.height;

      
      const x = Math.random() * width;
      const y = Math.random() * height;
      const size = Math.random() * 50;

      const red = Math.floor(Math.random() * 256);
      const green = Math.floor(Math.random() * 256);
      const blue = Math.floor(Math.random() * 256);
      const alpha = Math.random(); 

      ctx.beginPath();
      ctx.arc(x, y, size, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(${red},${green},${blue},${alpha})`;
      ctx.fill();
      ctx.closePath();

      circlesDrawn++;

      if (circlesDrawn < totalCircles) {
          setTimeout(drawCircle, 10); 
      }
  }

  drawCircle();

  let bf=document.getElementById("butonFooter");
    bf.addEventListener("click",function(event)
    { event.preventDefault();
      window.scrollTo({
         top:0,
         behavior:"smooth"
      });
    });

    const cnp = document.getElementById("cnp");
    const nume = document.getElementById("nume");
    const email = document.getElementById("email");
    const bform = document.getElementById("bform");
    const formular = document.getElementById("formular");
    formular.onsubmit = function (event) 
    {
      event.preventDefault(); 
    
      const cnpInput = cnp.value;
      const cnpRegex = /^\d{13}$/;
      
      if (!cnpRegex.test(cnpInput)) 
        alert("CNP-ul trebuie să fie format din exact 13 cifre.");
      else 
      {
        const date = 
        {
          nume: nume.value,
          cnp: cnp.value,
          email: email.value,
        };
   
        localStorage.setItem("date", JSON.stringify(date));

        const anunt = document.getElementById("anunt");
        if (anunt) 
          anunt.style.display = "block";      
      }
    };
    

};

