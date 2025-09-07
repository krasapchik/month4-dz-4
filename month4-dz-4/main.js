const searchInput = document.getElementById('search'),
    productsList = document.getElementById('products'),
    noResultsMessage = document.getElementById('no-results')


const getData = async () => {

    try {
        const response = await fetch(" https://fakestoreapi.com/products/ ", {
            method: "GET"
        });
        const data = await response.json();
        
        const displayProducts = (products) => {
            productsList.innerHTML = " ";
            if (products.length === 0) {
                noResultsMessage.style.display = 'block';
            } else {
                noResultsMessage.style.display = 'none';
                products.forEach(product => {
                    const div = document.createElement('div');
                    div.textContent = product.title;
                    div.innerHTML = `
                 <img src="${product.image}" alt="" />
                <h2>${product.title}</h2>
                <b>${product.price}$</b>
                    `
                    productsList.appendChild(div);
                });
            }
        };
        searchInput.addEventListener('input', (event) => {
            const searchUser = event.target.value.toLowerCase();
            const filteredProducts = data.filter(product =>
                product.title.toLowerCase().includes(searchUser)
            );

            displayProducts(filteredProducts);

        });

        displayProducts(data);
    } catch (error) {
        console.error(error)
    } finally {
        console.log("Запрос Завершен");
    }
}

getData()

