import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getProductBySlug } from "@/lib/catalog";
import { formatVND } from "@/lib/format";
import AddToCartButton from "@/features/cart/AddToCartButton";

// Next 15: params là Promise
export async function generateMetadata(
    { params }: { params: Promise<{ slug: string }> }
): Promise<Metadata> {
    const { slug } = await params;
    const product = getProductBySlug(slug);
    return { title: product ? `${product.title} — Shoply` : "Sản phẩm — Shoply" };
}

export default async function ProductDetailPage(
    { params }: { params: Promise<{ slug: string }> }
) {
    const { slug } = await params;
    const product = getProductBySlug(slug);
    if (!product) return notFound();

    const image = product.images?.[0] ?? "/placeholder.png";
    const isOutOfStock = product.stock <= 0;

    return (
        <main className="py-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                    <Image
                        src={image}
                        alt={product.title}
                        width={640}
                        height={640}
                        className="w-full h-auto rounded-xl border object-cover"
                    />
                </div>

                <div>
                    <h2 className="text-2xl font-semibold">{product.title}</h2>
                    <p className="mt-2 text-gray-600">Mã: {product.slug}</p>
                    <p className="mt-4 text-2xl font-bold">{formatVND(product.price)}</p>

                    {isOutOfStock ? (
                        <p className="mt-2 text-red-600">Hết hàng</p>
                    ) : (
                        <p className="mt-2 text-green-600">Còn {product.stock} sản phẩm</p>
                    )}

                    <div className="mt-6 flex gap-3 items-center flex-wrap">
                        {/* Nút Thêm vào giỏ */}
                        <AddToCartButton product={product} disabled={isOutOfStock} fullWidth={false} />

                        {/* --- SỬA PHẦN NÚT MUA NGAY --- */}
                        {isOutOfStock ? (
                            // Nếu hết hàng thì hiện nút mờ, không bấm được
                            <button
                                disabled
                                className="h-10 px-4 rounded-md border bg-gray-300 text-gray-500 cursor-not-allowed"
                            >
                                Mua ngay
                            </button>
                        ) : (
                            // Nếu còn hàng thì hiện Link chuyển sang trang Checkout
                            <Link
                                href={`/checkout?items=${product.slug}:1`} // Chuyển hướng kèm Slug và số lượng 1
                                className="h-10 px-4 rounded-md border bg-black text-white hover:bg-gray-800 transition-colors flex items-center justify-center"
                            >
                                Mua ngay
                            </Link>
                        )}
                        {/* ----------------------------- */}

                        <Link
                            className="h-10 px-4 rounded-md border flex items-center hover:bg-gray-50 transition-colors"
                            href="/shop"
                        >
                            ← Quay lại Shop
                        </Link>
                    </div>

                </div>
            </div>
        </main>
    );
}