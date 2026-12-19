import { useQuery } from "@tanstack/react-query";
import { useQueryClient } from "@tanstack/react-query";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faCartShopping, faUser } from "@fortawesome/free-solid-svg-icons";

import { Link } from "react-router-dom";

import {
  categoriesOption,
  storesOption,
  learningOption,
  productsOption,
} from "../query/option/option";
const Home = () => {
  const queryClient = useQueryClient();
  const prefetchproducts = () => {
    queryClient.prefetchQuery(productsOption());
  };
  const {
    data: dataCategories,
    isPending: isPendingCategories,
    isError: isErrorCategories,
  } = useQuery(categoriesOption());
  const {
    data: dataStores,
    isPending: isPendingStores,
    isError: isErrorStores,
  } = useQuery(storesOption());
  const {
    data: dataLearning,
    isPending: isPendingLearning,
    isError: isErrorLearning,
  } = useQuery(learningOption());

  console.log("Categories:", dataCategories);
  console.log("Stores:", dataStores);
  console.log("Learning:", dataLearning);

  if (isPendingCategories || isPendingStores || isPendingLearning) {
    return <p>Loading...</p>;
  }

  if (isErrorCategories || isErrorStores || isErrorLearning) {
    return <p>Error loading data!</p>;
  }
  return (
    <div className="body">
      <div className="header-main">
        <div className="header-left">
          <Link to="/login">
            <FontAwesomeIcon className="icons" icon={faUser} />
          </Link>
        </div>
        <div className="headaer-center">
          <h1 className="header-text">Welcome</h1>
          <input className="search-bar" placeholder="Serach..." type="text" />
        </div>
        <div className="header-right">
          <Link to="/buy">
            <FontAwesomeIcon className="icons" icon={faCartShopping} />
          </Link>
        </div>
      </div>
      <div className="body-content-div">
        <div className="body-div-produnts">
          <p className="pruduct-p">Products</p>
          <br />

          <div className="div-map-product">
            {dataCategories.map((categories) => {
              return (
                <div key={categories.id}>
                  <div className="product-slider">
                    <Link
                      to={`/Car?category=${categories.id}`}
                      onMouseEnter={prefetchproducts}
                      onFocus={prefetchproducts}
                    >
                      <img
                        className="product-card"
                        src={categories.image}
                        alt={categories.name}
                      />
                    </Link>
                  </div>

                  <Link
                    onMouseEnter={prefetchproducts}
                    onFocus={prefetchproducts}
                    to={`/Car?category=${categories.id}`}
                    className="all-link"
                  >
                    <p className="products-card-p">{categories.name}</p>
                  </Link>
                </div>
              );
            })}
          </div>
        </div>
        <div className="body-div-stores">
          <p className="stores-p">Stores</p>
          <div className="stores-card-div">
            <div className="store-map-div">
              {dataStores.map((store) => {
                return (
                  <div key={store.id} className="store-item">
                    <img className="stores-card" src={store.image} />
                    <p className="store-card-text">{store.name}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
        <div className="body-div-learning">
          <p className="p-learning">learning</p>
          <div className="learning-items">
            {dataLearning.map((learningItem) => {
              return (
                <Link
                  key={learningItem.id}
                  className="all-link"
                  to={`/learning/${learningItem.id}`}
                >
                  <p className="learning-item">{learningItem.name}</p>
                </Link>
              );
            })}
          </div>
        </div>
      </div>
      <div className="down-page">
        <p>About</p>
        <div className="down-content">
          <div className="down">text</div>
          <div className="down">picture</div>
          <div className="down">number</div>
        </div>
      </div>
    </div>
  );
};
export default Home;
