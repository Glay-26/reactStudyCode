import { useParams, useLocation, useSearchParams, } from "react-router-dom";
import axios from "axios";
import { useEffect, useState } from "react"
import store from "../store"
function GoodsDetail(props) {
    const [goodsDetail, setDetail] = useState({
        name: "商品",
        price: 0
    })
    const params = useParams();
    const _id = params.id;
    const location = useLocation();
    const [search, setSearch] = useSearchParams();
    function buy() {
        store.dispatch({ type: 'addGoods', goods: { ...goodsDetail } })
    }
    useEffect(() => {
        axios.get("http://localhost:1000/shopDetail?id=" + _id).then((res) => {
            setDetail(res.data);
        })
    }, [])
    return (<div>
        <p>{goodsDetail.name}</p>
        <p>价格:{goodsDetail.price}</p>
        <button onClick={buy}>购买</button>
    </div>)
}

export default GoodsDetail;