// script.js

document.addEventListener("DOMContentLoaded", () => {

  const form =
  document.getElementById("member-form");

  const formPage =
  document.getElementById("form-page");

  const resultPage =
  document.getElementById("result-page");

  const profileImg =
  document.getElementById("profile-img");

  const displayName =
  document.getElementById("display-name");

  const displayRole =
  document.getElementById("display-role");

  const downloadBtn =
  document.getElementById("download-btn");



  // GENERATE CARD

  form.addEventListener("submit", (e) => {

    e.preventDefault();



    const imageFile =
    document.getElementById("imageUpload").files[0];



    if(!imageFile){

      alert("Upload image");

      return;

    }



    displayName.textContent =
    document.getElementById("name").value;

    displayRole.textContent =
    document.getElementById("role").value;



    const reader =
    new FileReader();



    reader.onload = function(event){

      profileImg.src =
      event.target.result;



      formPage.classList.add("hidden");

      resultPage.classList.remove("hidden");

    };



    reader.readAsDataURL(imageFile);

  });




  // DOWNLOAD

  downloadBtn.addEventListener("click", async () => {

    try{

      const card =
      document.getElementById("card");



      const canvas =
      await html2canvas(card, {

        scale:3,

        useCORS:true,

        allowTaint:true

      });



      const image =
      canvas.toDataURL("image/png");



      const link =
      document.createElement("a");



      link.href = image;

      link.download =
      "prismax-id.png";



      link.click();

    }

    catch(error){

      console.log(error);

      alert("Download failed");

    }

  });

});