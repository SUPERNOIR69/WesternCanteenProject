import DishCard from '../component/DishCard'

const Menu = ({ dishes, onAddToCart }) => {
  return (
    <>
      <h2 className="section-title">Our Menu</h2>

      <div className="menu">
        {dishes.map((dish) => (
          <DishCard
            key={dish.id}
            {...dish}
            onAddToCart={() => onAddToCart(dish)}
          />
        ))}
      </div>
    </>
  )
}

export default Menu
