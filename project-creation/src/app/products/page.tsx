// we have a inbuilt Link component in next js which is used to navigate between pages(navigate from one page to another page) without refreshing the page. It is a wrapper around the anchor tag and it takes care of the routing for us. We can use it to navigate to different pages in our application. In this example, we are using it to navigate to the product details page when the user clicks on the "View Details" link. The href prop of the Link component is used to specify the route we want to navigate to. In this case, we are using a dynamic route to navigate to the product details page based on the product id. When the user clicks on the "View Details" link, they will be taken to the /products/1 route for Product 1, /products/2 for Product 2, and so on. This allows us to create dynamic routes and render different content based on the route. Overall, the Link component in next js provides a convenient way to navigate between pages without refreshing the page and it takes care of the routing for us.
//  productId is a dynamic value that we are passing in the href prop of the Link component. It is used to navigate to the product details page based on the product id. When the user clicks on the "View Details" link, they will be taken to the /products/1 route for Product 1, /products/2 for Product 2, and so on. 
// This allows us to create dynamic routes and render different content based on the route. Overall, the Link component in next js provides a convenient way to navigate between pages without refreshing the page and it takes care of the routing for us.
// for dynamic routes we need to create a dynamic page 
// to create a dynamic page ( means dynamic route ) we will create a folder with squrae brackets with name slug (folder name [slug]) so thie slug folder inside the square brackets represents the dynamic route and we will create page.tsx file inside this slug folder to access the dynamic route and then we can access that dynamic route by going to /products/productId route in our application where productId is the dynamic value that we are passing in the href prop of the Link component. It is used to navigate to the product details page based on the product id. When the user clicks on the "View Details" link, they will be taken to the /products/1 route for Product 1, /products/2 for Product 2, and so on. This allows us to create dynamic routes and render different content based on the route. Overall, next js provides a powerful and flexible routing system that makes it easy to create routes and navigate between different pages in our application.
// when we write this dynamic route /products/productId so what will happen is that next js will go to the app folder and check whether it has products folder on not then inside products folder it will look for the folder with the name [slug] and then it will render the page.tsx file inside that [slug] folder and it will pass the value of productId as a prop to that page.tsx file so we can access that value in the page.tsx file and use it to fetch the product details from the database or api and render the product details page accordingly. This is one of the main advantages of next js over react because it provides a built in routing system that makes it easy to create routes and navigate between different pages without any extra configuration. In next js we can also create static pages by using getStaticProps and getStaticPaths functions, which allows us to generate static html files at build time and serve them to the client, which further improves the performance of our application. Overall, next js provides a powerful and flexible framework for building modern web applications with server side rendering and static site generation capabilities.
// we can provide any name to the folder inside the square brackets ...slug is just a folder name(but its a standarad name ) we can give any name 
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

