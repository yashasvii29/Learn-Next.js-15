// this page.tsx is root file of the app folder
// when we locally run the app then the page.tsx file is rendered(it is the root route) on the server and the html is sent to the client and then the client side javascript takes over and makes the page interactive. This is one of the main advantages of nextjs over react because it provides a built in server side rendering (SSR) that allows us to render our pages on the server and send the html to the client, which improves the performance and SEO of our application. In nextjs we can also create static pages by using getStaticProps and getStaticPaths functions, which allows us to generate static html files at build time and serve them to the client, which further improves the performance of our application. Overall, nextjs provides a powerful and flexible framework for building modern web applications with server side rendering and static site generation capabilities.
// bydefault this page.tsx file is server component in nextjs and we can use it to create our home page at root route/root level. We can also create other pages by creating new files inside the pages directory and the name of the file will be the route of the page. For example, if we create a file called about.tsx inside the pages directory then we can access that page by going to /about route in our application. This is one of the main advantages of nextjs over react because it provides a built in routing system that makes it easy to create routes and navigate between different pages without any extra configuration.
// characteristics of server component - :
// It can directly fetch the data inside a server component
// we can access backend resources directly () like database, file system, api routes etc directly inside a server component without any extra configuration )
// we can keep all the sensitive information like database credentials, api keys etc inside a server component and it will not be exposed to client side
// it can fetch data from database or api and render the page on server and send the html to client

// Limitations of server component - :
// we cannot use hooks like useState, useEffect etc inside a server component because they are meant to be used in client components and they rely on the browser environment to work properly. Since server components are rendered on the server, they do not have access to the browser environment and therefore cannot use these hooks. If we try to use these hooks inside a server component, we will get an error because they are not defined in the server environment. Instead of using these hooks, we can use other techniques like passing props from parent components or using context to manage state and side effects in server components.
// we cannot add any event handlers like onClick, onChange etc inside a server component because they are meant to be used in client components and they rely on the browser environment to work properly. Since server components are rendered on the server, they do not have access to the browser environment and therefore cannot use these event handlers. If we try to use these event handlers inside a server component, we will get an error because they are not defined in the server environment. Instead of using these event handlers, we can use other techniques like passing props from parent components or using context to manage state and side effects in server components.
//  it can not use state or lifecycle methods like useState, useEffect etc
//  it can not use browser specific apis like window, document etc
//  it can not use event handlers like onClick, onChange etc
//  it can not use client side libraries like react, react-dom etc
//  it can not use css or scss files directly, it can only use css modules or styled components

export default function Home() {
  return (
    <div className="flex flex-col flex-1 items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <h1>This is our home page at root route/root level</h1>
    </div>
  );
}

//  Routing in Next.js - :
// In react we use 3rd party libraries like react-router-dom to create routes and navigate between different pages in our application and defined the
//  routes in main.tsx file but in nextjs we have a built in routing system that allows us to create routes and navigate between different pages
//  without any extra configuration. In nextjs we can create a new page by simply creating a new file inside the pages directory and the name of the
//  file will be the route of the page. For example, if we create a file called about.tsx inside the pages directory then we can access that page by
//  going to /about route in our application. This is one of the main advantages of nextjs over react because it provides a built in routing system
//  that makes it easy to create routes and navigate between different pages without any extra configuration.