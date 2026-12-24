"use client";

import React, { createContext, useContext, useEffect, useState, useCallback } from "react";
import {
  DEFAULT_BUILD,
  INITIAL_ORDERS,
  INITIAL_SAVED_BUILDS,
  type BuilderSlotKey,
  type OrderRecord,
  type SavedBuild,
} from "@/lib/data";

export interface CartItem {
  key: string;
  productId: string;
  slug: string;
  name: string;
  image: string;
  price: number;
  quantity: number;
  variantLabel?: string;
}

export interface AuthUser {
  name: string;
  email: string;
  phone: string;
  address: string;
  tier: string;
}

export interface ToastMessage {
  id: number;
  text: string;
  tone?: "success" | "info" | "error";
}

interface StoreContextValue {
  hydrated: boolean;
  user: AuthUser | null;
  cart: CartItem[];
  cartCount: number;
  wishlist: string[];
  buildSlots: Partial<Record<BuilderSlotKey, string>>;
  savedBuilds: SavedBuild[];
  orders: OrderRecord[];
  toasts: ToastMessage[];
  login: (user: AuthUser) => void;
  logout: () => void;
  updateProfile: (patch: Partial<AuthUser>) => void;
  addToCart: (item: Omit<CartItem, "key" | "quantity">, qty?: number) => void;
  updateCartQty: (key: string, qty: number) => void;
  removeFromCart: (key: string) => void;
  clearCart: () => void;
  toggleWishlist: (productId: string) => void;
  setBuildPart: (slot: BuilderSlotKey, partId: string | undefined) => void;
  resetBuild: () => void;
  loadBuild: (parts: Partial<Record<BuilderSlotKey, string>>) => void;
  saveCurrentBuild: (name: string, tag?: string) => void;
  placeOrder: (order: OrderRecord) => void;
  pushToast: (text: string, tone?: ToastMessage["tone"]) => void;
  dismissToast: (id: number) => void;
}

export const DEMO_USER: AuthUser = {
  name: "Nguyễn Minh Khang",
  email: "khang.nguyen@example.com",
  phone: "0908123456",
  address: "456 Nguyễn Đình Chiểu, Phường Bàn Cờ, TP. Hồ Chí Minh",
  tier: "Gold Member",
};

const DEFAULT_CART: CartItem[] = [
  {
    key: "pc-glacier-5070::32GB DDR5 / SSD 1TB",
    productId: "pc-glacier-5070",
    slug: "pc-gaming-vu-an-glacier-white-ryzen-5-9600x-rtx-5070",
    name: "PC Gaming PC Vũ An Glacier Ryzen 5 9600X / RTX 5070 12GB White",
    image: "/images/glacier_white_gaming_pc_front_view.webp",
    price: 35490000,
    quantity: 1,
    variantLabel: "32GB DDR5 / SSD 1TB",
  },
  {
    key: "gear-logi-gpro-tkl",
    productId: "gear-logi-gpro-tkl",
    slug: "ban-phim-co-logitech-g-pro-x-tkl",
    name: "Bàn phím cơ Logitech G Pro X TKL",
    image: "/images/logitech_g_pro_mechanical_keyboard.webp",
    price: 3290000,
    quantity: 1,
  },
];

const STORAGE_KEY = "pc_vu_an_store_v1";

const StoreContext = createContext<StoreContextValue | null>(null);

export function StoreProvider({ children }: { children: React.ReactNode }) {
  const [hydrated, setHydrated] = useState(false);
  const [user, setUser] = useState<AuthUser | null>(null);
  const [cart, setCart] = useState<CartItem[]>(DEFAULT_CART);
  const [wishlist, setWishlist] = useState<string[]>([
    "laptop-rog-zephyrus-g16",
    "mon-lg-27gs75q",
    "gear-logi-gpro-tkl",
  ]);
  const [buildSlots, setBuildSlots] =
    useState<Partial<Record<BuilderSlotKey, string>>>(DEFAULT_BUILD);
  const [savedBuilds, setSavedBuilds] = useState<SavedBuild[]>(INITIAL_SAVED_BUILDS);
  const [orders, setOrders] = useState<OrderRecord[]>(INITIAL_ORDERS);
  const [toasts, setToasts] = useState<ToastMessage[]>([]);

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed.user && typeof parsed.user === "object" && parsed.user.name) {
          setUser(parsed.user);
        }
        if (Array.isArray(parsed.cart)) setCart(parsed.cart);
        if (Array.isArray(parsed.wishlist)) setWishlist(parsed.wishlist);
        if (parsed.buildSlots && typeof parsed.buildSlots === "object") {
          setBuildSlots(parsed.buildSlots);
        }
        if (Array.isArray(parsed.savedBuilds)) setSavedBuilds(parsed.savedBuilds);
        if (Array.isArray(parsed.orders)) setOrders(parsed.orders);
      }
    } catch {
      // Ignore corrupt localStorage
    } finally {
      setHydrated(true);
    }
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    try {
      window.localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({ user, cart, wishlist, buildSlots, savedBuilds, orders })
      );
    } catch {
      // Ignore quota errors
    }
  }, [hydrated, user, cart, wishlist, buildSlots, savedBuilds, orders]);

  const dismissToast = useCallback((id: number) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const pushToast = useCallback((text: string, tone: ToastMessage["tone"] = "success") => {
    const id = Date.now() + Math.floor(Math.random() * 1000);
    setToasts((prev) => [...prev.slice(-3), { id, text, tone }]);
    window.setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 3200);
  }, []);

  const addToCart = useCallback(
    (item: Omit<CartItem, "key" | "quantity">, qty = 1) => {
      const key = item.variantLabel ? `${item.productId}::${item.variantLabel}` : item.productId;
      setCart((prev) => {
        const existing = prev.find((i) => i.key === key);
        if (existing) {
          return prev.map((i) => (i.key === key ? { ...i, quantity: i.quantity + qty } : i));
        }
        return [...prev, { ...item, key, quantity: qty }];
      });
      pushToast(`Đã thêm "${item.name}" vào giỏ hàng`);
    },
    [pushToast]
  );

  const updateCartQty = useCallback((key: string, qty: number) => {
    if (qty <= 0) {
      setCart((prev) => prev.filter((i) => i.key !== key));
      return;
    }
    setCart((prev) => prev.map((i) => (i.key === key ? { ...i, quantity: qty } : i)));
  }, []);

  const removeFromCart = useCallback((key: string) => {
    setCart((prev) => prev.filter((i) => i.key !== key));
  }, []);

  const clearCart = useCallback(() => {
    setCart([]);
  }, []);

  const toggleWishlist = useCallback(
    (productId: string) => {
      setWishlist((prev) => {
        const exists = prev.includes(productId);
        pushToast(
          exists ? "Đã bỏ khỏi danh sách yêu thích" : "Đã lưu vào danh sách yêu thích",
          "info"
        );
        return exists ? prev.filter((id) => id !== productId) : [...prev, productId];
      });
    },
    [pushToast]
  );

  const setBuildPart = useCallback((slot: BuilderSlotKey, partId: string | undefined) => {
    setBuildSlots((prev) => {
      const next = { ...prev };
      if (!partId) {
        delete next[slot];
      } else {
        next[slot] = partId;
      }
      return next;
    });
  }, []);

  const resetBuild = useCallback(() => {
    setBuildSlots({});
    pushToast("Đã xóa toàn bộ cấu hình Build PC", "info");
  }, [pushToast]);

  const loadBuild = useCallback(
    (parts: Partial<Record<BuilderSlotKey, string>>) => {
      setBuildSlots({ ...parts });
      pushToast("Đã tải cấu hình Build PC đã lưu");
    },
    [pushToast]
  );

  const saveCurrentBuild = useCallback(
    (name: string, tag = "Tự build") => {
      const record: SavedBuild = {
        id: `build-${Date.now()}`,
        name: name.trim() || "Cấu hình PC của tôi",
        tag,
        updatedAt: new Date().toLocaleDateString("vi-VN"),
        parts: { ...buildSlots },
      };
      setSavedBuilds((prev) => [record, ...prev]);
      pushToast(`Đã lưu cấu hình "${record.name}"`);
    },
    [buildSlots, pushToast]
  );

  const placeOrder = useCallback((order: OrderRecord) => {
    setOrders((prev) => [order, ...prev]);
    setCart([]);
  }, []);

  const login = useCallback(
    (nextUser: AuthUser) => {
      setUser(nextUser);
      pushToast(`Xin chào ${nextUser.name}! Đăng nhập thành công.`);
    },
    [pushToast]
  );

  const logout = useCallback(() => {
    setUser(null);
    pushToast("Đã đăng xuất khỏi tài khoản", "info");
  }, [pushToast]);

  const updateProfile = useCallback(
    (patch: Partial<AuthUser>) => {
      setUser((prev) => (prev ? { ...prev, ...patch } : prev));
      pushToast("Đã cập nhật thông tin tài khoản (lưu cục bộ demo)");
    },
    [pushToast]
  );

  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <StoreContext.Provider
      value={{
        hydrated,
        user,
        cart,
        cartCount,
        wishlist,
        buildSlots,
        savedBuilds,
        orders,
        toasts,
        login,
        logout,
        updateProfile,
        addToCart,
        updateCartQty,
        removeFromCart,
        clearCart,
        toggleWishlist,
        setBuildPart,
        resetBuild,
        loadBuild,
        saveCurrentBuild,
        placeOrder,
        pushToast,
        dismissToast,
      }}
    >
      {children}
    </StoreContext.Provider>
  );
}

export function useStore() {
  const ctx = useContext(StoreContext);
  if (!ctx) {
    throw new Error("useStore must be used inside StoreProvider");
  }
  return ctx;
}
