import React from "react";

const ProductForm = ({ handleAddProduct }) => {
  const handleProductSubmit = (e) => {
    e.preventDefault();
    const name = e.target.name.value;
    const price = e.target.price.value;
    const quantity = e.target.quantity.value;
    // console.log(name, price, quantity);

    // validation

    const newProduct = {
      name,
      price,
      quantity,
    };
    // console.log(newProduct);
    handleAddProduct(newProduct);
  };

  return (
    <div>
      <form onSubmit={handleProductSubmit}>
        <input type="text" name="name" id="" placeholder="Name" />
        <br />
        <input type="text" name="price" id="" placeholder="Price" />
        <br />
        <input type="text" name="quantity" id="" placeholder="Quantity" />
        <br />
        <input type="submit" value="Submit" />
      </form>
    </div>
  );
};

export default ProductForm;
