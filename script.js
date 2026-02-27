let clients = JSON.parse(localStorage.getItem("clients")) || [];
let editId = null;

/* SAVE TO LOCAL STORAGE */
function saveToLocal(){
    localStorage.setItem("clients", JSON.stringify(clients));
}

/* DISPLAY CLIENTS */
function displayClients(){
    let list = document.getElementById("clientList");
    list.innerHTML = "";

    for(let i=0; i<clients.length; i++){
        let client = clients[i];

        list.innerHTML += `
        <div class="client-card">
            <p><strong>Name:</strong> ${client.name}</p>
            <p><strong>Phone:</strong> ${client.phone}</p>
            <p><strong>Location:</strong> ${client.location}</p>
            <p><strong>Size:</strong> ${client.size} m²</p>
            <p><strong>Price:</strong> $${client.price}</p>
            <p><strong>Status:</strong> ${client.status}</p>
            <button class="btn-edit" onclick="editClient(${client.id})">
            <i class="fa-solid fa-pen"></i> Edit</button>
            <button class="btn-delete" onclick="deleteClient(${client.id})">
            <i class="fa-solid fa-trash"></i> Delete</button>
        </div>
        `;
    }
}

/* VALIDATION */
function validateForm(name, phone, price){
    let valid = true;

    document.getElementById("nameError").innerText = "";
    document.getElementById("phoneError").innerText = "";
    document.getElementById("priceError").innerText = "";

    if(name === ""){
        document.getElementById("nameError").innerText = "Name is required";
        valid = false;
    }

    if(phone === "" || isNaN(phone)){
        document.getElementById("phoneError").innerText = "Valid phone required";
        valid = false;
    }

    if(price === "" || price <= 0){
        document.getElementById("priceError").innerText = "Valid price required";
        valid = false;
    }

    return valid;
}

/* ADD OR UPDATE CLIENT */
function addClient(){
    let name = document.getElementById("name").value.trim();
    let phone = document.getElementById("phone").value.trim();
    let location = document.getElementById("location").value.trim();
    let size = document.getElementById("size").value.trim();
    let price = document.getElementById("price").value.trim();
    let status = document.getElementById("status").value;

    if(!validateForm(name, phone, price)){
        return;
    }

    if(editId === null){
        // ADD
        let newClient = {
            id: Date.now(),
            name,
            phone,
            location,
            size,
            price,
            status
        };

        clients.push(newClient);
    } else {
        // UPDATE
        for(let i=0; i<clients.length; i++){
            if(clients[i].id === editId){
                clients[i].name = name;
                clients[i].phone = phone;
                clients[i].location = location;
                clients[i].size = size;
                clients[i].price = price;
                clients[i].status = status;
            }
        }
        editId = null;
    }

    saveToLocal();
    displayClients();
    clearForm();
}

/* EDIT CLIENT */
function editClient(id){
    for(let i=0; i<clients.length; i++){
        if(clients[i].id === id){
            document.getElementById("name").value = clients[i].name;
            document.getElementById("phone").value = clients[i].phone;
            document.getElementById("location").value = clients[i].location;
            document.getElementById("size").value = clients[i].size;
            document.getElementById("price").value = clients[i].price;
            document.getElementById("status").value = clients[i].status;

            editId = id;
        }
    }
}

/* DELETE CLIENT */
function deleteClient(id){
    if(confirm("Are you sure you want to delete this client?")){
        clients = clients.filter(client => client.id !== id);
        saveToLocal();
        displayClients();
    }
}

/* CLEAR FORM */
function clearForm(){
    document.getElementById("name").value = "";
    document.getElementById("phone").value = "";
    document.getElementById("location").value = "";
    document.getElementById("size").value = "";
    document.getElementById("price").value = "";
}

displayClients();
/* SEARCH */
function searchClient(){
    let input = document.getElementById("searchInput").value.toLowerCase();
    let cards = document.querySelectorAll(".client-card");

    cards.forEach(card => {
        let text = card.innerText.toLowerCase();
        card.style.display = text.includes(input) ? "block" : "none";
    });
}
/* SCROLL BUTTON */

function scrollToForm(){
    document.querySelector("#form-section").scrollIntoView({
        behavior: "smooth"
    });
}