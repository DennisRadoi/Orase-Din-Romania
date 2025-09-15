window.onload = function ()
{  


   h2 = document.getElementsByTagName("h2");
   for(let i=0; i<h2.length;i++)
      h2[i].style.color="Orange";

   h3 = document.getElementsByTagName("h3");
   for(let i=0;i<h3.length;i+=2)
      h3[i].style.color="Orange";

   let sub=document.getElementById("BS");

   BS.onclick=function rezultat()
   {
     let nota = 0;

     if(document.getElementById("correct1").checked)
        nota += 25;
     if(document.getElementById("correct2").checked)
        nota += 25;
     if(document.getElementById("correct3").checked)
        nota += 25;
     if(document.getElementById("correct4").checked)
        nota += 25;

     alert("Ai obtinut " + nota + " puncte.");
      
     anunt=document.getElementById("spP");
     anunt.style.display="block";
     anunt.innerHTML="NOTA: " + nota;

     if(nota == 100)
     {  
        BS.style.display="none";
        let videoContainer = document.createElement("div");
        videoContainer.id = "videoContainer";
        videoContainer.style.marginTop = "20px"; 

        let video = document.createElement("iframe");
        video.width = "560"; 
        video.height = "315";
        video.src = "https://www.youtube.com/watch?v=Y1DbN4MSOvs"; 
        video.title = "Palatul Culturii Iași";
        video.frameBorder = "0";
        video.allow = "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture";
        video.allowFullscreen = true;

        videoContainer.appendChild(video);
        
        document.getElementById("sp").appendChild(videoContainer);

        let foot=document.getElementById("foot");
        let info=document.getElementById("informatiiFooter");
        foot.removeChild(info);

        c1=document.getElementById("corr1");
        c1.style.color="green";
        c1.style.fontWeight="700";
        c2=document.getElementById("corr2");
        c2.style.color="green";
        c2.style.fontWeight="700";
        c3=document.getElementById("corr3");
        c3.style.color="green";
        c3.style.fontWeight="700";
        c4=document.getElementById("corr4");
        c4.style.color="green";
        c4.style.fontWeight="700";

        
     }
     
   }
   let bf=document.getElementById("butonFooter");
    bf.addEventListener("click",function(event)
    { event.preventDefault();
      window.scrollTo({
         top:0,
         behavior:"smooth"
      });
    });

    let bc = document.getElementById("buton_cazare");
    var ct=0;
    bc.addEventListener("click",function(event)
    {
      if(ct<=1)
      {
      event.preventDefault();
      alert("Mai incearca.")
      ct++;
      }
      else
      {
        alert("Ai reusit.")
      }
      
    });
   
}