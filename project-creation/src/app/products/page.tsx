import Link from "next/link";

function Products() {

    const products = [
        { id: 1, name: 'Product 1', price: 10 },
        { id: 2, name: 'Product 2', price: 20 },
        { id: 3, name: 'Product 3', price: 30 },
    ];
    return ( 
        <div>
            <h1 className="text-2xl font-bold mb-4">Products</h1>
            <div className="grid gap-4">
                {products.map((product) => (
                    <div key={product.id} className="border p-4 rounded">
                        <h2 className="text-lg font-semibold">{product.name}</h2>
                        <p className="text-xl font-bold">${product.price}</p>
                        <Link href={`/products/${product.id}`} className="text-blue-500 hover:underline">
                            View Details
                        </Link>
                    </div>
                ))}
            </div>
        </div>
     );
}

export default Products;