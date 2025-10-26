let studentform = document.getElementById("studentform");
          let submit = document.getElementById("submit");
          let studenttable = document.getElementById("studentable");
          let clearall = document.getElementById("clr");
          let tabbody = document.getElementById("body");

          submit.addEventListener("click", function (event) {
            event.preventDefault();

            let nameinput = document.getElementById("name").value;
            let ageinput = document.getElementById("age").value;
            let genderinput = document.querySelector(
              "input[name='gender']:checked"
            ).value;
            let phoneinput = document.getElementById("phone").value;
            let courseinput = document.getElementById("course").value;
            let mailinput = document.getElementById("mail").value;

            if (
              nameinput.trim() === "" ||
              ageinput.trim() === "" ||
              genderinput.trim() === "" ||
              phoneinput.trim() === "" ||
              courseinput.trim() === "" ||
              mailinput.trim() === ""
            ) {
              return;
            }

            let newrow = document.createElement("tr");

            let nametd = document.createElement("td");
            nametd.textContent = nameinput;
            newrow.appendChild(nametd);
            let agetd = document.createElement("td");
            agetd.textContent = ageinput;
            newrow.appendChild(agetd);
            let gendertd = document.createElement("td");
            gendertd.textContent = genderinput;
            newrow.appendChild(gendertd);
            let phonetd = document.createElement("td");
            phonetd.textContent = phoneinput;
            newrow.appendChild(phonetd);
            let coursetd = document.createElement("td");
            coursetd.textContent = courseinput;
            newrow.appendChild(coursetd);
            let mailtd = document.createElement("td");
            mailtd.textContent = mailinput;
            newrow.appendChild(mailtd);
            let actiontd = document.createElement("td");
            let deletebutt = document.createElement("button");
            deletebutt.textContent = "Delete";
            actiontd.appendChild(deletebutt);
            newrow.appendChild(actiontd);

            deletebutt.addEventListener("click", delet);
            function delet() {
              newrow.remove();
            }

            clearall.addEventListener("click", clrall);
            function clrall() {
              tabbody.innerHTML = "";
            }

            tabbody.appendChild(newrow);

            studentform.reset();
          });