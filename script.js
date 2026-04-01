let loader = document.querySelector("#loader");

function showLoader() {
    loader.classList.remove("hidden");
    document.body.style.pointerEvents = "none";
}

function hideLoader() {
    loader.classList.add("hidden");
    document.body.style.pointerEvents = "auto";
}

let taskInput = document.querySelector("#taskInput")
let addBtn = document.querySelector(".addBtn")
let todoContainer = document.querySelector(".todoContainer")

addBtn.addEventListener("click", postData)

let API = 'https://69cca936ddc3cabb7bd15f71.mockapi.io/api/v1/todos'

async function fetchData() {
    showLoader();
    let response = await fetch(API)
    let data = await response.json();
    // console.log(data)

    if (data) {
        todoContainer.innerHTML = '';
        data.forEach(obj => {
            let div = document.createElement("div");
            div.className = "todo";
            div.innerHTML = `
                <p>${obj.text}</p>
                <input type='text' class='editInput' value='${obj.text}'/>
                <div>
                    <button class = 'editBtn'>Edit</button>
                  <button class = 'saveBtn'>Save</button>
                    <button class = 'deleteBtn'>Delete</button>
                    <button style="background-color: white; font-size: 1.2rem;" class = 'doneBtn'>✅</button>
                </div>
                `



            let deleteBtn = div.querySelector('.deleteBtn');
            deleteBtn.addEventListener('click', function () {
                deleteData(obj.id)
            })

            let p = div.querySelector('p');
            let saveBtn = div.querySelector('.saveBtn');
            let editInput = div.querySelector('.editInput');
            let editBtn = div.querySelector('.editBtn');
            editBtn.addEventListener('click', function () {

                editBtn.style.display = 'none';
                saveBtn.style.display = 'block';
                editInput.style.display = 'block';
                p.style.display = 'none';

            })

            saveBtn.addEventListener('click', async function () {
                let editedValue = editInput.value;
                let response = await updateData(obj.id, editedValue);
                if (response.status === 200) {
                    fetchData()
                }
                editBtn.style.display = 'block';
                saveBtn.style.display = 'none';
                editInput.style.display = 'none';
                p.style.display = 'block';

            })

            let doneBtn = div.querySelector('.doneBtn');
            doneBtn.addEventListener('click', function () {
                p.style.textDecoration = 'line-through';
                doneBtn.style.display = 'none';
                editBtn.style.display = 'none';
                saveBtn.style.display = 'none';
                editInput.style.display = 'none';
                div.classList.add('done');
            })


            todoContainer.appendChild(div)
            todoContainer.appendChild(document.createElement("hr"))
        });
    }

    hideLoader();

}

async function postData() {

    let value = taskInput.value;
    showLoader();

    let objData = {
        text: value.trim()
    }

    let response = await fetch(API, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify(objData)
    })

    if (response.status === 201) {
        fetchData()
    }
    console.log(response)

    taskInput.value = '';
    hideLoader();
}


async function deleteData(id) {
    showLoader();
    let response = await fetch(`${API}/${id}`, {
        method: 'DELETE',

    })

    if (response.status === 200) {
        fetchData()
    }
    hideLoader();

}

async function updateData(id, updatedValue) {

    console.log(id)
    console.log(updatedValue)

    // let value = taskInput.value;
    // showLoader();

    let objData = {
        text: updatedValue.trim()
    }

    let response = await fetch(`${API}/${id}`, {
        method: 'PUT',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify(objData)
    })

    return response;

    // taskInput.value = '';
    // hideLoader();
}

fetchData();