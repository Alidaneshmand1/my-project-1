import axios from "axios";

export async function getDataCategories() {
    const response = await axios("http://localhost:3000/categories");
    return response.data.categories;
}

export async function getDataStores() {
    const response = await axios("http://localhost:3000/stores");
    return response.data.stores;
}

export async function getDataLearning() {
    const response = await axios("http://localhost:3000/learning");
    return response.data.learning;
}