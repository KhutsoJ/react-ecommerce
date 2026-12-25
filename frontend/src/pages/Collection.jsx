import { useContext, useEffect, useState } from "react"
import { ShopContext } from "../context/ShopContext";
import { assets } from "../assets/assets";
import Title from "../components/Title";
import ProductItem from "../components/ProductItem";

const Collection = () => {

  const { products, search, isSearchVisible } = useContext(ShopContext);
  const [isFilterVisible, setIsFilterVisible] = useState(false);
  const [filterProducts, setFilterProducts] = useState([]);
  const [category, setCategory] = useState([]);
  const [subCategory, setSubCategory] = useState([]);
  const [sortType, setSortType] = useState('relevant');



  const toggleCategory = (e) => {
    const selectedFilter = e.target.value;
    setCategory((prevCategories) =>
      prevCategories.includes(selectedFilter)
        ? prevCategories.filter((category) => category !== selectedFilter)
        : [...prevCategories, selectedFilter]
    )
  }

  const toggleSubCategory = (e) => {
    const selectedFilter = e.target.value;
    setSubCategory((prevSubCategories) =>
      prevSubCategories.includes(selectedFilter)
        ? prevSubCategories.filter((subCategory) => subCategory !== selectedFilter)
        : [...prevSubCategories, selectedFilter]
    )
  }

  const applyFilter = () => {
    let productsCopy = products.slice();

    if (isSearchVisible && search) {
      productsCopy = productsCopy.filter((item) => item.name.toLowerCase().includes(search.toLowerCase()));
    }

    if (category.length > 0) {
      productsCopy = productsCopy.filter((item) => category.includes(item.category));
    }

    if (subCategory.length > 0) {
      productsCopy = productsCopy.filter((item) => subCategory.includes(item.subCategory));
    }

    switch (sortType) {
      case 'low-high':
        productsCopy.sort((item1, item2) => item1.price - item2.price);
        break;
      case 'high-low':
        productsCopy.sort((item1, item2) => item2.price - item1.price);
        break;
      default:
        break;
    }

    setFilterProducts(productsCopy);
  }


  useEffect(() => {
    applyFilter();
  }, [category, subCategory, sortType, products, search, isSearchVisible]);


  return (
    <main className="flex flex-col sm:flex-row gap-1 sm:gap-10 pt-10 border-t">
      {/* Filter Options */}
      <div className="min-w-60">
        <p className="my-2 text-xl flex items-center gap-2">FILTERS
          <img onClick={() => setIsFilterVisible(isOpen => !isOpen)} src={assets.dropdown_icon} alt="Filters dropdown" className={`h-3 sm:hidden cursor-pointer ${isFilterVisible ? 'rotate-90' : ''} transition-all`} />
        </p>
        {/* CATEGORY FILTER */}
        <div className={`border border-gray-300 pl-5 py-3 mt-6 ${isFilterVisible ? '' : 'hidden'} sm:block`}>
          <p className="mb-3 text-sm font-medium">CATEGORIES</p>
          <div className="flex flex-col gap-2 text-sm font-light text-gray-700">
            <p className="flex gap-2">
              <input onChange={toggleCategory} type="checkbox" className="w-3" value={'Men'} /> Men
            </p>
            <p className="flex gap-2">
              <input onChange={toggleCategory} type="checkbox" className="w-3" value={'Women'} /> Women
            </p>
            <p className="flex gap-2">
              <input onChange={toggleCategory} type="checkbox" className="w-3" value={'Kids'} /> Kids
            </p>
          </div>
        </div>
        {/* SubCategory Filter */}
        <div className={`border border-gray-300 pl-5 py-3 my-5 ${isFilterVisible ? '' : 'hidden'} sm:block`}>
          <p className="mb-3 text-sm font-medium">TYPE</p>
          <div className="flex flex-col gap-2 text-sm font-light text-gray-700">
            <p className="flex gap-2">
              <input onChange={toggleSubCategory} type="checkbox" className="w-3" value={'Topwear'} /> Topwear
            </p>
            <p className="flex gap-2">
              <input onChange={toggleSubCategory} type="checkbox" className="w-3" value={'Bottomwear'} /> Bottomwear
            </p>
            <p className="flex gap-2">
              <input onChange={toggleSubCategory} type="checkbox" className="w-3" value={'Winterwear'} /> Winterwear
            </p>
          </div>
        </div>
      </div>

      {/* Right Side */}
      <div className="flex-1">
        <div className="flex justify-between text-base sm:text-2xl mb-4">
          <Title text1={'ALL'} text2={'COLLECTIONS'} />
          {/* Product Sort */}
          <select onChange={(e) => setSortType(e.target.value)} className="border-2 border-gray-300 text-sm px-2 outline-none">
            <option value="relevant">Sort by: Relevant</option>
            <option value="low-high">Sort by: Low to High</option>
            <option value="high-low">Sort by: High to Low</option>
          </select>
        </div>

        {/* Map Products */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 gap-y-6">
          {filterProducts.map((item, index) => (
            <ProductItem key={index} id={item._id} images={item.images} name={item.name} price={item.price} />
          ))}
        </div>
      </div>
    </main>
  )
}

export default Collection
