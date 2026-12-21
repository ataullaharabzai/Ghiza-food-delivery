
const calculateOrderPrice = ({
  food,
  portionName,
  selectedExtras = [],
  quantity = 1,
  tip = 0,
  deliveryFee = 0,
}) => {
  if (!food) {
    throw new Error("Food not found");
  }

  if (!Number.isInteger(quantity) || quantity < 1) {
    throw new Error("Invalid food quantity");
  }

  const basePrice = food.basePrice;

  const portion = food.portions.find(
    (item) => item.name === portionName
  );

  if (!portion) {
    throw new Error("Invalid portion selected");
  }

  const portionPrice = portion.price;

  let extraPrice = 0;

  const extras = selectedExtras.map((selected) => {
    const extra = food.extraItems.find(
      (item) => item._id.toString() === selected.id
    );

    if (!extra) {
      throw new Error("Invalid extra item selected");
    }

    const itemQuantity = selected.quantity ?? 1;

    if (!Number.isInteger(itemQuantity) || itemQuantity < 1) {
      throw new Error("Invalid extra item quantity");
    }

    const total = extra.price * itemQuantity;

    extraPrice += total;

    return {
      name: extra.name,
      price: extra.price,
      quantity: itemQuantity,
      total,
    };
  });

  const singleFoodTotal =
    basePrice + portionPrice + extraPrice;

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

module.exports = calculateOrderPrice;
