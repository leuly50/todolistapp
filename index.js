
const input=document.getElementById("input");
const list=document.getElementById("list");
const addbtn=document.getElementById("addbtn");
 addbtn.addEventListener("click",e=>{addf()})
function addf(){
    if (input.value.trim()==""){alert("YOU HAVE TO WRITE SOMETHING"); return;}
   const text=input.value.trim();
const li=document.createElement("li")
const span=document.createElement("span")
span.textContent=text;
span.className="txt";

const done=document.createElement("button");
done.textContent="Done";
done.className="btn btn-done";

const cancel=document.createElement("button");
cancel.textContent="Cancel";
cancel.className="btn btn-cancel";
  
const div=document.createElement("div");
div.className="btnc";
div.append(done,cancel)

li.append(span,div);
list.appendChild(li);
input.value="";
};
document.addEventListener("keydown",(e)=>{
  if(e.key==="Enter"){addf()};
}
)

list.addEventListener("click",e=>{
 const lu=e.target.closest("li");
 if (e.target.classList.contains("btn-done")){lu.classList.toggle("done")};
 if (e.target.classList.contains("btn-cancel")){lu.remove()};
})

