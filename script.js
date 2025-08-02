
        document.querySelector('button').addEventListener("click",(e)=>{
        // document.querySelector('#submit').addEventListener("click",(e)=>{
            e.preventDefault();
            let h2=document.createElement('h2');
            let newelt=document.createTextNode(document.getElementById('create').value);
            h2.appendChild(newelt);
            document.body.appendChild(h2);
            document.getElementById('create').value="";

            let remove=document.createElement('button');
            remove.id="remove";
            remove.appendChild(document.createTextNode("Remove"));
            document.body.append(remove);
            remove.addEventListener("click",(e)=>{
            remove.previousElementSibling.remove();
            remove.remove();
            // /\document.getElementById('remove').previousElementSibling.remove();
        })
        })
           
    