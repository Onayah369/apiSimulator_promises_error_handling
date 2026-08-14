import { NetworkError, DataError } from "./errors.js";

import {
    fetchProductCatalog,
    fetchProductReviews,
    fetchSalesReport
} from "./apiSimulator.js";

fetchProductCatalog()
    .then((products) => {
        console.log("Product Catalog:", products);

        const reviewPromises = products.map((product) => {
            return fetchProductReviews(product.id);
        });

        return Promise.all(reviewPromises);
    })
    .then((reviews) => {
        console.log("Product Reviews:", reviews);

        return fetchSalesReport();
    })
    .then((salesReport) => {
        console.log("Sales Report:", salesReport);
    })
    .catch((error) => {
        if (error instanceof NetworkError) {
            console.error("Network Error:", error.message);
        
        } else if (error instanceof DataError) {
            console.error("Data Error:", error.message);
        } else {
            console.error("Unknown Error:", error);
        }
    })
    .finally(() => {
        console.log("All API requests have been attempted.")
    })


