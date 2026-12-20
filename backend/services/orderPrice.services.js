const calculateOrderPrice = ({
  food,
  portionName,
  selectedExtras = [],
  quantity = 1,
  tip = 0,
  deliveryFee = 0,
}) => {
  const basePrice = food.price;

  const portion = food.portions.find((item) => item.name === portionName);

  if (!portion) {
    throw new Error("Invalid portion selected");
  }

  const portionPrice = portion.price;

  let extraPrice = 0;

  const extras = selectedExtras.map((selected) => {
    const extra = food.extraItems.find(
      (item) => item._id.toString() === selected.id,
    );

    if (!extra) {
      throw new Error("Invalid extra items selected");
    }

    const itemQuantity = selected.quantity || 1;

    extraPrice += extra.price * itemQuantity;

    return {
      name: extra.name,
      price: extra.price,
      quantity: itemQuantity,
      total: extra.price * itemQuantity,
    };
  });

  const singleFoodTotal = basePrice + extraPrice + portionPrice;

  const foodSubtotal = singleFoodTotal * quantity;

  const finalTotal = foodSubtotal + tip + deliveryFee;

  return {
    basePrice,
    portionPrice,
    extras,
    extraPrice,
    quantity,
    singleFoodTotal,
    foodSubtotal,
    tip,
    deliveryFee,
    finalTotal,
  };
};
