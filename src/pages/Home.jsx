import DishCard from '../component/DishCard'

const Home = ({ dishes, onAddToCart }) => {
  const popularDishes = dishes.filter((dish) => dish.popular)

  return (
    <>
      <header className="header">
        <div>
          <h1>Welcome to Western Canteen</h1>
          <p>Best Food With Affordable Price For Students!!</p>
          <a href="#menu" className="hero-btn">See the menu</a>
        </div>
        {popularDishes[0] && (
          <img src={popularDishes[0].image} alt={popularDishes[0].name} className="hero-img" />
        )}
      </header>

      <h2 className="section-title">Popular Dishes</h2>

      <div className="menu">
        {popularDishes.map(({ id, ...dish }) => (
          <DishCard
            key={id}
            {...dish}
            onAddToCart={() => onAddToCart({ id, ...dish })}
          />
        ))}
      </div>
    </>
  )
}

export default Home
