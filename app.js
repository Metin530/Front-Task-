const API_URL = "https://northwind.vercel.app/api/categories";
const container = document.getElementById("categories");
let localData = [];


async function loadCategories() {
    const res = await fetch(API_URL);
    localData = await res.json();
    renderCards();
}

function renderCards() {
    container.innerHTML = "";

    localData.forEach(cat => {
        container.innerHTML += `
        <div class="col-md-4 mb-3">
            <div class="card shadow-sm">
                <div class="card-body">
                    <h6 class="text-muted">ID: ${cat.id}</h6>
                    <h5 class="card-title">${cat.name}</h5>
                    <p>${cat.description}</p>
                    <div class="d-flex justify-content-between">
                        <a href="detail.html?id=${cat.id}" class="btn btn-info btn-sm">Detail</a>
                        <button class="btn btn-danger btn-sm" onclick="deleteCategory(${cat.id})">Delete</button>
                        <button class="btn btn-warning btn-sm" onclick="updateCategory(${cat.id})">PUT</button>
                    </div>
                </div>
            </div>
        </div>`;
    });
}

loadCategories();


async function deleteCategory(id) {
    await fetch(`${API_URL}/${id}`, { method: "DELETE" });
    localData = localData.filter(x => x.id !== id);
    renderCards();
}


document.getElementById("addForm").addEventListener("submit", async (e) => {
    e.preventDefault();

    const newId = Number(document.getElementById("id").value);
    const name = document.getElementById("name").value.trim();
    const description = document.getElementById("description").value.trim();

    
    if (localData.some(cat => cat.id === newId)) {
        alert("Bu ID artıq mövcuddur!");
        return;
    }

    const newData = { id: newId, name, description };

    await fetch(API_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(newData)
    });

    localData.push(newData);
    renderCards();
    e.target.reset();
});


async function updateCategory(id) {
    const name = prompt("Yeni name daxil edin:");
    const description = prompt("Yeni description daxil edin:");

    if (!name || !description) return;

    const updated = { id, name, description };

    await fetch(`${API_URL}/${id}`, {
        method: "Rename",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(updated)
    });

    const index = localData.findIndex(x => x.id === id);
    localData[index] = updated;
    renderCards();
}
