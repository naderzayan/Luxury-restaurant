import React from "react";
import "../style/_ menu.scss";
import NavBar from "../components/NavBar";
import Footer from "../components/Footer";

export default function Menu() {
  return (
    <main>
      <NavBar />

      <section className="mainOfMenu">
        <h1>Small Bites</h1>
        <div className="menuDetal">
          <div>
            <img src="/pexels-photo-3850972.jpeg" alt="" />
          </div>
          <div>
            <h3>Green papaya salad $12</h3>
            <p>shrimp, chili & lime</p>
            <h3>Black pepper calamari $14</h3>
            <p>Galangal dressing, roasted rice, thai basil</p>
            <h3>Tumeric spiced cauliflower $11</h3>
            <p>Sesame tofu dressing, furikake</p>
            <h3>Kingfish sashimi $15</h3>
            <p>Green nam jim, coconut & thai basil</p>
            <h3>Caramelised betel leaf $12</h3>
            <p>Pineapple, Chili</p>
            <h3>Pacific oysters (price per piece) $5</h3>
            <p>Ponzu, sriracha</p>
            <h3>Thai chicken lettuce cups $13</h3>
            <p>Chilis, thai basil, crispy garlic, fried egg</p>
          </div>
        </div>
      </section>
      <section className="mainOfMenu">
        <h1>Hot Dishes</h1>
        <div className="menuDetal">
          <div>
            <h3>Sesame Chicken $12</h3>
            <p>
              Chinese eggplant, sweet chili soy glaze, green onion, pineapple,
              ginger
            </p>
            <h3>Chicken Wings $18</h3>
            <p>Thai basil, chili, peanuts, green papaya, cilantro</p>
            <h3>Ribeye Bites Roasted $22</h3>
            <p>Shishito Peppers, Jalapeño Crème</p>
            <h3>Blackened Fish Sandwich $23</h3>
            <p>
              Crunchy cabbage, wild baby arugula, tomato, house made tartar
              sauce, on a brioche bun
            </p>
            <h3>Siji Chun "Four Seasons" $9</h3>
            <p>
              Intense floral aroma and delicate fruity taste without any
              bitterness or dryness
            </p>
            <h3>Black Pepper Chili Chicken $12</h3>
            <p>Pepper, onion, bamboo shoot, celery</p>
          </div>
          <div>
            <img src="/restaurant-reputation-management-1536x864.jpg" alt="" />
          </div>
        </div>
      </section>
      <section className="mainOfMenu">
        <h1>Dessert</h1>
        <div className="menuDetal">
          <div>
            <img src="/butter-brickle-frozen-delight.jpg" alt="" />
          </div>
          <div>
            <h3>Dessert platter $12</h3>
            <p>Chef’s selection of sweets. Serves 2</p>
            <h3>Fried Banana $9</h3>
            <p>
              Panko crusted with caramel sauce, banana brulee, caramel popcorn
            </p>
            <h3>Sorbet $7</h3>
            <p>Watermelon, passion fruit, strawberry, mango, orange</p>
            <h3>Thai Donut $8</h3>
            <p>Fried donut dipped with sweet condense milk & peanut</p>
            <h3>Banana spring rolls $7</h3>
            <p>Honey glaze, vanilla drizzle, coconut-pineapple ice cream</p>
          </div>
        </div>
      </section>
      <section className="mainOfMenu">
        <h1>Dessert</h1>
        <div className="menuDetal">
          <div>
            <h3>Ti Quan Yin $4</h3>
            <p>
              Intense aroma, depth and fruitiness- ranked as one of the most
              famous teas in China
            </p>
            <h3>Sencha $5</h3>
            <p>
              Shiny needlelike tea leaves that yield a slighty grassy, clean
              refreshing brew, the most popular tea in Japan
            </p>
            <h3>Gunpowder $6</h3>
            <p>
              Green pellets of rolled tea leaves that produces a pleasant smokey
              flavor
            </p>
            <h3>Zhenghe Bai Mudan "White Peony" $4</h3>
            <p>
              Fresh bamboo aroma, lightly sweet flavor with notes of melon and
              grape
            </p>
            <h3>Hong Tao $4</h3>
            <p>Peachy flavor, goes well with dessert</p>
            <h3>Jin Xuan $5</h3>
            <p>
              Creamy smooth texture, incredible milk aroma and taste with a
              naturally sweet flavor. Goes well with spicy foods
            </p>
          </div>
          <div>
            <img src="/drinks.jpeg" alt="" />
          </div>
        </div>
      </section>
      <Footer />
    </main>
  );
}
