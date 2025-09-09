let isModelOpen=false;
const modelOpener=document.querySelector('#modelOpener')
const list=document.querySelector('#list')
const model=document.querySelector('#model');
const addButton= document.querySelector('#addButton')
const inputValue=document.querySelector('#inputValue')

model.style.display='none'
modelOpener.onclick=()=>{
   openModel();
   inputValue.value='';
}
addButton.onclick=()=>{

    if(inputValue.value!=null||inputValue.value!=''){
        addInputList(inputValue.value)
    }
}

function addInputList(value){

    const li=document.createElement('li');
    const item=document.querySelectorAll('.listitem')
   
    const span=document.createElement('span');
    span.innerText=item.length+1+'.'
    const p=document.createElement('p');
    const button=document.createElement('button')
    p.innerText=value
    button.className='bg-red-500 text-white p-2 rounded-full w-6 h-6 text-xs font-semibold flex items-center justify-center'
    button.innerText='x'
    button.onclick=deleteButton

    li.className='flex gap-3  listitem'
    li.appendChild(span)
    li.append(p)
    li.append(button)

    list.append(li);
    closeModel()


}

function deleteButton(){
     parentList=this.parentElement;
     const span=parentList.getElementsByTagName('span')
     const listNo=+span[0].innerText.split('')[0];
     let listItem=Array.from(list.children)
    console.log(listNo)
    console.log(listItem)

    listItem =  listItem.filter((item)=>{
 
    const s= item.getElementsByTagName('span');
    const n=+s[0].innerText.split('')[0];
      if(listNo===n){
        return false
      }else{
        return true
      }
 
    })
    console.log(listItem)

    clearlist()

    listItem.forEach((item)=>{
      const p= item.getElementsByTagName('p')[0];
      addInputList(p.innerText)
    })
}

function clearlist(){

    Array.from(list.children).forEach((item)=>{
           item.remove()
    })
}
 function openModel(){
    isModelOpen=true;
    
        model.style.display='flex'
 }
 function closeModel(){
    isModelOpen=false;
  
        model.style.display='none'
    
}
console.log({addButton})

