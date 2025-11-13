import Index from "./pages/index"
import Second from "./pages/second"
import Third from "./pages/third"
import Couter from "./pages/couter"
import GoodsList from "./pages/goodsList"
import GoodsDetail from "./pages/goodsDetail"

export default [
    {
        path: "/",
        element: Index,
    },
    {
        path: "/second/*",
        element: Second,
        children: [
            {
                path: "couter",
                element: Couter
            },
            {
                path: "goodsList",
                element: GoodsList
            }
        ]
    },
    {
        path: "/third",
        element: Third,
    },
    //动态路由
    {
        path: "/goodsDetail/:id",
        element: GoodsDetail
    },
]