function ProductParrent({ img, price, rating, title }) {
  return (
    <div className="border-2 rounded-lg p-3 shadow hover:shadow-lg transition">
      
      <img
        src={img}
        alt={title}
        className="w-full h-40 object-cover rounded"
      />

      <h2 className="font-bold mt-2">{title}</h2>
      <p>${price}</p>
      <p>⭐ {rating}</p>

    </div>
  );
}

export default ProductParrent;