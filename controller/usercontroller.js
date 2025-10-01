const product=[
    {
        "id": 1,
        "product-name": "Noise-Canceling Earbuds",
        "price": 79.99,
        "Description": "Wireless earbuds designed for immersive sound experience."
    },
    {
        "id": 2,
        "product-name": "Dual Function Electric Skillet",
        "price": 59.99,
        "Description": "Skillet that can fry, grill, and sauté with ease."
    },
    {
        "id": 3,
        "product-name": "Stainless Steel BBQ Grill Set",
        "price": 49.99,
        "Description": "Essential tools for outdoor barbecues including tongs and spatula."
    },
    {
        "id": 4,
        "product-name": "Coconut Bowls Set",
        "price": 22.99,
        "Description": "Handmade eco-friendly bowls made from real coconuts."
    },
    {
        "id": 5,
        "product-name": "Stylish Wireless Earbuds",
        "price": 59.99,
        "Description": "True wireless earbuds with excellent sound quality."
    },
    {
        "id": 6,
        "product-name": "Garlic Parmesan Wings",
        "price": 8.99,
        "Description": "Frozen chicken wings with garlic parmesan sauce."
    },
    {
        "id": 7,
        "product-name": "Lemon Herb Chicken",
        "price": 7.49,
        "Description": "Marinated chicken grilled with lemon and herbs."
    },
    {
        "id": 8,
        "product-name": "Olive Oil",
        "price": 7.99,
        "Description": "Extra virgin olive oil, ideal for cooking and salads."
    },
    {
        "id": 9,
        "product-name": "Tuscan Bean Soup",
        "price": 2.49,
        "Description": "A hearty mix of beans in a flavorful tomato broth."
    },
    {
        "id": 10,
        "product-name": "Tennis Racket",
        "price": 89.99,
        "Description": "Lightweight tennis racket for beginners and advanced players."
    }
]
export const getproduct=(req,res)=>{
    res.json(product);
}
export const addproduct=(req,res)=>{
    const data=req.body;
    product.push(data)
    res.json(product)
}