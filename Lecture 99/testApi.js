
async function fetchTodos(){
    const response = await fetch("http://localhost:8000/todos");
    const {data} = await response.json();
    console.log(data);
}

fetchTodos()

