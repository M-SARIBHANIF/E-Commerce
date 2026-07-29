import { Link } from "react-router-dom";

const BannerBoxAlt = (props) => (
    <div className="banner-box-alt w-full flex flex-col gap-4">
        <div className="block w-full overflow-hidden rounded-md h-[240px] group relative">
            <img src={props.image} alt="Banner 1" className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"/>
            <div className={`info absolute top-0 ${props.info === "left" ? "left-0" : "right-0"} w-[50%] h-[100%] flex flex-col justify-center p-6  ${props.info === "left" ? "from-black/60 to-transparent" : "from-transparent to-black/60"}`}>
                <h2 className="text-Black text-2xl font-bold mb-2">Enjoy Amazing Deals</h2>
                <p className="text-gray-700 text-sm mb-4">Save more with coupons & up to 70% off!</p>
                <Link to="/products" className="btn bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded font-semibold w-fit transition-colors">Shop Now</Link>
            </div>
        </div>
    </div>
);

export default BannerBoxAlt;
