import { NextRequest } from "next/server";
import { products } from "@/app/product-data";

type ShoppingCart = Record<string, string[]>;

const carts: ShoppingCart = {
    '1': ['123', '456'],
    '2': ['789', '123'],
    '3': ['456'],
}
type Params = {
    id: string;
}

export async function GET(request: NextRequest, { params } : { params: Params }) {
    const { id } = await params;
    const userId = id;
    const productsIds = carts[userId];

    if (productsIds === undefined) {
        return new Response(JSON.stringify({ error: "Cart not found" }), {
            status: 404,}
        );
    }
    
    const cartProducts = productsIds.map(id => products.find(p => p.id === id));

    return new Response(JSON.stringify(cartProducts), {
        status: 200,
        headers: {
            "Content-Type": "application/json",
        },
    });
}  

type CartBody = {
    productId: string;
}

export async function POST(request: NextRequest, { params } : { params: Params }) {
    const { id: userId } = await params;
    if (!userId) {
      return new Response(JSON.stringify({ error: "Missing user id" }), {
        status: 400,
        headers: { "Content-Type": "application/json" },
      });
    }
    const body: CartBody = await request.json();
    const productId = body.productId;
    carts[userId] = carts[userId] ? carts[userId].concat(productId) : [productId];
    const cartProducts = carts[userId].map(id => products.find(p => p.id === id));

    return new Response(JSON.stringify(cartProducts), {
        status: 201,
        headers: {
            "Content-Type": "application/json",
        },
    });
}


export async function DELETE(request: NextRequest, { params } : { params: Params }) {
    try {
        const { id: userId } = await params;
        if (!userId) {
          return new Response(JSON.stringify({ error: "Missing user id" }), {
            status: 400,
            headers: { "Content-Type": "application/json" },
          });
        }
        const body: CartBody = await request.json();
        const productId = body.productId;

        if (!productId) {
          return new Response(JSON.stringify({ error: "Missing productId" }), {
            status: 400,
            headers: { "Content-Type": "application/json" },
          });
        }

        carts[userId] = carts[userId] ? carts[userId].filter(pid => pid !== productId) : [];
        const cartProducts = carts[userId].map(id => products.find(p => p.id === id));
        return new Response(JSON.stringify(cartProducts), {
            status: 202,
            headers: {
                "Content-Type": "application/json",
            },
        });
    } catch (err) {
        console.error("DELETE error", err);
        return new Response(JSON.stringify({ error: String(err) }), {
            status: 500,
            headers: { "Content-Type": "application/json" },
        });
    }
}

