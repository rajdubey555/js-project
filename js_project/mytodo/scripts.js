const input = document.getElementById('input_details')
const addbtn = document.getElementById('add_btn')
const list = document.getElementById('list')
const pro = document.getElementById('pro')
const tasks = [];
let editingIndex = null;


addbtn.addEventListener('click', (e) => {
    e.preventDefault();
    details = input.value.trim();
    proprity = pro.value.trim();
    const task = {
        details, proprity
    }
    if (details === "") {
        alert('enter the task')
        return;
    }
    if (proprity === "") {
        alert("choose the proprity")
        return;
    }
    if (editingIndex !== null) {
        tasks[editingIndex].details = details;
        tasks[editingIndex].proprity = proprity;
console.log(task.proprity)
console.log(pro.value)
        editingIndex = null;
    } else {
        const newtask = {
            details, proprity
        }
        tasks.push(newtask);

    }
    // if (task === '') {
    //     return;
    // }

    SaveTodos();
    render();
    input.value = "";
    pro.value = "";
})


function render() {
    list.innerHTML = ""
    tasks.forEach((task, index) => {
        const li = document.createElement('li')
        const span = document.createElement('span')
        span.textContent = task;

        li.innerHTML = `
       <span>${task.details}</span>
       <span>${task.proprity}</span>  `
        //del button
        const del = document.createElement('button')
        del.textContent = "delete"

        del.addEventListener('click', (e) => {
            e.preventDefault();
            deleteTodos(index);
        })

        //edit button
        const edit = document.createElement('button')
        edit.textContent = "edit"
        edit.addEventListener('click', (e) => {
            e.preventDefault()
            const task = tasks[index];
            input.value = task.details;
            pro.value = task.proprity

            editingIndex = index
            console.log(editingIndex)
        })


        // li.appendChild(span)
        li.appendChild(del)
        li.appendChild(edit)
        list.appendChild(li)
    })
}

function deleteTodos(index) {
    tasks.splice(index, 1)
    SaveTodos();
    render();
}


function SaveTodos() {
    localStorage.setItem("tasks", JSON.stringify(tasks))
}

function loadTodos() {
    const data = localStorage.getItem("tasks")
    if (data) {
        const parsed = JSON.parse(data)
        parsed.forEach(t => tasks.push(t))
    }
}


loadTodos()
render();


