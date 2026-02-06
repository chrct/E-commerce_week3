import "./App.css";
import ProductCard from "./components/Productlist";
import CartCounter from "./components/CartCounter";



const App = () => {
  return (
    <div className="app">
      <h1>Product List</h1>
      <CartCounter />
    <ProductCard />
      </div>
  );
};

export default App;
