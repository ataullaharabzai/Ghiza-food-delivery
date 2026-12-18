import { createContext, useContext, useEffect, useState } from "react";

const CardContext = createContext();

function CheckCardContext({ children }) {
  const [cartItems, setCartItems] = useState(
    () => JSON.parse(localStorage.getItem("cartItems") || "[]"),
  );

  useEffect(() => {
    localStorage.setItem("cartItems", JSON.stringify(cartItems));
  }, [cartItems]);

  const addCard = (food) => {
    setCartItems((previousItems) => {
      const cardAlreadyExist = previousItems.find(
        (card) => card.id === food.id,
      );

      if (cardAlreadyExist) {
        return previousItems.map((card) =>
          card.id === food.id
            ? {
                ...card,
                quantity: (card.quantity || 1) + (food.quantity || 1),
              }
            : card,
        );
      }

      return [food, ...previousItems];
    });
  };

  const removeCard = (id) => {
    setCartItems((prev) => prev.filter((card) => card.id !== id))
  }

  return (
    <CardContext.Provider value={{ cartItems, addCard, removeCard }}>
      {children}
    </CardContext.Provider>
  );
}

export function useCard() {
  return useContext(CardContext);
}

export default CheckCardContext;
