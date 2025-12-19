"use client";

import { useCart } from "@/features/cart/cart-context";
import { formatVND } from "@/lib/format";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation"; // 1. Import useRouter

export default function CartPage() {
  const { state, dispatch, subtotal, hydrated } = useCart();
  const router = useRouter(); // 2. Khởi tạo router

  if (!hydrated) return null;

  const items = state.items;
  const shipping = items.length ? 15000 : 0;
  const total = subtotal + shipping;

  // 3. Hàm xử lý khi bấm Thanh toán
  const handleCheckout = () => {
    // Tạo chuỗi query dạng: slug1:qty1,slug2:qty2
    // Ví dụ: giay-sneaker:2,tui-xach:1
    const queryParams = items
      .map((item) => `${item.slug}:${item.quantity}`)
      .join(",");

    // Chuyển hướng sang trang checkout kèm tham số
    router.push(`/checkout?items=${queryParams}`);
  };

  return (
    <main className="py-8">
      <h1 className="text-2xl font-semibold">Giỏ hàng</h1>

      {items.length === 0 ? (
        <div className="mt-6 text-gray-600">
          Giỏ hàng trống.{" "}
          <Link className="underline" href="/shop">
            Mua sắm ngay →
          </Link>
        </div>
      ) : (
        <div className="mt-6 grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 space-y-4">
            {items.map((it) => (
              <div key={it.productId} className="flex gap-4 border rounded-xl p-3">
                <Image
                  src={it.image || "/placeholder.png"}
                  alt={it.title}
                  width={96}
                  height={96}
                  className="rounded-md border object-cover"
                />
                <div className="flex-1">
                  <Link
                    href={`/shop/${it.slug}`}
                    className="font-medium hover:underline"
                  >
                    {it.title}
                  </Link>
                  <div className="text-sm text-gray-600 mt-1">
                    {formatVND(it.price)}
                  </div>
                  <div className="mt-2 flex items-center gap-2">
                    <label className="text-sm">SL:</label>
                    <input
                      type="number"
                      min={1}
                      value={it.quantity}
                      onChange={(e) =>
                        dispatch({
                          type: "SET_QTY",
                          payload: {
                            productId: it.productId,
                            quantity: Number(e.target.value) || 1,
                          },
                        })
                      }
                      className="w-20 h-9 px-2 border rounded-md"
                    />
                    <button
                      onClick={() =>
                        dispatch({
                          type: "REMOVE",
                          payload: { productId: it.productId },
                        })
                      }
                      className="ml-auto h-9 px-3 rounded-md border hover:bg-red-50 hover:text-red-600 transition-colors"
                    >
                      Xoá
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <aside className="border rounded-xl p-4 h-fit bg-gray-50/50">
            <h2 className="text-lg font-semibold">Tóm tắt</h2>
            <div className="mt-3 space-y-1 text-sm">
              <div className="flex justify-between">
                <span>Tạm tính</span>
                <span>{formatVND(subtotal)}</span>
              </div>
              <div className="flex justify-between">
                <span>Phí vận chuyển</span>
                <span>{formatVND(shipping)}</span>
              </div>
              <div className="flex justify-between font-semibold border-t pt-2 mt-2 text-base">
                <span>Tổng cộng</span>
                <span>{formatVND(total)}</span>
              </div>
            </div>

            {/* 4. Cập nhật nút bấm */}
            <button
              onClick={handleCheckout}
              className="mt-4 w-full h-10 rounded-md border bg-black text-white font-medium hover:bg-gray-800 transition-all shadow-sm active:scale-[0.98]"
            >
              Thanh toán ngay
            </button>
            
            <button
              className="mt-2 w-full h-10 rounded-md border bg-white hover:bg-gray-100 transition-colors text-sm"
              onClick={() => dispatch({ type: "CLEAR" })}
            >
              Xoá toàn bộ giỏ hàng
            </button>
          </aside>
        </div>
      )}
    </main>
  );
}