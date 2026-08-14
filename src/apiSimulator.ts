import { NetworkError, DataError } from "./errors.js";

export const fetchProductCatalog = (): Promise<
    {id: number; name: string; price: number}[]
> => {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            if(Math.random() < 0.8) {
            const products = [
                {id: 1, name: "Nintendo Switch", price: 400 },
                {id: 2, name: "Nintendo Switch Case", price: 40},
            ];

            if(products.some(product => !product.name || product.price <+ 0)) {
                reject(new DataError("Invalid product data"));
                return;
            }

                resolve(products);
            } else {
                reject(new NetworkError("Failed to fetch product catalog"));
            }


        }, 1000);
    });
};


export const fetchProductReviews = (
    productId: number
): Promise<
    {id: number; productId: number; productName: string; rating: number; review: string; }[]
> => {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            if(Math.random() < 0.8) {
            resolve([
                {
                    id: 1,
                    productId: productId,
                    productName: "Nintendo Switch",
                    rating: 5,
                    review: "This is the best gaming console ever!"
                },
                {
                    id: 2,
                    productId: productId,
                    productName: "Nintendo Switch",
                    rating: 4,
                    review: "Its great, but the battery could be better."
                },
                {
                    id: 3,
                    productId: productId,
                    productName: "Nintendo Switch",
                    rating: 5,
                    review: "Amazing graphics!"
                }
            ]);
            } else {
                reject(
                new NetworkError(`Failed to fetch reviews for product ID ${productId}`)
                );
            }
        }, 1500);
    })
}


export const fetchSalesReport = (): Promise<
        {
            totalSales: number,
            unitsSold: number,
            averagePrice: number
        }
    
> => {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            if(Math.random() < 0.8) {
            resolve({
                totalSales: 40000,
                unitsSold: 100,
                averagePrice: 400
            });
            } else {
                reject(new NetworkError("Failed to fetch sales report"));
            }
        }, 1000);
    });
};