
import axios from "axios";

export async function getDataCategories() {
    const response = await axios("http://localhost:3000/categories");
    return response.data;
}

export async function getDataStores() {
    const response = await axios("http://localhost:3000/stores");
    return response.data;
}

export async function getDataLearning() {
    const response = await axios("http://localhost:3000/learning");
    return response.data;
}

export async function getDataProducts(pageParam = 1) {
    const response = await axios(
        `http://localhost:3000/products?page=${pageParam}&limit=5`
    );

    return response.data;
}