import "./App.css";


function Navbar() {
  return (
    <nav >
      <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSXDzXSzW-z4_OU5VNhneZk2dliWH4tguY6nQ&s" alt="no image" style={{ width: "40px", height: "40px" }} />
     <h2 style={{fontWeight:"bold",paddingLeft:"2px"}}>E-Commerce</h2>
      <ul className="flex gap-6 no-bullet ">
        <li style={{paddingRight:"150px",fontFamily:"serif",}}>HOME</li>
        <li  style={{paddingRight:"150px",fontFamily:"serif" }}>BAG</li> 
        <li  style={{paddingRight:"120px",fontFamily:"serif"}}>SNEAKERS</li>
        <li  style={{paddingRight:"100px",fontFamily:"serif"}}>BELT</li>
        <li  style={{paddingRight:"30px",fontFamily:"serif"}}>CONTACT</li>
      </ul>
      <div>🛒 Items $0.00</div>
    </nav>
  );
}

function Sidebar() {
  return (
  
   
  

    <aside className="w-1/5 p-4 border-r">
      <h2 className="font-bold mb-3">Hot Deals</h2>
      <ul className="space-y-2">
        <li style={{ paddingBottom: "30px" }}>Nike (2)</li>
        <li style={{ paddingBottom: "30px" }}>Airmax (48)</li>
        <li style={{ paddingBottom: "30px" }}>Adidas (14)</li>
        <li style={{ paddingBottom: "30px" }}>Vans (23)</li>
        <li style={{ paddingBottom: "30px" }}>All stars (1)</li>
        <li style={{ paddingBottom: "30px" }}>Adidas (95) </li>
      </ul>
      <h3 style={{ paddingTop: "20px" }}> Prices </h3>
      <h4> Ranger: $13.99 - $25.99</h4>
      <input type="range" min="13.99" max="25.99" step="1" />
          <h3 style={{ fontWeight: "bold", marginBottom: "10px" }}>COLOR</h3>
      

      <h3 style={{ fontWeight: "bold", marginTop: "40px" }}>BRAND</h3>
      <ul style={{ listStyleType: "none", padding: 0, marginBottom: "20px" }}>
              
     
        <li style={{ paddingBottom: "30px" }}>Nike (99)</li>
        <li style={{ paddingBottom: "30px" }}>Nike (99)</li>
        <li style={{ paddingBottom: "30px" }}>Adidas (99)</li>
        <li style={{ paddingBottom: "30px" }}>Siemens (99)</li>
      </ul>
      

    
     

      <h3 style={{ fontWeight: "bold", marginTop: "40px" }}>More</h3>
     
    </aside>
  );
}



function Banner() {
  return (
  
    <div>
      <ul className="flex gap-6 no-bullet "></ul>
    <h2>13 items </h2>
    <h2 paddingLeft="2px">Sort By</h2>
    <h2 onSelect={"name"}></h2>
    <h2>show</h2>
    <h2 onSelect="12"></h2>

        <img
          src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ8UFlv-tGUIzNuN7Y-lELNnkOfV16oBefQbg&s"
          alt="no image"
          style={{alignItems:"center", width: "1069px", height: "350px" ,}}
        />
    </div>
  );
}

  







function ProductCard({ title, price, image, hot }) {
  return (
    
      
    <div className="border p-4 rounded-lg shadow-md hover:shadow-lg transition">
      {hot && <span className="bg-red-500 text-white px-2 py-1 text-xs">HOT</span>}
      <img src={image} alt={title} className="w-full h-40 object-cover" />
      <h3 className="mt-2 font-semibold">{title}</h3>
      <p className="text-blue-600 font-bold">${price}</p>
      <button className="mt-2 px-3 py-1 bg-blue-500 text-white rounded-md">
        Add to Cart
      </button>
    </div>
   
  );
}

function ProductGrid() {
  const products = [
    { title: "Nike Air Max 270 React", price: 299.43 , image:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSg7UAAZFrGXFRG9b9mD2LWTMxuoo0fdkRObA&s ", hot: true   },
    { title: "Nike Air Max 270 React", price: 199.99 , image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSg7UAAZFrGXFRG9b9mD2LWTMxuoo0fdkRObA&s", hot: true, },
    { title: "Nike Air Max 270 React", price: 249.99 , image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSg7UAAZFrGXFRG9b9mD2LWTMxuoo0fdkRObA&s", hot:true,},
    { title: "Nike Air Max 270 React", price: 299.43 , image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSg7UAAZFrGXFRG9b9mD2LWTMxuoo0fdkRObA&s", hot: true, },
    { title: "Nike Air Max 270 React", price: 199.99 , image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSg7UAAZFrGXFRG9b9mD2LWTMxuoo0fdkRObA&s", hot: true, },
    { title: "Nike Air Max 270 React", price: 249.99 , image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSg7UAAZFrGXFRG9b9mD2LWTMxuoo0fdkRObA&s", hot: true, },
  ];

  return (
    <div className="grid grid-cols-3 gap-6 p-4">
      {products.map((p, i) => (
        <ProductCard key={i} {...p} />
      ))}
    </div>
  );
}
 <faShopping cart={2} color="white"/>

function Footer() {
  return (
      <footer className="bgcolor">
        <div>
          <h2 >E-Comm</h2>
          <p style={{paddingleft:"20px",paddingRight:"10px"}}>Lorem Ipsum is simply dummy text of the printing and typesetting industry.<br></br> Lorem Ipsum has been the industry's standard dummy text ever.<br></br>Since the 1500s, when an unknown printer..</p>
        </div>
        <div>
          <h3 style={{fontWeight:"bold"}}>Information</h3>
          <ul>
            <li>About Us</li>
            <li>Information</li>
            <li>Privacy Policy</li>
            <li>Terms & Conditions</li>
          </ul>
        </div>
        <div>
           <h3 style={{fontWeight:"bold"}}> Service </h3>
          <ul>
            <li>About Us</li>
            <li>Information</li>
            <li>Privacy Policy</li>
            <li>Terms & Conditions</li>
          </ul>
        </div>
        <div>
          <h2 style={{ fontWeight:"bold"}}> Follow Us</h2>
          <p>
            Since the 1500s,when an unkown <br />
            printer took a galley of type and <br />
            scrambled. <br />
            <faShopping cart={2} color="white"/>
            <i className="fa fa-facebook" aria-hidden="true"></i>{" "}
            <i className="fa fa-twitter" aria-hidden="true"></i>{" "}
            
          </p>
        </div>
        <div>
          
          <h3 >Contact Us</h3>
          <p>E-Comm, 457B<br></br>
           Marmora Road,<br></br>
            Glasgow D04 89GR</p>
        </div>
        
        <div>
         <h2 style={{ fontWeight: "bold"}}>Our Offers</h2>
         <ul>
          <li>About Us</li>
          <li>Information</li>
          <li>Privacy policy</li>
          <li>Terms & Conditions</li>
         </ul>
        </div>
      </footer>
   
  );
}

export default function App() {
  return (
    <div>
      <Navbar />
      <div className="flex">
        <Sidebar />
        <main className="flex-1 p-4">
          <Banner />
          <ProductGrid />
        </main>
      </div>
      <Footer />
    </div>
  );
}
