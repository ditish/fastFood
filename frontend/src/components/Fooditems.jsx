import { useSelector } from "react-redux";
import FoodData from "../FoodData";
import Foodcard from "./Foodcard";
import toast from "react-hot-toast";

const Fooditems = () => {
  const handleToast = (name) => toast.success(`Added ${name}`);
  const category = useSelector((state) => state.category.category);
  const search = useSelector((state) => state.search.search);

  const filteredFoods = FoodData.filter((food) => {
    if (category === "ALL") {
      return food.name.toLowerCase().includes(search.toLowerCase());
    } else {
      return (
        category === food.category &&
        food.name.toLowerCase().includes(search.toLowerCase())
      );
    }
  });

  return (
    <>
      <div className="flex flex-wrap justify-center gap-3 sm:gap-5 lg:gap-10 m-2 sm:m-6 lg:justify-normal">
        {filteredFoods.length === 0 ? (
          <div className="w-full text-xl text-center text-gray-500">
            No items found
          </div>
        ) : (
          filteredFoods.map((food) => (
            <Foodcard
              key={food.id}
              id={food.id}
              name={food.name}
              img={food.img}
              price={food.price}
              rating={food.rating}
              desc={food.desc}
              handleToast={handleToast}
            />
          ))
        )}
      </div>
    </>
  );
};

export default Fooditems;
