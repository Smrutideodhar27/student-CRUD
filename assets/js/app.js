const cl = console.log;

const stdForm = document.getElementById('stdForm');
const fnameControl= document.getElementById('fname');
const lnameControl = document.getElementById('lname');
const ageControl = document.getElementById('age');
const emailControl = document.getElementById('email');
const contactControl = document.getElementById('contact');
const student = document.getElementById("Student");
const submitbtn = document.getElementById("submitbtn")

// const submitbtn
const button = document.getElementById('updatestdBtn')


let stdArr = [

    {
        stdID: 1,
        fname: "smruti",
        lname: "devdhar",
        age: "21",
        email: "smruti00@gmail.com",
        contact: 2345678922
    },

    {
        stdID: 2,
        fname: "prachi",
        lname: "kulkarni",
        age: "22",
        email: "prachi00@gmail.com",
        contact: 234567890
    },

    {
        stdID: 3,
        fname: "samu",
        lname: "kale",
        age: "33",
        email: "samu00@gmail.com",
        contact: 6834567877
    },

    {
        stdID: 4,
        fname: "vishal",
        lname: "sonavne",
        age: "21",
        email: "vishal00@gmail.com",
        contact: 234567890
    },

    {
        stdID: 5,
        fname: "meunal",
        lname: "jadhav",
        age: "22",
        email: "meunal00@gmail.com",
        contact: 9876543233
    }

];


function createTable (arr){
    let result = "";
    arr.forEach((std,i)=>{
        result +=`
        
                <tr>
                <td>${i+1}</td>
                <td>${std.fname}</td>
                <td>${std.lname}</td>
                <td>${std.age}</td>
                <td>${std.email}</td>
                <td>${std.contact}</td>

                <td>
                <button class="btn btn-lg btn-primary" data-id="${std.stdID}" onclick="onEdit(this)">
                <i class="fa-solid fa-pen-to-square"></i>
                </button>
                </td>

                <td>
                <button class="btn btn-lg btn-danger" data-id="${std.stdID}" onclick="onDelete(this)">
                <i class="fa-solid fa-trash"></i>
                </button>
                </td>
                </tr>`
    })

    student.innerHTML=result;

}

createTable(stdArr);
function onStdAdd(eve){
    eve.preventDefault();
    let stdobj = {
    stdID: Date.now(),
    fname: fnameControl.value,
    lname: lnameControl.value,
    age: ageControl.value,
    email: emailControl.value,
    contact: contactControl.value
}

    stdArr.push(stdobj);
    createTable(stdArr);
    stdForm.reset();
}
stdForm.addEventListener('submit',onStdAdd);

//onEdit
function onEdit(ele){

    let Edit_ID = ele.getAttribute('data-id');

    let Edit_OBJ = stdArr.find(t=>{
        return t.stdID == Edit_ID;
    });

    if (!Edit_OBJ) return;

    fnameControl.value = Edit_OBJ.fname;
    lnameControl.value = Edit_OBJ.lname;
    ageControl.value = Edit_OBJ.age;
    emailControl.value = Edit_OBJ.email;
    contactControl.value = Edit_OBJ.contact;

    stdForm.setAttribute('edit-id', Edit_ID);

    submitbtn.classList.add('d-none');
    button.classList.remove('d-none');
}

//update 
function onstdUpdate(){

    let update_ID = stdForm.getAttribute('edit-id');

    let updated_OBJ = {
        stdID: Number(update_ID),
        fname: fnameControl.value,
        lname: lnameControl.value,
        age: ageControl.value,
        email: emailControl.value,
        contact: contactControl.value
    };

    let getIndex = stdArr.findIndex(t=>{
        return t.stdID == update_ID;
    });

    if(getIndex !== -1){

        stdArr[getIndex] = updated_OBJ;

        createTable(stdArr);

        stdForm.reset();

        submitbtn.classList.remove('d-none');
        button.classList.add('d-none');

        stdForm.removeAttribute('edit-id');
    }
}

//remove
function onDelete(ele){
    let getConfirm = confirm('Are you Sure');
    if (getConfirm){
        let Delete_ID = ele.getAttribute('data-id');
        let getIndex = stdArr.findIndex(t=>{
            return t.stdID == Delete_ID;
        });
        if (getIndex !== -1){
            stdArr.splice(getIndex,1)
            createTable(stdArr);
            console.log(stdArr);
        }

    }
}

stdForm.addEventListener('submit',onStdAdd);
button.addEventListener('click',onstdUpdate)