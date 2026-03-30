let productStore = [];
const gridDisplay = document.getElementById('mainGrid');
const loader = document.getElementById('loadScreen');
const errorText = document.getElementById('errorScreen');

// *** Fetch Data ***

async function initLoad() {
    try {
        loader.style.display = 'block';
        const response = await fetch('https://fakestoreapi.com/products');
        if (!response.ok) throw new Error();
        
        const data = await response.json();
        productStore = data.sort(() => Math.random() - 0.5); 
        
        refreshUI(productStore);
    } catch (err) {
        errorText.style.display = 'block';
    } finally {
        loader.style.display = 'none';
    }
}


// *** Display Products ***

function refreshUI(list) {
    gridDisplay.innerHTML = "";
    list.forEach(p => {
        const shortTitle = p.title.length > 20 ? p.title.substring(0, 20) + "..." : p.title;
        const shortDesc = p.description.length > 60 ? p.description.substring(0, 60) + "..." : p.description;

        const cardElement = document.createElement('div');
        cardElement.className = 'product-card';
        cardElement.innerHTML = `
            <img src="${p.image}">
            <h3>${shortTitle}</h3>
            <p>${shortDesc}</p>
            <div class="price-tag">$${p.price}</div>
            <button class="more-btn" onclick="openInfo(${p.id})">Details</button>
        `;
        gridDisplay.appendChild(cardElement);
    });
}


// *** Search Filter ***

document.getElementById('findItem').addEventListener('input', (event) => {
    const query = event.target.value.toLowerCase();
    const filtered = productStore.filter(i => i.title.toLowerCase().includes(query));
    refreshUI(filtered);
});


// *** Category Filter ***

document.getElementById('filterCat').addEventListener('change', (event) => {
    const selected = event.target.value;
    const filtered = selected === 'all' ? productStore : productStore.filter(i => i.category === selected);
    refreshUI(filtered);
});


// *** Price Sorting ***

function handleSort(type) {
    let sortedData = [...productStore];
    if (type === 'low') {
        sortedData.sort((a, b) => a.price - b.price);
    } else {
        sortedData.sort((a, b) => b.price - a.price);
    }
    refreshUI(sortedData);
}


// *** View Details (Modal) ***

function openInfo(id) {
    const item = productStore.find(p => p.id === id);
    const body = document.getElementById('infoBody');
    body.innerHTML = `
        <img src="${item.image}" style="width:140px; margin-bottom:15px;">
        <h2 style="color:#0056b3;">${item.title}</h2>
        <p><b>Type:</b> ${item.category}</p>
        <p style="font-size:14px; color:#444;">${item.description}</p>
        <h3 style="color:#0056b3;">Price: $${item.price}</h3>
    `;
    document.getElementById('infoPopup').style.display = 'block';
}

function closeInfo() {
    document.getElementById('infoPopup').style.display = 'none';
}

initLoad();
