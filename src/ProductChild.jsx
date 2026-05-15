import ProductParrent from "./ProductParrent";
import img2 from "./assets/6.png";
import img3 from "./assets/image 86.png";
import img from "./assets/image 33.png";
import img4 from "./assets/image 23.png";

const product = [
  {
    image: img,
    title: "mobile",
    rating: 4.5,
    price: 1000,
  },
  {
    image: img4,
    title: "mobile",
    rating: 4.5,
    price: 1299,
  },
  {
    image: img2,
    title: "Camera",
    rating: 4.5,
    price: 1200,
  },
  {
    image: img3,
    title: "Hand Phone",
    rating: 5.0,
    price: 1000,
  },
];

function ProductChild() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 p-4">
      
      {product.map((item, index) => (
        <ProductParrent
          key={index}
          title={item.title}
          img={item.image}
          rating={item.rating}
          price={item.price}
        />
      ))}

    </div>
  );
}

export default ProductChild;