import { useParams } from "react-router-dom";
import { useEffect, useState, useContext } from "react";
import axios from "axios";
import "./ShowDetails.css";

// 🛒 سلة الشراء
import { CartContext } from "../CartShoping/CartContext";
// 💖 المفضلة
import { FavoriteContext } from "../MyFavorites/FavoriteContext";

// 🎥 فيديو
import ModalVideo from 'react-modal-video';
import 'react-modal-video/css/modal-video.css';



const ShowDetails = () => {
    const { id } = useParams();
    const [product, setProduct] = useState(null);
    const [quantity, setQuantity] = useState(1);
    const [isOpen, setOpen] = useState(false); // الفيديو

    const {
        addToCart,
        removeFromCart,
        cartItems,
        increaseQuantity,
        decreaseQuantity
    } = useContext(CartContext);

    const { favorites, addToFavorites, removeFromFavorites } = useContext(FavoriteContext);

    useEffect(() => {
        axios.get(`https://fakestoreapi.com/products/${id}`).then((res) => {
            setProduct(res.data);
        });
    }, [id]);

    if (!product) {
        return (
            <div className="d-flex justify-content-center align-items-center" style={{ minHeight: "300px" }}>
                <div className="spinner-border text-primary" role="status"></div>
            </div>
        );
    }

    const isInCart = cartItems.some(item => item.id === product.id);
    const getCartQuantity = () => {
        const item = cartItems.find(item => item.id === product.id);
        return item ? item.quantity : 0;
    };

    const isFavorite = favorites.some(item => item.id === product.id);

    return (
        <div className="container show-details-container">
            <div className="row">
                <div className="col-md-5 d-flex flex-column align-items-center">
                    <img
                        src={product.image}
                        alt={product.title}
                        className="show-details-image mb-3"
                    />

                

                    {/* ✅ عرض الفيديو */}
                    <ModalVideo
                        channel="custom"
                        isOpen={isOpen}
                        url="/public/VID20240727191614.mp4" // لازم يكون موجود في public/videos
                        onClose={() => setOpen(false)}
                        autoplay
                    />
                </div>

                <div className="col-md-7">
                    <h2 className="show-details-title">{product.title}</h2>
                    <p className="text-muted">{product.category}</p>
                    <h4 className="show-details-price">${product.price}</h4>
                    <p>{product.description}</p>

                    {/* {!isInCart && (
                        <div className="mb-3">
                            <label className="form-label fw-bold">الكمية:</label>
                            <input
                                type="number"
                                  min="1"
                                value={quantity}
                                onChange={(e) => setQuantity(Number(e.target.value))}
                                className="form-control w-25"
                            />
                        </div>
                    )} */}

                    <div className="show-details-buttons mt-3 d-flex gap-3">
                        {!isInCart ? (
                            <button
                                className="btn btn-success"
                                onClick={() => addToCart(product, quantity)}
                            >
                                🛒 أضف إلى السلة
                            </button>
                        ) : (
                            <div className="d-flex align-items-center gap-2">
                                <button
                                    className="btn btn-danger"
                                    onClick={() => removeFromCart(product.id)}
                                >
                                    ❌ إزالة من السلة
                                </button>
                                <button
                                    className="btn btn-warning"
                                    onClick={() => decreaseQuantity(product.id)}
                                >
                                    -
                                </button>
                                <span>{getCartQuantity()}</span>
                                <button
                                    className="btn btn-success"
                                    onClick={() => increaseQuantity(product.id)}
                                >
                                    +
                                </button>
                            </div>
                        )}

                        <button
                            className={`btn ${isFavorite ? "btn-danger" : "btn-outline-danger"}`}
                            onClick={() =>
                                isFavorite
                                    ? removeFromFavorites(product.id)
                                    : addToFavorites(product)
                            }
                        >
                            ❤️ {isFavorite ? "إزالة من المفضلة" : "مفضلة"}
                        </button>
                                {/* ✅ زرار تشغيل الفيديو */}
                    <button className="btn btn-info" onClick={() => setOpen(true)}>
                        ▶️ مشاهدة فيديو المنتج
                    </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ShowDetails;
    